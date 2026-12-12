import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Eye, EyeOff, KeyRound, Loader2, Lock, Mail, ShieldCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

export function LoginPage() {
  const { user, login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  if (user) return <Navigate to="/" replace />;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await login(email, password);
      navigate('/', { replace: true });
    } catch (err) {
      setError(err.response?.data?.error || 'Invalid credentials. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthShell
      title={
        <>
          Welcome back to <span className="font-serif-italic text-[#7651D6]">Tessux</span> Studio
        </>
      }
      subtitle="Sign in to manage projects, services, enquiries, and live website content."
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#242820]/70 mb-1.5">
            Admin Email
          </label>
          <div className="relative">
            <Mail className="w-4 h-4 text-[#789B5A] absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@tessuxdigital.com"
              className="w-full pl-11 pr-4 py-3 rounded-2xl bg-[#F7F8F4] border border-[#E9ECE7] text-sm focus:outline-none focus:border-[#7651D6] focus:bg-white"
            />
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#242820]/70">
              Password
            </label>
            <Link to="/forgot-password" className="text-xs font-semibold text-[#7651D6] hover:underline">
              Forgot password?
            </Link>
          </div>
          <div className="relative">
            <Lock className="w-4 h-4 text-[#789B5A] absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type={showPassword ? 'text' : 'password'}
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••••"
              className="w-full pl-11 pr-11 py-3 rounded-2xl bg-[#F7F8F4] border border-[#E9ECE7] text-sm focus:outline-none focus:border-[#7651D6] focus:bg-white"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              aria-pressed={showPassword}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1 rounded-lg text-[#242820]/55 hover:text-[#7651D6] focus:outline-none focus:text-[#7651D6] transition-colors"
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {error && (
          <div className="p-3.5 rounded-2xl bg-red-50 border border-red-200 text-xs font-medium text-red-700">
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="w-full py-3.5 rounded-full bg-[#7651D6] text-white font-semibold text-sm hover:bg-[#6441C2] transition-colors flex items-center justify-center gap-2 disabled:opacity-60"
        >
          {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <ArrowRight className="w-4 h-4" />}
          <span>{submitting ? 'Authenticating...' : 'Sign In to Dashboard'}</span>
        </button>
      </form>
    </AuthShell>
  );
}

export function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [devToken, setDevToken] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    try {
      const res = await api.post('/api/auth/forgot-password', { email });
      setMessage(res.data.message);
      if (res.data.devResetToken) setDevToken(res.data.devResetToken);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell title="Reset your password" subtitle="Enter your admin email to generate a secure reset token.">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#242820]/70 mb-1.5">
            Email Address
          </label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="admin@tessuxdigital.com"
            className="w-full px-4 py-3 rounded-2xl bg-[#F7F8F4] border border-[#E9ECE7] text-sm focus:outline-none focus:border-[#7651D6] focus:bg-white"
          />
        </div>

        {message && (
          <div className="p-4 rounded-2xl bg-[#A8C686]/20 border border-[#A8C686] text-xs text-[#242820] space-y-2">
            <p className="font-semibold">{message}</p>
            {devToken && (
              <div className="font-mono break-all bg-white p-2 rounded-xl border border-[#E9ECE7] text-[11px]">
                Token: {devToken}
              </div>
            )}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full py-3.5 rounded-full bg-[#7651D6] text-white font-semibold text-sm hover:bg-[#6441C2] transition-colors flex items-center justify-center gap-2"
        >
          {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <KeyRound className="w-4 h-4" />}
          <span>Request Reset Token</span>
        </button>

        <div className="flex items-center justify-between text-xs pt-2">
          <Link to="/login" className="text-[#242820]/65 hover:text-[#7651D6]">
            ← Back to Sign In
          </Link>
          <Link to="/reset-password" className="font-semibold text-[#7651D6] hover:underline">
            Have a reset token?
          </Link>
        </div>
      </form>
    </AuthShell>
  );
}

export function ResetPasswordPage() {
  const [email, setEmail] = useState('');
  const [token, setToken] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [status, setStatus] = useState({ type: '', text: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: '', text: '' });
    try {
      const res = await api.post('/api/auth/reset-password', { email, token, newPassword });
      setStatus({ type: 'ok', text: res.data.message });
    } catch (err) {
      setStatus({ type: 'err', text: err.response?.data?.error || 'Reset failed.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell title="Set a new password" subtitle="Paste your reset token and choose a strong password.">
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email address"
          className="w-full px-4 py-3 rounded-2xl bg-[#F7F8F4] border border-[#E9ECE7] text-sm focus:outline-none focus:border-[#7651D6]"
        />
        <input
          type="text"
          required
          value={token}
          onChange={(e) => setToken(e.target.value)}
          placeholder="Reset token"
          className="w-full px-4 py-3 rounded-2xl bg-[#F7F8F4] border border-[#E9ECE7] text-sm font-mono focus:outline-none focus:border-[#7651D6]"
        />
        <input
          type="password"
          required
          minLength={8}
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
          placeholder="New strong password (min 8 chars)"
          className="w-full px-4 py-3 rounded-2xl bg-[#F7F8F4] border border-[#E9ECE7] text-sm focus:outline-none focus:border-[#7651D6]"
        />

        {status.text && (
          <div
            className={`p-3.5 rounded-2xl text-xs font-medium border ${
              status.type === 'ok'
                ? 'bg-[#A8C686]/20 border-[#A8C686] text-[#242820]'
                : 'bg-red-50 border-red-200 text-red-700'
            }`}
          >
            {status.text}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full py-3.5 rounded-full bg-[#7651D6] text-white font-semibold text-sm hover:bg-[#6441C2] transition-colors"
        >
          {loading ? 'Updating...' : 'Update Password'}
        </button>

        <Link to="/login" className="block text-center text-xs text-[#7651D6] font-semibold hover:underline pt-1">
          Back to Sign In
        </Link>
      </form>
    </AuthShell>
  );
}

function AuthShell({ title, subtitle, children }) {
  return (
    <div className="min-h-screen bg-[#F7F8F4] flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 rounded-[32px] overflow-hidden bg-white border border-[#E9ECE7] shadow-soft">
        {/* Left Aurem-Inspired Pista & Purple Panel */}
        <div className="lg:col-span-5 bg-[#242820] text-white p-8 sm:p-10 flex flex-col justify-between relative overflow-hidden">
          <div className="absolute -bottom-24 -right-24 w-72 h-72 rounded-full bg-[#7651D6]/35 blur-3xl pointer-events-none" />
          <div className="absolute -top-20 -left-20 w-64 h-64 rounded-full bg-[#A8C686]/25 blur-3xl pointer-events-none" />

          <div className="relative z-10 flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-white/10 border border-white/15 p-1.5 flex items-center justify-center">
              <img src="/assets/images/logo.png" alt="Tessux Digital" className="w-full h-full object-contain" />
            </div>
            <div>
              <div className="font-display font-extrabold text-base">
                TESSUX <span className="text-[#A8C686]">DIGITAL</span>
              </div>
              <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-white/55">
                dashboard.tessuxdigital.app
              </div>
            </div>
          </div>

          <div className="relative z-10 my-10 space-y-4">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EEE8FA]/10 border border-[#EEE8FA]/20 text-[11px] font-mono uppercase tracking-wider text-[#A8C686]">
              <ShieldCheck className="w-3.5 h-3.5" /> Role-Protected Admin
            </span>
            <h2 className="text-3xl font-extrabold leading-tight">
              Manage your entire{' '}
              <span className="font-serif-italic font-normal text-[#A8C686] text-4xl">digital</span>{' '}
              ecosystem.
            </h2>
            <p className="text-sm text-white/70 leading-relaxed">
              Projects, services, client pipelines, media assets, and live website content powered by ASP.NET Core &amp; SQL Server.
            </p>
          </div>

          <div className="relative z-10 text-[11px] font-mono text-white/45">
            JWT In-Memory + HttpOnly Refresh Rotation
          </div>
        </div>

        {/* Right Form Panel */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:col-span-7 p-8 sm:p-12 flex flex-col justify-center"
        >
          <div className="mb-7">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#242820]">{title}</h1>
            <p className="mt-2 text-sm text-[#242820]/65">{subtitle}</p>
          </div>
          {children}
        </motion.div>
      </div>
    </div>
  );
}
