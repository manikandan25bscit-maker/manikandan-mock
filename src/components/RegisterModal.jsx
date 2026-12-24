import React, { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Eye,
  EyeOff,
  Landmark,
  UserPlus,
  X,
} from 'lucide-react';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const USERNAME_RE = /^[a-zA-Z0-9_]{3,20}$/;

function validateForm(values) {
  const errors = {};

  if (!values.fullName.trim()) {
    errors.fullName = 'Full name is required.';
  } else if (values.fullName.trim().length < 2) {
    errors.fullName = 'Please enter at least 2 characters.';
  }

  if (!values.email.trim()) {
    errors.email = 'Email address is required.';
  } else if (!EMAIL_RE.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!values.username.trim()) {
    errors.username = 'Username is required.';
  } else if (!USERNAME_RE.test(values.username.trim())) {
    errors.username = 'Use 3–20 letters, numbers, or underscores only.';
  }

  if (!values.password) {
    errors.password = 'Password is required.';
  } else if (values.password.length < 8) {
    errors.password = 'Password must be at least 8 characters long.';
  }

  if (!values.confirmPassword) {
    errors.confirmPassword = 'Please confirm your password.';
  } else if (values.confirmPassword !== values.password) {
    errors.confirmPassword = 'Passwords do not match.';
  }

  return errors;
}

export default function RegisterModal({ onClose, onRegistered }) {
  const [values, setValues] = useState({
    fullName: '',
    email: '',
    username: '',
    password: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [submittedUser, setSubmittedUser] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    const nextValues = { ...values, [name]: value };
    setValues(nextValues);
    if (touched[name]) {
      setErrors(validateForm(nextValues));
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors(validateForm(values));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const allTouched = {
      fullName: true,
      email: true,
      username: true,
      password: true,
      confirmPassword: true,
    };
    setTouched(allTouched);
    const nextErrors = validateForm(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length === 0) {
      const user = {
        fullName: values.fullName.trim(),
        email: values.email.trim(),
        username: values.username.trim(),
      };
      setSubmittedUser(user);
      if (onRegistered) onRegistered(user);
    }
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="register-title"
    >
      <div className="modal register-modal">
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
            <span className="brand-mark" style={{ width: 34, height: 34, borderRadius: 10 }}>
              <Landmark size={18} />
            </span>
            <div>
              <h2 id="register-title" style={{ fontSize: '1.2rem' }}>
                Join Playvia
              </h2>
              <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                Create your free civic learning account
              </p>
            </div>
          </div>
          <button className="close-btn" aria-label="Close registration" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        {submittedUser ? (
          <div className="register-success" role="status">
            <div className="success-icon-ring">
              <CheckCircle2 size={42} />
            </div>
            <h3>Registration Successful!</h3>
            <p>
              Welcome to Playvia, <strong>{submittedUser.fullName}</strong> (
              <code>@{submittedUser.username}</code>). Your civic passport is ready to go.
            </p>
            <button className="btn btn-gradient" onClick={onClose}>
              Start Learning
            </button>
          </div>
        ) : (
          <form className="register-form" onSubmit={handleSubmit} noValidate>
            <div className="form-group">
              <label htmlFor="reg-fullName">Full Name</label>
              <input
                id="reg-fullName"
                name="fullName"
                type="text"
                placeholder="e.g. Ananya Rao"
                value={values.fullName}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-invalid={Boolean(touched.fullName && errors.fullName)}
                className={touched.fullName && errors.fullName ? 'input-error' : ''}
              />
              {touched.fullName && errors.fullName && (
                <span className="field-error" role="alert">
                  <AlertCircle size={13} /> {errors.fullName}
                </span>
              )}
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="reg-email">Email</label>
                <input
                  id="reg-email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  value={values.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  aria-invalid={Boolean(touched.email && errors.email)}
                  className={touched.email && errors.email ? 'input-error' : ''}
                />
                {touched.email && errors.email && (
                  <span className="field-error" role="alert">
                    <AlertCircle size={13} /> {errors.email}
                  </span>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="reg-username">Username</label>
                <input
                  id="reg-username"
                  name="username"
                  type="text"
                  placeholder="ananya_civic"
                  value={values.username}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  aria-invalid={Boolean(touched.username && errors.username)}
                  className={touched.username && errors.username ? 'input-error' : ''}
                />
                {touched.username && errors.username && (
                  <span className="field-error" role="alert">
                    <AlertCircle size={13} /> {errors.username}
                  </span>
                )}
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="reg-password">Password</label>
              <div className="password-wrap">
                <input
                  id="reg-password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="At least 8 characters"
                  value={values.password}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  aria-invalid={Boolean(touched.password && errors.password)}
                  className={touched.password && errors.password ? 'input-error' : ''}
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
              {touched.password && errors.password && (
                <span className="field-error" role="alert">
                  <AlertCircle size={13} /> {errors.password}
                </span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="reg-confirmPassword">Confirm Password</label>
              <div className="password-wrap">
                <input
                  id="reg-confirmPassword"
                  name="confirmPassword"
                  type={showConfirm ? 'text' : 'password'}
                  placeholder="Re-enter your password"
                  value={values.confirmPassword}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  aria-invalid={Boolean(touched.confirmPassword && errors.confirmPassword)}
                  className={
                    touched.confirmPassword && errors.confirmPassword ? 'input-error' : ''
                  }
                />
                <button
                  type="button"
                  className="pw-toggle"
                  aria-label={showConfirm ? 'Hide confirm password' : 'Show confirm password'}
                  onClick={() => setShowConfirm((v) => !v)}
                >
                  {showConfirm ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
              {touched.confirmPassword && errors.confirmPassword && (
                <span className="field-error" role="alert">
                  <AlertCircle size={13} /> {errors.confirmPassword}
                </span>
              )}
            </div>

            <button type="submit" className="btn btn-gradient" style={{ width: '100%', marginTop: '0.35rem' }}>
              <UserPlus size={17} /> Create Account
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
