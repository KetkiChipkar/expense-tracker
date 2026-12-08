import { useState } from 'react';

export default function ProfileView({ user, auth }) {
  const [name, setName] = useState(user.name);
  const [msg, setMsg] = useState('');

  const save = async (e) => {
    e.preventDefault();
    const result = await auth.updateName(name.trim());
    setMsg(result.error || 'Name updated.');
  };

  const resend = async () => {
    const result = await auth.resendVerification();
    setMsg(result.error || 'Verification email sent. Check your inbox.');
  };

  return (
    <>
      <div className="page-head">
        <h1>My Profile</h1>
        <p>Your account details.</p>
      </div>

      <section className="card profile-card">
        <form onSubmit={save} className="setting-field">
          <span>Full name</span>
          <input type="text" value={name} maxLength={60} onChange={(e) => setName(e.target.value)} required />
          <button type="submit" className="btn primary" disabled={!name.trim() || name.trim() === user.name}>
            Save name
          </button>
        </form>

        <div className="setting-field">
          <span>Email</span>
          <strong>{user.email}</strong>
          {user.emailVerified ? (
            <small>✔ Verified</small>
          ) : (
            <small>
              Not verified yet.{' '}
              <button type="button" className="link-btn" onClick={resend}>Resend verification email</button>
            </small>
          )}
        </div>

        {msg && <p className="auth-notice" role="status">{msg}</p>}
      </section>
    </>
  );
}
