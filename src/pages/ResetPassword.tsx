import React, { useState } from 'react';
import { theme } from '../styles/theme';
import { useHistory } from 'react-router-dom';

const ResetPassword: React.FC = () => {
  const [form, setForm] = useState({ password: '', confirm: '' });
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const history = useHistory();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (form.password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    if (form.password !== form.confirm) {
      setError('Passwords do not match.');
      return;
    }
    // Simulate password reset
    setSubmitted(true);
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f8fafc' }}>
      <div style={{ background: 'white', borderRadius: 16, boxShadow: '0 2px 12px rgba(0,0,0,0.12)', padding: theme.spacing(10), minWidth: 340, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <h2 style={{ color: theme.colors.primary, marginBottom: theme.spacing(6) }}>Reset Password</h2>
        {submitted ? (
          <>
            <div style={{ color: theme.colors.success, fontWeight: 500, marginBottom: theme.spacing(6) }}>
              Your password has been reset successfully.
            </div>
            <button onClick={() => history.push('/login')} style={{ background: theme.colors.primary, color: theme.colors.background, border: 'none', borderRadius: 6, padding: `${theme.spacing(3)} ${theme.spacing(6)}`, fontWeight: 600, cursor: 'pointer' }}>Return to Login</button>
          </>
        ) : (
          <form onSubmit={handleSubmit} style={{ width: '100%' }}>
            <label htmlFor="password" style={{ display: 'block', marginBottom: theme.spacing(2), fontWeight: 500 }}>New Password</label>
            <input
              id="password"
              type="password"
              name="password"
              placeholder="Enter new password"
              value={form.password}
              onChange={handleChange}
              required
              style={{ width: '100%', padding: theme.spacing(3), border: `1px solid ${theme.colors.border}`, borderRadius: theme.borderRadius, fontSize: 16, marginBottom: theme.spacing(3) }}
            />
            <label htmlFor="confirm" style={{ display: 'block', marginBottom: theme.spacing(2), fontWeight: 500 }}>Confirm Password</label>
            <input
              id="confirm"
              type="password"
              name="confirm"
              placeholder="Confirm new password"
              value={form.confirm}
              onChange={handleChange}
              required
              style={{ width: '100%', padding: theme.spacing(3), border: `1px solid ${theme.colors.border}`, borderRadius: theme.borderRadius, fontSize: 16, marginBottom: theme.spacing(3) }}
            />
            {error && <div style={{ color: theme.colors.danger, marginBottom: theme.spacing(3), fontWeight: 500 }}>{error}</div>}
            <button type="submit" style={{ width: '100%', background: theme.colors.primary, color: theme.colors.background, border: 'none', borderRadius: 6, padding: `${theme.spacing(3)} 0`, fontWeight: 600, cursor: 'pointer' }}>Reset Password</button>
          </form>
        )}
      </div>
    </div>
  );
};

export default ResetPassword; 