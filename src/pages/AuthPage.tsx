import { useState, type FormEvent } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Loader2,
  Mail,
  Wallet,
} from 'lucide-react';
import { useAuth } from '@/auth/authContext';

type Mode = 'signin' | 'signup';

type Status =
  | { kind: 'idle' }
  | { kind: 'error'; message: string }
  | { kind: 'check-email'; email: string };

export default function AuthPage() {
  const [mode, setMode] = useState<Mode>('signin');
  const [status, setStatus] = useState<Status>({ kind: 'idle' });
  const [submitting, setSubmitting] = useState(false);

  const [fullName, setFullName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const { signIn, signUp } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo =
    (location.state as { from?: string } | null)?.from ?? '/';

  function switchMode(next: Mode) {
    setMode(next);
    setStatus({ kind: 'idle' });
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;
    setStatus({ kind: 'idle' });
    setSubmitting(true);

    try {
      if (mode === 'signin') {
        const result = await signIn(email.trim(), password);
        if (!result.success) {
          setStatus({ kind: 'error', message: result.error });
          return;
        }
        navigate(redirectTo, { replace: true });
      } else {
        const result = await signUp({
          fullName: fullName.trim(),
          businessName: businessName.trim(),
          email: email.trim(),
          password,
        });
        if (!result.success) {
          setStatus({ kind: 'error', message: result.error });
          return;
        }
        if (result.needsEmailConfirmation) {
          setStatus({ kind: 'check-email', email: email.trim() });
          return;
        }
        navigate(redirectTo, { replace: true });
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="flex min-h-screen">
      {/* Brand panel */}
      <div className="hidden w-1/2 flex-col justify-between bg-primary-900 p-12 lg:flex">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-600 text-white">
            <Wallet className="h-6 w-6" />
          </div>
          <span className="text-lg font-bold text-white">
            Receivables Recovery
          </span>
        </div>

        <div>
          <h2 className="max-w-md text-3xl font-bold leading-tight text-white">
            Recover overdue payments faster, with less effort.
          </h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-primary-200">
            Track receivables, prioritize overdue accounts, and collect what
            you are owed — all from one professional workspace.
          </p>
          <ul className="mt-8 space-y-3">
            {[
              'Live view of total and overdue receivables',
              'Risk-ranked overdue accounts',
              'Collection performance at a glance',
            ].map((item) => (
              <li
                key={item}
                className="flex items-center gap-2 text-sm text-primary-100"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0 text-primary-300" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <p className="text-xs text-primary-300">
          &copy; 2026 Receivables Recovery Platform
        </p>
      </div>

      {/* Form panel */}
      <div className="flex w-full items-center justify-center bg-slate-100 px-4 py-12 sm:px-6 lg:w-1/2">
        <div className="w-full max-w-md">
          <div className="mb-8 flex items-center gap-3 lg:hidden">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary-600 text-white">
              <Wallet className="h-5 w-5" />
            </div>
            <span className="text-base font-bold text-slate-900">
              Receivables Recovery
            </span>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <h1 className="text-xl font-bold tracking-tight text-slate-900">
              {mode === 'signin' ? 'Welcome back' : 'Create your account'}
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              {mode === 'signin'
                ? 'Sign in to access your collections workspace.'
                : 'Register your business to get started.'}
            </p>

            {status.kind === 'check-email' && (
              <div className="mt-5 flex items-start gap-3 rounded-lg border border-sky-200 bg-sky-50 p-4">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-sky-600" />
                <div className="text-sm text-sky-800">
                  <p className="font-medium">Confirm your email address</p>
                  <p className="mt-1">
                    We sent a verification link to{' '}
                    <span className="font-medium">{status.email}</span>. Please
                    verify your email, then sign in.
                  </p>
                </div>
              </div>
            )}

            {status.kind === 'error' && (
              <div
                className="mt-5 flex items-start gap-3 rounded-lg border border-red-200 bg-red-50 p-4"
                role="alert"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
                <p className="text-sm text-red-700">{status.message}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              {mode === 'signup' && (
                <>
                  <div>
                    <label
                      htmlFor="fullName"
                      className="block text-sm font-medium text-slate-700"
                    >
                      Full name
                    </label>
                    <input
                      id="fullName"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Jane Smith"
                      className="mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm focus:border-primary-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-100"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="businessName"
                      className="block text-sm font-medium text-slate-700"
                    >
                      Business name
                    </label>
                    <input
                      id="businessName"
                      type="text"
                      required
                      value={businessName}
                      onChange={(e) => setBusinessName(e.target.value)}
                      placeholder="Smith Trading Co."
                      className="mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm focus:border-primary-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-100"
                    />
                  </div>
                </>
              )}

              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-slate-700"
                >
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm focus:border-primary-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-100"
                />
              </div>

              <div>
                <label
                  htmlFor="password"
                  className="block text-sm font-medium text-slate-700"
                >
                  Password
                </label>
                <input
                  id="password"
                  type="password"
                  required
                  minLength={6}
                  autoComplete={
                    mode === 'signin' ? 'current-password' : 'new-password'
                  }
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={
                    mode === 'signin'
                      ? 'Your password'
                      : 'At least 6 characters'
                  }
                  className="mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm focus:border-primary-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-100"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    {mode === 'signin' ? 'Signing in...' : 'Creating account...'}
                  </>
                ) : (
                  <>
                    {mode === 'signin' ? 'Sign in' : 'Create account'}
                    <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </button>
            </form>

            <p className="mt-6 text-center text-sm text-slate-500">
              {mode === 'signin' ? (
                <>
                  Don&apos;t have an account?{' '}
                  <button
                    type="button"
                    onClick={() => switchMode('signup')}
                    className="font-semibold text-primary-600 hover:text-primary-700"
                  >
                    Register your business
                  </button>
                </>
              ) : (
                <>
                  Already have an account?{' '}
                  <button
                    type="button"
                    onClick={() => switchMode('signin')}
                    className="font-semibold text-primary-600 hover:text-primary-700"
                  >
                    Sign in
                  </button>
                </>
              )}
            </p>
          </div>

          <p className="mt-6 text-center text-xs text-slate-400">
            By continuing, you agree to the platform terms of use.{' '}
            <Link to="/login" className="underline hover:text-slate-500">
              Learn more
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
