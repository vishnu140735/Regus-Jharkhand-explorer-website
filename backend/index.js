const fs = require('fs');
const path = require('path');
const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const db = require('./db');
const usersDb = require('./users');
const locations = require('./locations');

function loadEnv(file) {
  if (!fs.existsSync(file)) return;
  for (const line of fs.readFileSync(file, 'utf8').split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const separator = trimmed.indexOf('=');
    if (separator === -1) continue;
    const key = trimmed.slice(0, separator).trim();
    const value = trimmed.slice(separator + 1).trim().replace(/^["']|["']$/g, '');
    if (key && process.env[key] === undefined) process.env[key] = value;
  }
}

loadEnv(path.join(__dirname, '.env'));
loadEnv(path.join(__dirname, '..', '.env'));

const app = express();
const PORT = Number(process.env.PORT) || 5000;
const HOST = process.env.HOST || '0.0.0.0';
const isProduction = process.env.NODE_ENV === 'production';
const corsOrigin = process.env.CORS_ORIGIN
  ? process.env.CORS_ORIGIN.split(',').map((origin) => origin.trim()).filter(Boolean)
  : true;

app.set('trust proxy', 1);
app.disable('x-powered-by');
app.use(cors({ origin: corsOrigin }));
app.use(express.json({ limit: '1mb' }));

const DEMO_EMAIL = 'traveler@regus.in';
const DEMO_PASSWORD = 'explore';

usersDb.get('SELECT id FROM users WHERE email = ?', [DEMO_EMAIL], (err, row) => {
  if (err || row) return;
  usersDb.run(
    'INSERT INTO users (name, email, password) VALUES (?, ?, ?)',
    ['Aarav Traveler', DEMO_EMAIL, bcrypt.hashSync(DEMO_PASSWORD, 10)]
  );
});

function roleFor(email) {
  const value = String(email || '').toLowerCase();
  if (value.includes('admin')) return 'admin';
  if (value.includes('author')) return 'author';
  return 'user';
}

function publicUser(user) {
  return {
    id: String(user.id),
    name: user.name,
    email: user.email,
    role: roleFor(user.email),
  };
}

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'regus-jharkhand' });
});

app.get('/api/location', (req, res) => {
  const name = req.query.name;
  if (!name) return res.status(400).json({ error: 'Missing place name.' });
  const loc = locations.find((item) => item.name.toLowerCase() === String(name).toLowerCase());
  if (!loc) return res.status(404).json({ error: 'Location not found.' });
  res.json(loc);
});

app.get('/api/locations', (_req, res) => {
  res.json(locations);
});

app.post('/api/register', (req, res) => {
  const { name, email, password } = req.body || {};
  if (!name || !email || !password) {
    return res.status(400).json({ error: 'Missing registration details.' });
  }
  if (String(password).length < 6) {
    return res.status(400).json({ error: 'Password must be at least 6 characters.' });
  }
  const hashedPassword = bcrypt.hashSync(password, 10);
  usersDb.run(
    'INSERT INTO users (name, email, password) VALUES (?, ?, ?)',
    [String(name).trim(), String(email).trim().toLowerCase(), hashedPassword],
    function (err) {
      if (err) {
        if (String(err.message).includes('UNIQUE')) {
          return res.status(409).json({ error: 'Email already registered.' });
        }
        return res.status(500).json({ error: 'Database error.' });
      }
      res.status(201).json({
        message: 'Registration successful!',
        token: `regus.${this.lastID}.${Date.now()}`,
        user: publicUser({ id: this.lastID, name, email }),
      });
    }
  );
});

app.post('/api/login', (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password) {
    return res.status(400).json({ error: 'Missing login details.' });
  }
  usersDb.get('SELECT * FROM users WHERE email = ?', [String(email).trim().toLowerCase()], (err, user) => {
    if (err) return res.status(500).json({ error: 'Database error.' });
    if (!user) return res.status(401).json({ error: 'Invalid email or password.' });
    const valid = bcrypt.compareSync(password, user.password);
    if (!valid) return res.status(401).json({ error: 'Invalid email or password.' });
    const sessionUser = publicUser(user);
    res.json({
      message: 'Login successful!',
      token: `regus.${sessionUser.id}.${Date.now()}`,
      user: sessionUser,
    });
  });
});

app.post('/api/book', (req, res) => {
  const { name, email, date, place } = req.body || {};
  if (!name || !email || !date || !place) {
    return res.status(400).json({ error: 'Missing booking details.' });
  }
  db.run(
    'INSERT INTO bookings (name, email, date, place) VALUES (?, ?, ?, ?)',
    [name, email, date, place],
    function (err) {
      if (err) return res.status(500).json({ error: 'Database error.' });
      res.status(201).json({
        message: 'Booking successful!',
        booking: { id: this.lastID, name, email, date, place },
      });
    }
  );
});

