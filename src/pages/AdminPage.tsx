import React, { useEffect, useState } from 'react';
import { Lock, AlertCircle, Info } from 'lucide-react';
import {
  loginAdmin,
  logoutAdmin,
  subscribeToAuthState,
  DEMO_ADMIN_EMAIL,
  DEMO_ADMIN_PASSWORD,
  type AdminUser,
} from '../firebase/services';
import { isFirebaseConfigured } from '../firebase/config';
import { AdminDashboard } from '../components/AdminDashboard';
import { Logo } from '../components/Logo';

export const AdminPage: React.FC = () => {
  const [user, setUser] = useState<AdminUser | null>(null);
  const [authReady, setAuthReady] = useState(false);

  const [email, setEmail] = useState(isFirebaseConfigured ? '' : DEMO_ADMIN_EMAIL);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const unsubscribe = subscribeToAuthState((currentUser) => {
      setUser(currentUser);
      setAuthReady(true);
    });
    return () => unsubscribe();
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const loggedUser = await loginAdmin(email, password);
      setUser(loggedUser);
      setPassword('');
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Credenziali non valide. Verifica email e password.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await logoutAdmin();
    setUser(null);
  };

  if (!authReady) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center bg-[#FAF8F5] text-sm text-[#5C5555]">
        Verifica sessione in corso…
      </div>
    );
  }

  if (user) {
    return (
      <div className="min-h-[80vh] bg-[#FAF8F5]">
        <AdminDashboard user={user} onLogout={handleLogout} />
      </div>
    );
  }

  return (
    <div className="flex min-h-[78vh] items-center justify-center bg-[#FAF8F5] px-5 py-16">
      <div className="w-full max-w-md rounded-2xl border border-[#B89758]/35 bg-white p-8 shadow-[0_12px_38px_rgba(31,29,29,0.07)] sm:p-10">
        <div className="flex flex-col items-center text-center">
          <Logo variant="dark" compact />
          <div className="mt-6 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#6E1E2A]/10 text-[#6E1E2A]">
            <Lock className="h-5 w-5" />
          </div>
          <h1 className="mt-4 font-serif text-3xl font-medium text-[#1F1D1D]">
            Area Riservata
          </h1>
          <p className="mt-1.5 text-sm text-[#5C5555]">
            Accedi per gestire le fotografie e i testi della collezione SUV.
          </p>
        </div>

        {/* Avviso modalità Demo quando Firebase non è ancora configurato */}
        {!isFirebaseConfigured && (
          <div className="mt-6 rounded-xl border border-[#B89758]/40 bg-[#FAF8F5] p-4 text-xs leading-relaxed text-[#5C5555]">
            <p className="flex items-center gap-2 font-semibold text-[#6E1E2A]">
              <Info className="h-4 w-4 shrink-0 text-[#B89758]" />
              Modalità Demo Locale Attiva
            </p>
            <p className="mt-1.5">
              Firebase non è ancora collegato (vedi{' '}
              <code className="rounded bg-[#F3EFE8] px-1 py-0.5 text-[0.7rem]">
                src/firebase/config.js
              </code>
              ). Per testare subito la dashboard usa la password di test:{' '}
              <strong className="font-mono text-[#1F1D1D]">{DEMO_ADMIN_PASSWORD}</strong>
            </p>
          </div>
        )}

        {error && (
          <div
            role="alert"
            className="mt-5 flex items-center gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-800"
          >
            <AlertCircle className="h-4 w-4 shrink-0" />
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="mt-6 space-y-4">
          <div>
            <label
              htmlFor="admin-email"
              className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#5C5555] mb-1.5"
            >
              Email
            </label>
            <input
              id="admin-email"
              type="email"
              required
              autoComplete="username"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@suvvenetianbeads.it"
              className="min-h-[46px] w-full rounded-xl border border-[#B89758]/35 bg-[#FAF8F5] px-4 py-2.5 text-base sm:text-sm text-[#1F1D1D] focus:border-[#6E1E2A] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#5C5555] mb-1.5"
            >
              Password
            </label>
            <input
              id="admin-password"
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder={isFirebaseConfigured ? '••••••••' : 'admin123'}
              className="min-h-[46px] w-full rounded-xl border border-[#B89758]/35 bg-[#FAF8F5] px-4 py-2.5 text-base sm:text-sm text-[#1F1D1D] focus:border-[#6E1E2A] focus:bg-white focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="mt-2 min-h-[48px] w-full rounded-full bg-[#6E1E2A] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#4A121B] disabled:opacity-60"
          >
            {loading ? 'Accesso in corso…' : 'Accedi alla Dashboard'}
          </button>
        </form>
      </div>
    </div>
  );
};
