import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Mail,
  Lock,
  User,
  ArrowRight,
  ArrowLeft,
  KeyRound,
  ShieldCheck,
  AlertCircle,
  CheckCircle2,
  Eye,
  EyeOff,
} from 'lucide-react';

export type AuthMode = 'login' | 'signup' | 'verify' | 'forgot' | 'reset' | '2fa';

interface AuthModalProps {
  isOpen: boolean;
  initialMode?: AuthMode;
  onClose: () => void;
}

// Clean and user-friendly error sanitization (never show raw JSON/HTML syntax errors)
function sanitizeErrorMessage(err: any): string {
  if (!err) return 'An error occurred. Please try again.';
  const msg = typeof err === 'string' ? err : err.message || '';
  const lower = msg.toLowerCase();

  if (
    lower.includes('unexpected token') ||
    lower.includes('is not valid json') ||
    lower.includes('<html>') ||
    lower.includes('failed to fetch') ||
    lower.includes('networkerror') ||
    lower.includes('load failed')
  ) {
    return 'Unable to reach server. Please check your internet connection.';
  }
  if (lower.includes('popup-closed-by-user') || lower.includes('cancelled') || lower.includes('popup_closed')) {
    return 'Google sign-in was cancelled.';
  }
  if (
    lower.includes('wrong-password') ||
    lower.includes('invalid-credential') ||
    lower.includes('incorrect') ||
    lower.includes('invalid email or password')
  ) {
    return 'Incorrect email or password. Please try again.';
  }
  if (lower.includes('user-not-found') || lower.includes('no account found')) {
    return 'No account found with this email. Please sign up free.';
  }
  if (lower.includes('email-already-in-use') || lower.includes('already exists')) {
    return 'An account with this email already exists. Please log in.';
  }
  if (lower.includes('invalid-email') || lower.includes('valid email')) {
    return 'Please enter a valid email address.';
  }
  if (lower.includes('weak-password') || lower.includes('at least 8')) {
    return 'Password must be at least 8 characters long.';
  }
  if (lower.includes('expired') || lower.includes('invalid code') || lower.includes('invalid verification')) {
    return 'Invalid or expired verification code.';
  }
  return msg || 'Authentication failed. Please try again.';
}

