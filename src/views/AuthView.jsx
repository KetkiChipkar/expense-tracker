import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

// Change the brand text/logo here and it updates on every auth page
const BRAND = {
  logo: '💰',
  name: 'Expense Tracker'
};

function PasswordField({ id, value, onChange, placeholder, autoComplete }) {
  const [show, setShow] = useState(false);
  return (
    <div className="password-box">
      <input
        id={id}
        type={show ? 'text' : 'password'}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        autoComplete={autoComplete}
        required
      />
      <button
        type="button"
        className="toggle-password"
        onClick={() => setShow((s) => !s)}
        aria-label={show ? 'Hide password' : 'Show password'}
      >
        {show ? <EyeOff size={18} /> : <Eye size={18} />}
      </button>
    </div>
  );
}

const COPY = {
  login: { title: 'Welcome Back', sub: 'Continue your reading journey.', button: 'Login' },
  signup: { title: 'Create Account', sub: 'Join Train Your Brain and start your learning journey.', button: 'Create Account' },
  forgot: { title: 'Reset Password', sub: "Enter your email and we'll send you a reset link.", button: 'Send Reset Link' },
};

export default function AuthView({ mode, auth }) {
  const copy = COPY[mode];
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [remember, setRemember] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [busy, setBusy] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setNotice('');

    if (mode === 'signup') {
      if (name.trim().length < 2) return setError('Please enter your full name.');
      if (password.length < 8) return setError('Password must be at least 8 characters.');
      if (!/[A-Za-z]/.test(password) || !/\d/.test(password)) {
        return setError('Password must include at least one letter and one number.');
      }
      if (password !== confirm) return setError('Passwords do not match.');
    }

    setBusy(true);
    let result;
    if (mode === 'login') result = await auth.logIn({ email, password, remember });
    else if (mode === 'signup') result = await auth.signUp({ name: name.trim(), email, password });
    else result = await auth.resetPassword(email);
    setBusy(false);

    if (result?.error) return setError(result.error);
    if (mode === 'forgot') setNotice('If an account exists for that email, a reset link is on its way.');
    // On login/signup success the app switches pages automatically
  };

  return (
    <div className="auth-page">
      <div className="background-glow" />

      <div className="auth-container">
        <div className="auth-card">
          <div className="logo">
            {BRAND.logo}
            <h2>{BRAND.name}</h2>
          </div>

          <h1>{copy.title}</h1>
          <p>{copy.sub}</p>

          <form id={`${mode}Form`} onSubmit={handleSubmit} noValidate={false}>
            {mode === 'signup' && (
              <div className="input-group">
                <label htmlFor="name">Full Name</label>
                <input
                  type="text"
                  id="name"
                  placeholder="Enter your full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  autoComplete="name"
                  maxLength={60}
                  required
                />
              </div>
            )}

            <div className="input-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                required
              />
            </div>

            {mode !== 'forgot' && (
              <div className="input-group">
                <label htmlFor="password">Password</label>
                <PasswordField
                  id="password"
                  placeholder={mode === 'signup' ? 'Create password' : 'Enter your password'}
                  value={password}
                  onChange={setPassword}
                  autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
                />
              </div>
            )}

            {mode === 'signup' && (
              <div className="input-group">
                <label htmlFor="confirmPassword">Confirm Password</label>
                <input
                  type="password"
                  id="confirmPassword"
                  placeholder="Confirm password"
                  value={confirm}
                  onChange={(e) => setConfirm(e.target.value)}
                  autoComplete="new-password"
                  required
                />
              </div>
            )}

            {mode === 'login' && (
              <div className="options">
                <label>
                  <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} />
                  Remember Me
                </label>
                <a href="#forgot">Forgot Password?</a>
              </div>
            )}

            {error && <p className="auth-error" role="alert">{error}</p>}
            {notice && <p className="auth-notice" role="status">{notice}</p>}

            <button type="submit" className="auth-submit" disabled={busy}>
              {busy ? 'Please wait…' : copy.button}
            </button>
          </form>

          {mode === 'login' && (
            <div className="signup-link">
              Don&apos;t have an account? <a href="#signup">Create Account</a>
            </div>
          )}
          {mode === 'signup' && (
            <div className="login-link">
              Already have an account? <a href="#login">Login</a>
            </div>
          )}
          {mode === 'forgot' && (
            <div className="login-link">
              Remembered it? <a href="#login">Back to Login</a>
            </div>
          )}

          <a className="auth-back" href="#dashboard">← Back to app</a>
        </div>
      </div>
    </div>
  );
}
