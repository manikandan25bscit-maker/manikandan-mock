import React, { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Eye,
  EyeOff,
  Landmark,
  LogIn,
  Mail,
  X,
} from 'lucide-react';

export default function LoginModal({ onClose, onLoginSuccess, onSwitchToRegister }) {
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [authError, setAuthError] = useState('');
  const [forgotMode, setForgotMode] = useState(false);
  const [resetEmail, setResetEmail] = useState('');
  const [resetSent, setResetSent] = useState(false);

  const validate = () => {
    const next = {};
    if (!identifier.trim()) {
      next.identifier = 'Please enter your email or username.';
    }
    if (!password) {
      next.password = 'Please enter your password.';
    } else if (password.length < 6) {
      next.password = 'Password must be at least 6 characters.';
    }
    return next;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setAuthError('');
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const cleanId = identifier.trim().toLowerCase();
    let storedUser = null;
    try {
      storedUser = JSON.parse(localStorage.getItem('playvia_user'));
    } catch {
      storedUser = null;
    }

    const matchesStored =
      storedUser &&
      (storedUser.email?.toLowerCase() === cleanId ||
        storedUser.username?.toLowerCase() === cleanId);

    if (!matchesStored) {
      setAuthError('Invalid email/username or password. Please check your credentials or register.');
      return;
    }

    if (onLoginSuccess) {
      onLoginSuccess(storedUser, rememberMe);
    }
    onClose();
  };

  const handleResetSubmit = (e) => {
    e.preventDefault();
    if (!resetEmail.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(resetEmail.trim())) {
      setAuthError('Please enter a valid email address to reset your password.');
      return;
    }
    setAuthError('');
    setResetSent(true);
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="login-title"
    >
      <div className="modal register-modal">
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
            <span className="brand-mark" style={{ width: 34, height: 34, borderRadius: 10 }}>
              <Landmark size={18} />
            </span>
            <div>
              <h2 id="login-title" style={{ fontSize: '1.2rem' }}>
                {forgotMode ? 'Reset Password' : 'Welcome Back'}
              </h2>
              <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                {forgotMode
                  ? 'We will send a reset link to your email'
                  : 'Sign in to continue your civic journey'}
              </p>
            </div>
          </div>
          <button className="close-btn" aria-label="Close login" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        {authError && (
          <div className="auth-error-banner" role="alert">
            <AlertCircle size={16} style={{ flexShrink: 0 }} />
            <span>{authError}</span>
          </div>
        )}

        {forgotMode ? (
          resetSent ? (
            <div className="register-success" role="status">
              <div className="success-icon-ring">
                <CheckCircle2 size={38} />
              </div>
              <h3>Check your inbox</h3>
              <p>
                If an account exists for <strong>{resetEmail.trim()}</strong>, a password reset
                link has been sent.
              </p>
              <button
                className="btn btn-primary"
                onClick={() => {
                  setForgotMode(false);
                  setResetSent(false);
                  setResetEmail('');
                }}
              >
                Back to Login
              </button>
            </div>
          ) : (
            <form className="register-form" onSubmit={handleResetSubmit} noValidate>
              <div className="form-group">
                <label htmlFor="reset-email">Account Email</label>
                <input
                  id="reset-email"
                  type="email"
                  placeholder="you@example.com"
                  value={resetEmail}
                  onChange={(e) => setResetEmail(e.target.value)}
                />
              </div>
              <button type="submit" className="btn btn-gradient" style={{ width: '100%' }}>
                <Mail size={16} /> Send Reset Link
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                style={{ width: '100%' }}
                onClick={() => {
                  setForgotMode(false);
                  setAuthError('');
                }}
              >
                Back to Login
              </button>
            </form>
          )
        ) : (
          <form className="register-form" onSubmit={handleSubmit} noValidate>
            <div className="form-group">
              <label htmlFor="login-identifier">Email or Username</label>
              <input
                id="login-identifier"
                type="text"
                autoComplete="username"
                placeholder="you@example.com or username"
                value={identifier}
                onChange={(e) => {
                  setIdentifier(e.target.value);
                  if (errors.identifier) setErrors((prev) => ({ ...prev, identifier: '' }));
                }}
                aria-invalid={Boolean(errors.identifier)}
                className={errors.identifier ? 'input-error' : ''}
              />
              {errors.identifier && (
                <span className="field-error" role="alert">
                  <AlertCircle size={13} /> {errors.identifier}
                </span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="login-password">Password</label>
              <div className="password-wrap">
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (errors.password) setErrors((prev) => ({ ...prev, password: '' }));
                  }}
                  aria-invalid={Boolean(errors.password)}
                  className={errors.password ? 'input-error' : ''}
                />
                <button
                  type="button"
                  className="pw-toggle"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  onClick={() => setShowPassword((v) => !v)}
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
              {errors.password && (
                <span className="field-error" role="alert">
                  <AlertCircle size={13} /> {errors.password}
                </span>
              )}
            </div>

            <div className="login-options">
              <label className="remember-label">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                />
                <span>Remember me</span>
              </label>
              <button
                type="button"
                className="link-btn"
                onClick={() => {
                  setForgotMode(true);
                  setAuthError('');
                }}
              >
                Forgot password?
              </button>
            </div>

            <button type="submit" className="btn btn-gradient" style={{ width: '100%' }}>
              <LogIn size={17} /> Login
            </button>

            <p className="auth-switch">
              New to Playvia?{' '}
              <button type="button" className="link-btn" onClick={onSwitchToRegister}>
                Create an account
              </button>
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