app.get('/api/bookings', (_req, res) => {
  db.all('SELECT id, name, email, date, place, created_at FROM bookings ORDER BY id DESC', [], (err, rows) => {
    if (err) return res.status(500).json({ error: 'Database error.' });
    res.json(rows);
  });
});

app.post('/api/feedback', (req, res) => {
  const { message } = req.body || {};
  if (!message || String(message).trim().length === 0) {
    return res.status(400).json({ error: 'Feedback message required.' });
  }
  db.run('INSERT INTO feedback (message) VALUES (?)', [String(message).trim()], function (err) {
    if (err) return res.status(500).json({ error: 'Database error.' });
    res.status(201).json({ message: 'Feedback submitted!', feedback: { id: this.lastID, message } });
  });
});

app.get('/api/feedback', (_req, res) => {
  db.all('SELECT id, message, created_at FROM feedback ORDER BY created_at DESC', [], (err, rows) => {
    if (err) return res.status(500).json({ error: 'Database error.' });
    res.json(rows);
  });
});

const kbPath = path.join(__dirname, 'kb', 'jharkhand_kb.json');
let knowledgeBase = [];
try {
  knowledgeBase = JSON.parse(fs.readFileSync(kbPath, 'utf8'));
} catch (err) {
  console.warn('Chat knowledge base could not be loaded:', err.message || err);
}

app.post('/api/chat', (req, res) => {
  const { message } = req.body || {};
  if (!message || typeof message !== 'string' || message.trim().length === 0) {
    return res.status(400).json({ error: 'Message is required.' });
  }
  const q = message.toLowerCase().trim();

  const loc = locations.find((item) => item.name.toLowerCase() === q);
  if (loc) {
    return res.json({
      answer: `I found ${loc.name}. Coordinates: ${loc.lat}, ${loc.lng || loc.lon}.`,
      source: 'location',
    });
  }

  const scoreItem = (item) => {
    let score = 0;
    const fields = [item.title || '', item.summary || '', item.location || ''];
    const qTokens = q.split(/\s+/).filter(Boolean);
    for (const field of fields) {
      const text = String(field).toLowerCase();
      if (!text) continue;
      if (text.includes(q)) score += 5;
      for (const token of qTokens) {
        if (text.includes(token)) score += 1;
      }
    }
    if (Array.isArray(item.faqs)) {
      for (const faq of item.faqs) {
        const question = (faq.q || '').toLowerCase();
        if (question.includes(q)) score += 6;
        for (const token of qTokens) if (token && question.includes(token)) score += 1;
      }
    }
    return score;
  };

  let best = null;
  let bestScore = 0;
  for (const item of knowledgeBase) {
    const score = scoreItem(item);
    if (score > bestScore) {
      bestScore = score;
      best = item;
    }
  }

  if (best && bestScore > 1) {
    if (Array.isArray(best.faqs)) {
      for (const faq of best.faqs) {
        if ((faq.q || '').toLowerCase().includes(q)) {
          return res.json({ answer: faq.a, source: 'faq', item: best.id });
        }
      }
    }
    return res.json({
      answer: `${best.title}: ${best.summary || 'Information available.'}`,
      source: 'kb',
      item: best.id,
    });
  }

  const qTokens = q.split(/\s+/).filter(Boolean);
  const suggestions = [];
  for (const item of knowledgeBase) {
    const title = (item.title || '').toLowerCase();
    for (const token of qTokens) {
      if (token && title.includes(token) && !suggestions.includes(item.title)) suggestions.push(item.title);
    }
  }

  const fallback = suggestions.length
    ? `I couldn't find an exact answer. Did you mean: ${suggestions.slice(0, 5).join(', ')}?`
    : `I couldn't find a specific answer. I can help with destinations, festivals, tips, and bookings. Try: "Best time for Betla National Park?"`;

  return res.json({ answer: fallback, source: 'fallback', suggestions });
});

const distDir = path.resolve(__dirname, process.env.FRONTEND_DIST || path.join('..', 'frontend', 'dist'));
const hasFrontend = fs.existsSync(path.join(distDir, 'index.html'));

if (hasFrontend) {
  app.use(express.static(distDir, {
    index: false,
    setHeaders(res, filePath) {
      if (filePath.includes(`${path.sep}assets${path.sep}`)) {
        res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
      }
    },
  }));
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api')) return next();
    res.setHeader('Cache-Control', 'no-cache');
    res.sendFile(path.join(distDir, 'index.html'));
  });
} else if (isProduction) {
  console.error(`Frontend build not found at ${distDir}. Run "npm run build" from the repo root before starting.`);
  process.exit(1);
}

app.use('/api', (_req, res) => {
  res.status(404).json({ error: 'Not found.' });
});

const server = app.listen(PORT, HOST, () => {
  console.log(`Regus listening on http://${HOST}:${PORT}${hasFrontend ? ' (site + API)' : ' (API only)'}`);
});

function shutdown() {
  server.close(() => process.exit(0));
  setTimeout(() => process.exit(0), 8000).unref();
}

process.on('SIGTERM', shutdown);
process.on('SIGINT', shutdown);
