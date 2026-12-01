# Regus

A field guide to Jharkhand. Regus covers the Chotanagpur plateau: waterfalls, sal forest, tribal festivals, homestays, and a short trip planner.

## Layout

```
frontend/   Vite + React + TypeScript app
backend/    Express API, SQLite, and the festival chatbot
scripts/    Local dev runner
```

The API lives under `/api`. In development, Vite proxies that path to the API. In production, the API serves `frontend/dist` itself, so one process is enough to deploy.

## Local development

Node.js 20 or newer.

```sh
npm run install:all
npm run dev
```

- Site: http://localhost:8080
- API: http://localhost:5000
- Health: http://localhost:5000/api/health

Demo traveler: `traveler@regus.in` / `explore`

An email containing `author` (for example `author@regus.in`) opens the analytics page after you register.

## Production

```sh
npm run install:all
npm run build
npm start
```

`npm start` serves the built site and the API on `PORT` (default `5000`).

Copy `.env.example` to `.env` when you need a custom port, CORS origin, or database directory. SQLite files are created in `backend/data` (or `DATA_DIR`) and are not committed. The chatbot knowledge base lives in `backend/kb`, separate from the database files.

### Docker

```sh
docker build -t regus .
docker run --rm -p 5000:5000 -v regus-data:/app/backend/data regus
```

Mount a volume on `/var/data` so accounts and bookings survive restarts. The image already sets `DATA_DIR=/var/data`.

### Render

`render.yaml` is included. Create a Render web service from this repo with the Docker runtime. The health check is `/api/health`.

Render injects `PORT`. The blueprint mounts a 1 GB disk at `/var/data` and points `DATA_DIR` there, so accounts and bookings survive deploys. The knowledge base stays inside the image.