export function AuthModal({ isOpen, initialMode = 'login', onClose }: AuthModalProps) {
  const [mode, setMode] = useState<AuthMode>(initialMode);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [verifyCode, setVerifyCode] = useState('');
  const [challengeToken, setChallengeToken] = useState('');
  const [twoFactorCode, setTwoFactorCode] = useState('');
  const [resendCooldown, setResendCooldown] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [googleConfig, setGoogleConfig] = useState<{ configured: boolean; clientId: string }>({
    configured: true,
    clientId: '',
  });
  const [appleConfig, setAppleConfig] = useState<{ configured: boolean; clientId: string }>({
    configured: false,
    clientId: '',
  });

  useEffect(() => {
    if (resendCooldown > 0) {
      const timer = setTimeout(() => setResendCooldown((c) => c - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [resendCooldown]);

  // Sync mode whenever initialMode changes & fetch server auth config
  useEffect(() => {
    setMode(initialMode);
    setError('');
    setSuccessMsg('');
    if (!isOpen) return;
    let cancelled = false;
    fetch('/api/config')
      .then((r) => (r.ok ? r.json() : null))
      .then((cfg) => {
        if (!cancelled && cfg) {
          setGoogleConfig({
            configured: Boolean(cfg.googleClientId && (cfg.features?.googleAuth !== false)),
            clientId: cfg.googleClientId || '',
          });
          setAppleConfig({
            configured: Boolean(cfg.appleConfigured && cfg.appleClientId),
            clientId: cfg.appleClientId || '',
          });
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [initialMode, isOpen]);

  // Handle ESC key to close modal & lock background scroll
  useEffect(() => {
    if (!isOpen) return;

    // Lock background scroll (standard and Lenis smooth scroll)
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const lenis = (window as any).lenis;
    if (lenis && typeof lenis.stop === 'function') {
      lenis.stop();
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      if (lenis && typeof lenis.start === 'function') {
        lenis.start();
      }
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  // Two-factor sign-in: the server returns a short-lived challenge instead of a session token
  const beginTwoFactor = (data: any) => {
    setChallengeToken(data?.challengeToken || '');
    setTwoFactorCode('');
    setError('');
    setSuccessMsg('');
    setMode('2fa');
    setIsLoading(false);
  };

  // Store Mongo + JWT user session and redirect to dashboard
  const completeAuthSession = (data: any, msg: string) => {
    const u = data?.user || {};
    const isAdmin = u.role === 'admin' || !!u.isAdmin;
    const userSession = {
      name: u.name || (u.email ? u.email.split('@')[0] : 'Account'),
      email: u.email || '',
      role: u.role || (isAdmin ? 'admin' : 'user'),
      isVerified: true,
      isPro: !!u.isPro || isAdmin,
      isAdmin,
      plan: u.plan || (isAdmin ? 'Unlimited' : 'Free'),
      avatar: u.avatar || '',
      token: data?.token || '',
    };
    if (userSession.token) {
      localStorage.setItem('hea_token', userSession.token);
      sessionStorage.setItem('hea_token', userSession.token);
    }
    localStorage.setItem('hea_session', JSON.stringify(userSession));
    sessionStorage.setItem('hea_session', JSON.stringify(userSession));
    setSuccessMsg(msg);
    let nextTarget = '/app.html#dashboard';
    try {
      const pendingPlan = sessionStorage.getItem('hea_pending_checkout');
      if (pendingPlan) {
        nextTarget = '/app.html#checkout';
      }
    } catch {}
    setTimeout(() => {
      window.location.href = nextTarget;
    }, 300);
  };

  const parseJsonSafe = async (res: Response): Promise<Record<string, any> | null> => {
    try {
      return await res.json();
    } catch {
      return null;
    }
  };

  const handleAppleSso = async () => {
    try {
      setIsLoading(true);
      setError('');
      if (!appleConfig.configured || !appleConfig.clientId) {
        throw new Error('Apple Sign-In is not configured on this server.');
      }

      const appleSdk: any = await new Promise((resolve, reject) => {
        const w = window as any;
        if (w.AppleID && w.AppleID.auth) return resolve(w.AppleID);
        const existing = document.getElementById('apple-signin-sdk');
        if (existing) {
          existing.addEventListener('load', () => resolve(w.AppleID));
          existing.addEventListener('error', () => reject(new Error('Failed to load Apple Sign-In SDK.')));
          return;
        }
        const s = document.createElement('script');
        s.id = 'apple-signin-sdk';
        s.src = 'https://appleid.cdn-apple.com/appleauth/static/jsapi/appleid/1/en_US/appleid.auth.js';
        s.async = true;
        s.onload = () => resolve(w.AppleID);
        s.onerror = () => reject(new Error('Failed to load Apple Sign-In SDK.'));
        document.head.appendChild(s);
      });

      appleSdk.auth.init({
        clientId: appleConfig.clientId,
        scope: 'name email',
        redirectURI: window.location.origin,
        usePopup: true,
      });

      const appleResp = await appleSdk.auth.signIn();
      const identityToken = appleResp?.authorization?.id_token;
      if (!identityToken) {
        throw new Error('Apple Sign-In did not return an identity token.');
      }

      const res = await fetch('/api/auth/apple', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ identityToken, user: appleResp.user || undefined }),
      });
      const data = await parseJsonSafe(res);
      if (res.ok && data?.twoFactorRequired) {
        beginTwoFactor(data);
        return;
      }
      if (!res.ok || !data?.success || !data?.token) {
        throw new Error(data?.error || 'Apple Sign-In failed.');
      }
      completeAuthSession(data, `Welcome, ${data.user?.name || 'User'}! Launching dashboard...`);
    } catch (err: any) {
      if (err?.error === 'popup_closed_by_user') {
        setError('Apple sign-in was cancelled.');
      } else {
        setError(sanitizeErrorMessage(err));
      }
    } finally {
      setIsLoading(false);
    }
  };

  // Google Single Sign-On via Google Identity Services (OAuth2 Popup with fallback)
  const handleGoogleSso = async () => {
    try {
      setIsLoading(true);
      setError('');

      const cfgRes = await fetch('/api/config');
      const cfg = cfgRes.ok ? await cfgRes.json() : {};
      const clientId = cfg.googleClientId || (window as any).GOOGLE_CLIENT_ID || '';
      if (!clientId) {
        throw new Error('Google Sign-In is not configured on this server.');
      }

      const g = (window as any).google;
      if (!g || !g.accounts) {
        throw new Error('Google Sign-In SDK is still loading. Please try again.');
      }

      // Priority 1: Google OAuth2 Token Client (opens real account chooser popup, bypasses One Tap blocking)
      if (g.accounts.oauth2 && typeof g.accounts.oauth2.initTokenClient === 'function') {
        const client = g.accounts.oauth2.initTokenClient({
          client_id: clientId,
          scope: 'email profile openid',
          callback: async (tokenResponse: any) => {
            try {
              if (!tokenResponse?.access_token) {
                setIsLoading(false);
                return;
              }
              const res = await fetch('/api/auth/google', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ accessToken: tokenResponse.access_token }),
              });
              const data = await res.json();
              if (res.ok && data?.twoFactorRequired) {
                beginTwoFactor(data);
                return;
              }
              if (!res.ok || !data.success || !data.token) {
                throw new Error(data.error || 'Google authentication failed.');
              }
              completeAuthSession(data, `Welcome, ${data.user?.name || 'User'}! Launching dashboard...`);
            } catch (err: any) {
              setError(sanitizeErrorMessage(err));
            } finally {
              setIsLoading(false);
            }
          },
          error_callback: (err: any) => {
            setIsLoading(false);
            if (err?.type !== 'popup_closed') {
              setError('Google sign-in popup was closed.');
            }
          },
        });
        client.requestAccessToken({ prompt: 'select_account' });
        return;
      }

      // Priority 2: Fallback to Google ID Token initialize & prompt
      await new Promise<void>((resolve, reject) => {
        g.accounts.id.initialize({
          client_id: clientId,
          callback: async (response: any) => {
            try {
              if (!response?.credential) {
                throw new Error('Google did not return a credential token.');
              }
              const res = await fetch('/api/auth/google', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ credential: response.credential }),
              });
              const data = await res.json();
              if (res.ok && data?.twoFactorRequired) {
                beginTwoFactor(data);
                return;
              }
              if (!res.ok || !data.success || !data.token) {
                throw new Error(data.error || 'Google authentication failed.');
              }
              completeAuthSession(data, `Welcome, ${data.user?.name || 'User'}! Launching dashboard...`);
              resolve();
            } catch (e) {
              reject(e);
            }
          },
        });
        g.accounts.id.prompt((notification: any) => {
          if (
            notification &&
            (notification.isNotDisplayed?.() ||
              notification.isSkippedMoment?.() ||
              notification.isDismissedMoment?.())
          ) {
            reject(new Error('Google sign-in prompt was closed or blocked.'));
          }
        });
      });
    } catch (err: any) {
      setError(sanitizeErrorMessage(err));
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendCode = async () => {
    if (resendCooldown > 0 || isLoading) return;
    try {
      setIsLoading(true);
      setError('');
      setSuccessMsg('');
      const cleanEmail = email.toLowerCase().trim();
      const res = await fetch('/api/auth/resend-code', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: cleanEmail }),
      });
      const data = await parseJsonSafe(res);
      if (res.ok && data?.success) {
        setSuccessMsg('A fresh 6-digit code has been sent to your email!');
        setResendCooldown(45);
      } else {
        setError(data?.error || 'Failed to resend verification code. Please wait a moment.');
      }
    } catch (err: any) {
      setError(sanitizeErrorMessage(err));
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    setSuccessMsg('');

    const cleanEmail = email.toLowerCase().trim();
    const cleanName = (name || cleanEmail.split('@')[0]).trim();

    try {
      // 1. SIGNUP FLOW (MongoDB + Email OTP)
      if (mode === 'signup') {
        if (password.length < 8) {
          setError('Password must be at least 8 characters long.');
          return;
        }
        const res = await fetch('/api/auth/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: cleanEmail, password, name: cleanName }),
        });
        const data = await parseJsonSafe(res);
        if (!data) {
          setError('Unable to reach server. Please check your internet connection.');
          return;
        }
        if (res.ok && data.success) {
          if (data.token) {
            completeAuthSession(data, 'Account created! Launching dashboard...');
          } else {
            setMode('verify');
            setSuccessMsg('Verification code sent! Please check your inbox.');
          }
        } else {
          setError(data.error || 'Failed to create account.');
        }
        return;
      }

      // 2. LOGIN FLOW (MongoDB + JWT)
      if (mode === 'login') {
        const res = await fetch('/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: cleanEmail, password }),
        });
        const data = await parseJsonSafe(res);
        if (!data) {
          setError('Unable to reach server. Please check your internet connection.');
          return;
        }
        if (res.ok && data.twoFactorRequired) {
          beginTwoFactor(data);
        } else if (res.ok && data.success && data.token) {
          completeAuthSession(data, 'Login successful! Launching dashboard...');
        } else if (res.status === 403 && data.error === 'email_not_verified') {
          setMode('verify');
          setError('Please verify your email address to continue.');
        } else {
          setError(data.error || 'Invalid email or password.');
        }
        return;
      }

      // 3. VERIFY OTP CODE FLOW
      if (mode === 'verify') {
        const res = await fetch('/api/auth/verify-email', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: cleanEmail, code: verifyCode.trim() }),
        });
        const data = await parseJsonSafe(res);
        if (!data) {
          setError('Unable to reach server. Please check your internet connection.');
          return;
        }
        if (res.ok && data.success && data.token) {
          completeAuthSession(data, 'Email verified successfully! Launching dashboard...');
        } else {
          setError(data.error || 'Invalid or expired verification code.');
        }
        return;
      }

      // 3b. TWO-FACTOR CODE FLOW
      if (mode === '2fa') {
        const res = await fetch('/api/auth/login/2fa', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ challengeToken, code: twoFactorCode.trim() }),
        });
        const data = await parseJsonSafe(res);
        if (!data) {
          setError('Unable to reach server. Please check your internet connection.');
          return;
        }
        if (res.ok && data.success && data.token) {
          const note = data.usedRecoveryCode ? ` (${data.recoveryCodesRemaining} recovery codes left)` : '';
          completeAuthSession(data, `Login successful${note}! Launching dashboard...`);
        } else if (data.code === 'CHALLENGE_EXPIRED' || data.code === 'CHALLENGE_INVALID') {
          setMode('login');
          setError(data.error || 'Your sign-in attempt expired. Please log in again.');
        } else {
          setError(data.error || 'Invalid authentication code.');
        }
        return;
      }

      // 4. FORGOT PASSWORD FLOW
      if (mode === 'forgot') {
        const res = await fetch('/api/auth/forgot-password', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: cleanEmail }),
        });
        const data = await parseJsonSafe(res);
        if (!data) {
          setError('Unable to reach server. Please check your internet connection.');
          return;
        }
        if (res.ok && data.success) {
          setMode('reset');
          setSuccessMsg('If an account exists for this email, a reset code was sent.');
        } else {
          setError(data.error || 'Failed to send reset code.');
        }
        return;
      }

      // 5. RESET PASSWORD FLOW
      if (mode === 'reset') {
        if (!newPassword || newPassword.length < 8) {
          setError('Password must be at least 8 characters long.');
          return;
        }
        const res = await fetch('/api/auth/reset-password', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: cleanEmail, code: verifyCode.trim(), newPassword }),
        });
        const data = await parseJsonSafe(res);
        if (!data) {
          setError('Unable to reach server. Please check your internet connection.');
          return;
        }
        if (res.ok && data.twoFactorRequired) {
          beginTwoFactor(data);
        } else if (res.ok && data.success && data.token) {
          completeAuthSession(data, 'Password reset successful! Launching dashboard...');
        } else {
          setError(data.error || 'Invalid or expired reset code.');
        }
        return;
      }
    } catch (err: any) {
      setError(sanitizeErrorMessage(err));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] overflow-y-auto overscroll-contain">
        {/* Soft Frosted Glass Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#0b132b]/30 backdrop-blur-md"
        />

        {/* Scroll Centering Wrapper */}
        <div className="min-h-full flex items-center justify-center p-3 sm:p-4">
          {/* Modal Window: Frosted Glass Transparent Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="relative w-full max-w-[400px] bg-white/75 backdrop-blur-2xl rounded-3xl p-5 sm:p-5 shadow-[0_20px_60px_rgba(0,112,243,0.18),0_0_0_1px_rgba(255,255,255,0.7)] border border-white/80 z-10 space-y-3 my-auto"
          >
            {/* Prominent Close Cross Button */}
            <button
              onClick={onClose}
              type="button"
              className="absolute top-3.5 right-3.5 w-7 h-7 rounded-full bg-white/70 hover:bg-white text-slate-500 hover:text-slate-900 flex items-center justify-center transition-all z-20 cursor-pointer shadow-xs border border-white/90"
              aria-label="Close"
            >
              <X className="w-3.5 h-3.5 stroke-[2.5]" />
            </button>

            {/* Brand Header */}
            <div className="text-center space-y-0.5">
              <div className="inline-flex items-center gap-1.5 justify-center">
                <svg className="w-5 h-3.5 text-[#0070f3]" viewBox="0 0 54 36" fill="none">
                  <path
                    d="M15.5 8C10.25 8 6 12.25 6 17.5C6 22.75 10.25 27 15.5 27C21.2 27 24.6 20.8 27 17.5C29.4 14.2 32.8 8 38.5 8C43.75 8 48 12.25 48 17.5C48 22.75 43.75 27 38.5 27C32.8 27 29.4 20.8 27 17.5C24.6 14.2 21.2 8 15.5 8Z"
                    stroke="#0070f3"
                    strokeWidth="6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span className="font-extrabold text-base text-[#0070f3]">HEA Link</span>
              </div>

              <h3 className="text-lg sm:text-xl font-extrabold text-[#0b132b] tracking-tight">
                {mode === 'login' && 'Welcome Back'}
                {mode === 'signup' && 'Create Free Account'}
                {mode === 'verify' && 'Verify Your Email'}
                {mode === 'forgot' && 'Reset Password'}
                {mode === 'reset' && 'Set New Password'}
                {mode === '2fa' && 'Two-Factor Authentication'}
              </h3>
              <p className="text-[11px] text-slate-500 max-w-xs mx-auto leading-relaxed">
                {mode === 'login' && 'Log in to manage your short links, QR codes, and analytics.'}
                {mode === 'signup' && 'Start shortening links with custom branding in seconds.'}
                {mode === 'verify' && `Enter the 6-digit OTP verification code sent to ${email}.`}
                {mode === 'forgot' && "Enter your registered email and we'll send you a 6-digit code."}
                {mode === 'reset' && `Enter the 6-digit code sent to ${email} and set your new password.`}
                {mode === '2fa' && 'Enter the 6-digit code from your authenticator app, or one of your recovery codes.'}
              </p>
            </div>

            {/* Mode Switcher Tabs (Login / Signup) */}
            {(mode === 'login' || mode === 'signup') && (
              <div className="flex bg-slate-200/40 backdrop-blur-sm p-1 rounded-2xl text-xs font-bold border border-white/60">
                <button
                  type="button"
                  onClick={() => {
                    setMode('login');
                    setError('');
                  }}
                  className={`flex-1 py-1 rounded-xl transition-all cursor-pointer ${
                    mode === 'login'
                      ? 'bg-white/95 text-[#0070f3] shadow-xs'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  Log In
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMode('signup');
                    setError('');
                  }}
                  className={`flex-1 py-1 rounded-xl transition-all cursor-pointer ${
                    mode === 'signup'
                      ? 'bg-white/95 text-[#0070f3] shadow-xs'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  Sign Up Free
                </button>
              </div>
            )}

            {/* Social SSO Buttons (rendered only when configured on server) */}
            {(mode === 'login' || mode === 'signup') && (googleConfig.configured || appleConfig.configured) && (
              <div>
                {googleConfig.configured && (
                  <button
                    type="button"
                    onClick={handleGoogleSso}
                    className="w-full py-2 px-3 rounded-xl border border-white/90 bg-white/70 hover:bg-white text-slate-700 font-semibold text-xs flex items-center justify-center gap-2 shadow-xs transition-all cursor-pointer"
                  >
                    <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
                      <path
                        fill="#EA4335"
                        d="M12 5c1.6 0 3 .6 4.1 1.6l3.1-3.1C17.3 1.7 14.8 1 12 1 7.5 1 3.7 3.6 1.9 7.3l3.7 2.9C6.5 7.4 9 5 12 5z"
                      />
                      <path
                        fill="#4285F4"
                        d="M23.5 12.3c0-.8-.1-1.7-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.8-2.4 3.7l3.7 2.9c2.2-2 3.7-5 3.7-8.8z"
                      />
                      <path
                        fill="#FBBC05"
                        d="M5.6 14.8c-.2-.7-.4-1.5-.4-2.3s.2-1.6.4-2.3L1.9 7.3C.7 9.7 0 12 0 12s.7 2.3 1.9 4.7l3.7-2.9z"
                      />
                      <path
                        fill="#34A853"
                        d="M12 23c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3 0-5.5-2.4-6.4-5.2L1.9 16c1.8 3.7 5.6 7 10.1 7z"
                      />
                    </svg>
                    <span>Continue with Google</span>
                  </button>
                )}

                {appleConfig.configured && (
                  <button
                    type="button"
                    onClick={handleAppleSso}
                    className={`w-full ${googleConfig.configured ? 'mt-2' : ''} py-2 px-3 rounded-xl border border-white/90 bg-white/70 hover:bg-white text-slate-700 font-semibold text-xs flex items-center justify-center gap-2 shadow-xs transition-all cursor-pointer`}
                  >
                    <span>Continue with Apple</span>
                  </button>
                )}

                <div className="relative my-2">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-slate-200/70" />
                  </div>
                  <div className="relative flex justify-center text-[10px] uppercase">
                    <span className="bg-white/80 px-2 text-slate-400 font-bold backdrop-blur-sm rounded">Or email</span>
                  </div>
                </div>
              </div>
            )}

            {/* Error & Success Alerts */}
            {error && (
              <div className="p-2.5 rounded-xl bg-rose-50/90 backdrop-blur-sm border border-rose-200 text-xs text-rose-700 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 text-rose-500" />
                <span>{error}</span>
              </div>
            )}

            {successMsg && (
              <div className="p-2.5 rounded-xl bg-emerald-50/90 backdrop-blur-sm border border-emerald-200 text-xs text-emerald-800 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
                <span>{successMsg}</span>
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-2.5">
              {mode === 'signup' && (
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-0.5">Full Name</label>
                  <div className="relative">
                    <User className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your Name"
                      className="w-full pl-9 pr-3 py-1.5 rounded-xl border border-slate-200/80 bg-white/70 focus:bg-white text-xs focus:outline-none focus:ring-2 focus:ring-[#0070f3] focus:border-transparent transition-all"
                    />
                  </div>
                </div>
              )}

              {/* Email Input for Login, Signup & Forgot Password */}
              {(mode === 'login' || mode === 'signup' || mode === 'forgot') && (
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-0.5">Email Address</label>
                  <div className="relative">
                    <Mail className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="w-full pl-9 pr-3 py-1.5 rounded-xl border border-slate-200/80 bg-white/70 focus:bg-white text-xs focus:outline-none focus:ring-2 focus:ring-[#0070f3] focus:border-transparent transition-all"
                    />
                  </div>
                </div>
              )}

              {/* Password Input for Login & Signup */}
              {(mode === 'login' || mode === 'signup') && (
                <div>
                  <div className="flex items-center justify-between mb-0.5">
                    <label className="text-[11px] font-semibold text-slate-700">Password</label>
                    {mode === 'login' && (
                      <button
                        type="button"
                        onClick={() => {
                          setMode('forgot');
                          setError('');
                          setSuccessMsg('');
                        }}
                        className="text-[10px] text-[#0070f3] hover:underline font-medium cursor-pointer"
                      >
                        Forgot password?
                      </button>
                    )}
                  </div>
                  <div className="relative">
                    <Lock className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full pl-9 pr-9 py-1.5 rounded-xl border border-slate-200/80 bg-white/70 focus:bg-white text-xs focus:outline-none focus:ring-2 focus:ring-[#0070f3] focus:border-transparent transition-all"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((v) => !v)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                    >
                      {showPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>
              )}

              {/* Two-factor code input */}
              {mode === '2fa' && (
                <div className="space-y-3">
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-700 mb-1">Authentication code</label>
                    <input
                      type="text"
                      inputMode="text"
                      autoComplete="one-time-code"
                      maxLength={11}
                      required
                      autoFocus
                      value={twoFactorCode}
                      onChange={(e) => setTwoFactorCode(e.target.value.replace(/[^0-9a-fA-F-]/g, ''))}
                      placeholder="123456"
                      className="w-full py-2.5 px-3 text-center tracking-[0.3em] font-mono text-xl font-bold rounded-xl border border-slate-200/80 bg-white/70 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0070f3] transition-all shadow-inner"
                    />
                    <p className="mt-1.5 text-[10.5px] text-slate-500">Lost your phone? Enter a recovery code like <span className="font-mono">a1b2c-3d4e5</span>.</p>
                  </div>
                </div>
              )}

              {/* Verify OTP Code Input & Email Card */}
              {mode === 'verify' && (
                <div className="space-y-3">
                  <div className="p-3 rounded-2xl bg-blue-50/90 border border-blue-100 flex items-center gap-3 shadow-xs">
                    <div className="w-10 h-10 rounded-xl bg-blue-600/10 text-[#0070f3] flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5 text-[#0070f3]" />
                    </div>
                    <div className="text-left overflow-hidden">
                      <p className="text-[11px] font-semibold text-slate-600">Verification code sent to:</p>
                      <p className="text-xs font-bold text-[#0070f3] truncate font-mono">{email}</p>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                      Enter 6-Digit Verification Code
                    </label>
                    <input
                      type="text"
                      maxLength={6}
                      required
                      autoFocus
                      value={verifyCode}
                      onChange={(e) => setVerifyCode(e.target.value.replace(/\D/g, ''))}
                      placeholder="123456"
                      className="w-full py-2.5 px-3 text-center tracking-[0.4em] font-mono text-xl font-bold rounded-xl border border-slate-200/80 bg-white/70 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0070f3] transition-all shadow-inner"
                    />
                  </div>

                  <div className="flex items-center justify-between pt-1 text-[11px]">
                    <span className="text-slate-500">Didn't receive the email?</span>
                    <button
                      type="button"
                      onClick={handleResendCode}
                      disabled={isLoading || resendCooldown > 0}
                      className="font-bold text-[#0070f3] hover:underline cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed transition-opacity"
                    >
                      {resendCooldown > 0 ? `Resend in ${resendCooldown}s` : 'Resend Code'}
                    </button>
                  </div>

                  <div className="pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        setMode('signup');
                        setError('');
                        setSuccessMsg('');
                      }}
                      className="w-full text-center text-[11px] font-medium text-slate-500 hover:text-slate-800 transition-colors cursor-pointer"
                    >
                      Wrong email address? <span className="underline font-semibold">Change email</span>
                    </button>
                  </div>
                </div>
              )}

              {/* Reset Mode: OTP Code + New Password */}
              {mode === 'reset' && (
                <>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-700 mb-0.5">
                      6-Digit Reset Code
                    </label>
                    <input
                      type="text"
                      maxLength={6}
                      required
                      value={verifyCode}
                      onChange={(e) => setVerifyCode(e.target.value)}
                      placeholder="123456"
                      className="w-full py-2 px-3 text-center tracking-widest font-mono text-base font-bold rounded-xl border border-slate-200/80 bg-white/70 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0070f3] transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-700 mb-0.5">
                      New Password
                    </label>
                    <div className="relative">
                      <KeyRound className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                      <input
                        type={showNewPassword ? 'text' : 'password'}
                        required
                        minLength={8}
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        placeholder="At least 8 characters"
                        className="w-full pl-9 pr-9 py-1.5 rounded-xl border border-slate-200/80 bg-white/70 focus:bg-white text-xs focus:outline-none focus:ring-2 focus:ring-[#0070f3] focus:border-transparent transition-all"
                      />
                      <button
                        type="button"
                        onClick={() => setShowNewPassword((v) => !v)}
                        aria-label={showNewPassword ? 'Hide password' : 'Show password'}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                      >
                        {showNewPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                      </button>
                    </div>
                  </div>
                </>
              )}

              <button
                type="submit"
                disabled={isLoading}
                className="w-full mt-1.5 py-2.5 px-4 rounded-xl bg-[#0070f3] hover:bg-blue-600 active:scale-[0.99] text-white font-bold text-xs sm:text-sm shadow-md shadow-blue-500/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>
                  {isLoading ? (
                    'Processing...'
                  ) : mode === 'login' ? (
                    'Log in to Account'
                  ) : mode === 'signup' ? (
                    'Create Free Account'
                  ) : mode === 'verify' ? (
                    'Verify & Launch Dashboard'
                  ) : mode === '2fa' ? (
                    'Verify & Log In'
                  ) : mode === 'forgot' ? (
                    'Send Reset Code'
                  ) : (
                    'Set New Password & Log In'
                  )}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>

              {/* Back to Login link for Forgot / Reset modes */}
              {(mode === 'forgot' || mode === 'reset' || mode === '2fa') && (
                <button
                  type="button"
                  onClick={() => {
                    setMode('login');
                    setError('');
                    setSuccessMsg('');
                  }}
                  className="w-full text-center text-[11px] font-semibold text-slate-500 hover:text-[#0070f3] flex items-center justify-center gap-1.5 pt-1 transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Back to Log In</span>
                </button>
              )}
            </form>

            {/* Footer Security Badge */}
            <div className="pt-1.5 text-center border-t border-slate-200/60 text-[10.5px] text-slate-400 flex items-center justify-center gap-1.5 font-medium">
              <ShieldCheck className="w-3.5 h-3.5 text-[#0070f3]" />
              <span>End-to-end encrypted with HEA Cloud Auth</span>
            </div>
          </motion.div>
        </div>
      </div>
    </AnimatePresence>
  );
}
