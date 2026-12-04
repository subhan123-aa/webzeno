import React, { useState } from 'react';
import { Lock, Mail, Eye, EyeOff, AlertCircle, ArrowLeft, Loader2, ShieldCheck } from 'lucide-react';
import webzenoLogo from '../../assets/webzeno-logo.png';
import { useAuth } from '../../context/AuthContext';

export default function AdminLoginPage({ onBackToSite }) {
  const { login, authError, isConfigured } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const mapAuthError = (err) => {
    const code = err?.code || '';
    if (code === 'auth/invalid-credential' || code === 'auth/wrong-password' || code === 'auth/user-not-found') {
      return 'Invalid email or password. Please check your admin credentials.';
    }
    if (code === 'auth/too-many-requests') {
      return 'Too many failed attempts. Please wait a moment and try again.';
    }
    if (code === 'auth/network-request-failed') {
      return 'Network error while connecting to Firebase Authentication.';
    }
    return err?.message || 'Unable to sign in right now.';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;

    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid admin email address.');
      return;
    }
    if (!password) {
      setError('Please enter your password.');
      return;
    }

    setError('');
    setSubmitting(true);
    try {
      await login(email, password);
    } catch (err) {
      setError(mapAuthError(err));
    } finally {
      setSubmitting(false);
    }
  };

  const displayError = error || authError;

  return (
    <div className="min-h-screen w-full bg-[#F8FAFC] flex flex-col justify-between px-4 py-8">
      {/* Top Bar */}
      <div className="w-full max-w-[1160px] mx-auto flex items-center justify-between">
        <button
          type="button"
          onClick={onBackToSite}
          className="inline-flex items-center gap-2 rounded-lg bg-white border border-[#E5E9F0] px-3.5 py-2 text-[13.5px] font-medium text-[#475569] hover:text-[#101B3A] hover:border-[#CBD5E1] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Website</span>
        </button>

        <div className="inline-flex items-center gap-1.5 rounded-full bg-[#EEF4FF] border border-[#DCE8FE] px-3 py-1 text-[12px] font-semibold text-[#075BFF]">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Authorized Admins Only</span>
        </div>
      </div>

      {/* Centered Login Card */}
      <div className="w-full max-w-[430px] mx-auto my-8 rounded-[18px] bg-white border border-[#E5E9F0] p-6 sm:p-8 shadow-[0_14px_38px_-10px_rgba(16,27,58,0.08)] text-left">
        <div className="flex flex-col items-center text-center">
          <img
            src={webzenoLogo}
            alt="WebZeno"
            className="w-[155px] h-auto object-contain"
          />
          <h1 className="mt-5 text-[22px] sm:text-[24px] font-bold tracking-[-0.02em] text-[#101B3A]">
            Admin Portal Sign In
          </h1>
          <p className="mt-1.5 text-[13.5px] text-[#64748B]">
            Sign in with your authorized WebZeno administrator account.
          </p>
        </div>

        {!isConfigured && (
          <div
            role="alert"
            className="mt-5 rounded-[11px] bg-amber-50 border border-amber-200 px-3.5 py-3 flex items-start gap-2.5 text-[12.5px] text-amber-900"
          >
            <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <span>
              Firebase Web SDK keys are not configured in <code>.env</code> yet for project{' '}
              <code>webzeno-18d67</code>. Copy <code>.env.example</code> to <code>.env</code> and add
              your Firebase API key and App ID.
            </span>
          </div>
        )}

        {displayError && (
          <div
            role="alert"
            className="mt-5 rounded-[11px] bg-red-50 border border-red-200 px-3.5 py-3 flex items-start gap-2.5 text-[13px] text-red-700"
          >
            <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
            <span>{displayError}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
          <div>
            <label htmlFor="admin-email" className="block text-[13px] font-semibold text-[#101B3A] mb-1.5">
              Admin Email
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-[#94A3B8] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="admin-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@webzeno.in"
                className="w-full h-[44px] rounded-[11px] bg-white border border-[#DCE7FB] pl-10 pr-3.5 text-[14px] text-[#101B3A] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#075BFF] focus:ring-2 focus:ring-[#075BFF]/15"
              />
            </div>
          </div>

          <div>
            <label htmlFor="admin-password" className="block text-[13px] font-semibold text-[#101B3A] mb-1.5">
              Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-[#94A3B8] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="admin-password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full h-[44px] rounded-[11px] bg-white border border-[#DCE7FB] pl-10 pr-10 text-[14px] text-[#101B3A] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#075BFF] focus:ring-2 focus:ring-[#075BFF]/15"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-[#101B3A] cursor-pointer"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full h-[46px] rounded-[11px] bg-[#075BFF] hover:bg-[#004AE0] disabled:opacity-70 text-[14.5px] font-semibold text-white shadow-[0_6px_18px_rgba(7,91,255,0.22)] transition-all duration-200 inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            {submitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Verifying Access...</span>
              </>
            ) : (
              <span>Sign In to Dashboard</span>
            )}
          </button>
        </form>

        <p className="mt-5 text-center text-[12px] text-[#64748B]">
          Public registration is disabled. Admin accounts are managed via Firebase project{' '}
          <span className="font-semibold text-[#101B3A]">webzeno-18d67</span>.
        </p>
      </div>

      <div className="text-center text-[12.5px] text-[#64748B]">
        &copy; 2026 WebZeno. Protected Admin Portal.
      </div>
    </div>
  );
}
