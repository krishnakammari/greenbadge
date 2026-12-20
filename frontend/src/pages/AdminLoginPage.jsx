import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Lock, AlertCircle, ArrowRight, ShieldCheck, ArrowLeft } from 'lucide-react';
import { BrandLogo } from '../components/BrandLogo';
import { apiRequest } from '../lib/api';
import { usePageMeta } from '../hooks/usePageMeta';

export function AdminLoginPage() {
  usePageMeta('Admin Login', 'Authorized GreenBadge management portal login.');
  const navigate = useNavigate();
  const [email, setEmail] = useState('admin@greenbadge.in');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const data = await apiRequest('/api/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      });
      localStorage.setItem('gb_admin_token', data.token);
      localStorage.setItem('gb_admin_user', JSON.stringify(data.admin));
      navigate('/admin', { replace: true });
    } catch (err) {
      setError(err.message || 'Invalid credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-forest-950 gb-grid-pattern flex flex-col justify-center px-4 py-12">
      <div className="mx-auto w-full max-w-md">
        <div className="mb-8 flex justify-center">
          <Link to="/">
            <BrandLogo variant="light" size="lg" />
          </Link>
        </div>

        <div className="rounded-2xl border border-white/15 bg-white p-8 shadow-2xl">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-forest-800 text-brass-500">
              <Lock className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-xl font-extrabold text-charcoal-950">Admin Dashboard</h1>
              <p className="text-xs text-charcoal-500">Authorized Management Access Only</p>
            </div>
          </div>

          {error && (
            <div className="mt-5 flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">
              <AlertCircle className="h-4 w-4 shrink-0" />
              {error}
            </div>
          )}

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700">
                Admin Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-charcoal-200 px-4 py-2.5 text-sm focus:border-forest-700 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700">
                Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="mt-1.5 w-full rounded-xl border border-charcoal-200 px-4 py-2.5 text-sm focus:border-forest-700 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-forest-800 px-5 py-3 text-sm font-bold text-white hover:bg-forest-700 disabled:opacity-60 cursor-pointer"
            >
              {loading ? 'Signing in...' : 'Sign In to Dashboard'}
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          {/* Local Demo Credentials Helper */}
          <div className="mt-6 rounded-xl border border-forest-800/15 bg-forest-50 p-4 text-xs text-charcoal-700">
            <div className="flex items-center gap-1.5 font-bold text-forest-800">
              <ShieldCheck className="h-4 w-4" /> Local Demo Credentials
            </div>
            <p className="mt-1.5 font-mono">
              Email: <strong>admin@greenbadge.in</strong>
              <br />
              Password: <strong>GreenBadge@2026</strong>
            </p>
            <button
              type="button"
              onClick={() => {
                setEmail('admin@greenbadge.in');
                setPassword('GreenBadge@2026');
              }}
              className="mt-2 text-xs font-bold text-forest-800 underline cursor-pointer"
            >
              Auto-fill demo credentials
            </button>
          </div>
        </div>

        <div className="mt-6 text-center">
          <Link to="/" className="inline-flex items-center gap-1.5 text-xs font-semibold text-forest-100/80 hover:text-white">
            <ArrowLeft className="h-3.5 w-3.5" /> Return to Public Website
          </Link>
        </div>
      </div>
    </div>
  );
}
