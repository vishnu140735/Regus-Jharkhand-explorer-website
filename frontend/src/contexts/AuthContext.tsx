import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export type UserRole = 'user' | 'author' | 'admin';

interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  role: UserRole;
}

interface StoredAccount {
  id: string;
  email: string;
  name: string;
  password: string;
  role: UserRole;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
  isLoading: boolean;
  isAuthenticated: boolean;
  hasRole: (role: UserRole) => boolean;
  isAuthor: boolean;
  isAdmin: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);
const ACCOUNTS_KEY = 'regus_accounts';
const DEMO_EMAIL = 'traveler@regus.in';
const DEMO_PASSWORD = 'explore';

interface AuthProviderProps {
  children: ReactNode;
}

function roleFor(email: string): UserRole {
  const value = email.toLowerCase();
  if (value.includes('admin')) return 'admin';
  if (value.includes('author')) return 'author';
  return 'user';
}

function readAccounts(): StoredAccount[] {
  try {
    const raw = localStorage.getItem(ACCOUNTS_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeAccounts(accounts: StoredAccount[]) {
  localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
}

function ensureDemoAccount() {
  const accounts = readAccounts();
  if (accounts.some((account) => account.email.toLowerCase() === DEMO_EMAIL)) return;
  accounts.push({
    id: 'demo-traveler',
    email: DEMO_EMAIL,
    name: 'Aarav Traveler',
    password: DEMO_PASSWORD,
    role: 'user',
  });
  writeAccounts(accounts);
}

function toSessionUser(account: { id: string | number; email: string; name: string; role?: UserRole }): User {
  const email = account.email.trim().toLowerCase();
  return {
    id: String(account.id),
    email,
    name: account.name || email.split('@')[0],
    avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(email)}`,
    role: account.role || roleFor(email),
  };
}

function persistSession(user: User, token: string) {
  localStorage.setItem('auth_token', token);
  localStorage.setItem('user_data', JSON.stringify(user));
}

async function readError(res: Response, fallback: string) {
  try {
    const data = await res.json();
    return data.error || fallback;
  } catch {
    return fallback;
  }
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    ensureDemoAccount();
    try {
      const token = localStorage.getItem('auth_token');
      const userData = localStorage.getItem('user_data');
      if (token && userData) {
        setUser(JSON.parse(userData));
      }
    } catch {
      localStorage.removeItem('auth_token');
      localStorage.removeItem('user_data');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const login = async (email: string, password: string): Promise<void> => {
    const normalized = email.trim().toLowerCase();
    if (!normalized || !password) {
      throw new Error('Enter both email and password.');
    }

    setIsLoading(true);
    try {
      try {
        const res = await fetch('/api/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: normalized, password }),
        });

        if (res.ok) {
          const data = await res.json();
          const session = toSessionUser(data.user);
          persistSession(session, data.token || `local.${Date.now()}`);
          setUser(session);
          return;
        }

        if (res.status === 401 || res.status === 400) {
          const rejected = new Error(await readError(res, 'Invalid email or password.'));
          rejected.name = 'AuthRejected';
          throw rejected;
        }
      } catch (error) {
        if (error instanceof Error && error.name === 'AuthRejected') {
          throw error;
        }
      }

      const match = readAccounts().find(
        (account) => account.email.toLowerCase() === normalized && account.password === password
      );
      if (!match) {
        throw new Error('Invalid email or password.');
      }
      const session = toSessionUser(match);
      persistSession(session, `local.${session.id}.${Date.now()}`);
      setUser(session);
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (name: string, email: string, password: string): Promise<void> => {
    const normalized = email.trim().toLowerCase();
    const trimmedName = name.trim();
    if (!trimmedName || !normalized || !password) {
      throw new Error('Fill in name, email, and password.');
    }
    if (password.length < 6) {
      throw new Error('Password must be at least 6 characters long.');
    }

    setIsLoading(true);
    try {
      let createdOnServer = false;
      try {
        const res = await fetch('/api/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name: trimmedName, email: normalized, password }),
        });
        if (res.ok) {
          createdOnServer = true;
        } else if (res.status === 409) {
          throw new Error('Email already registered.');
        } else if (res.status === 400) {
          throw new Error(await readError(res, 'Registration failed. Please try again.'));
        }
      } catch (error) {
        if (error instanceof Error && /already registered|registration failed|fill in|password must/i.test(error.message)) {
          throw error;
        }
      }

      if (!createdOnServer) {
        const accounts = readAccounts();
        if (accounts.some((account) => account.email.toLowerCase() === normalized)) {
          throw new Error('Email already registered.');
        }
        accounts.push({
          id: `local-${Date.now()}`,
          email: normalized,
          name: trimmedName,
          password,
          role: roleFor(normalized),
        });
        writeAccounts(accounts);
      }
    } finally {
      setIsLoading(false);
    }

    await login(normalized, password);
  };

  const logout = () => {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('user_data');
    setUser(null);
  };

  const hasRole = (role: UserRole): boolean => user?.role === role;

  const value: AuthContextType = {
    user,
    login,
    register,
    logout,
    isLoading,
    isAuthenticated: !!user,
    hasRole,
    isAuthor: hasRole('author') || hasRole('admin'),
    isAdmin: hasRole('admin'),
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
