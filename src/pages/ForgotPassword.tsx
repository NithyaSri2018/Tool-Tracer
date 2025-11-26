import React, { useState } from 'react';
import { theme } from '../styles/theme';
import { useHistory } from 'react-router-dom';

const ForgotPassword: React.FC = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const history = useHistory();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate sending reset link
    setSubmitted(true);
  };

  return (
    <div style={{ minHeight: '100vh', width: '100vw', display: 'flex', alignItems: 'center', justifyContent: 'center', background: "url('/login-bg.jpg') center/cover no-repeat", position: 'relative', overflow: 'hidden' }}>
      <form onSubmit={handleSubmit} style={{ width: 'auto', display: 'flex', flexDirection: 'column', alignItems: 'center', padding: 0 }}>
        <h2 style={{ color: theme.colors.primary, marginBottom: 12, textShadow: '0 2px 8px rgba(0,0,0,0.2)' }}>Forgot Password</h2>
        {submitted ? (
          <>
            <div style={{ color: theme.colors.success, fontWeight: 500, marginBottom: 12, textShadow: '0 1px 4px rgba(0,0,0,0.15)', fontSize: 13 }}>
              If an account with that email exists, a reset link has been sent.
            </div>
            <button onClick={() => history.push('/login')} style={{ background: theme.colors.primary, color: theme.colors.background, border: 'none', borderRadius: 6, padding: '8px 0', fontWeight: 600, cursor: 'pointer', boxShadow: '0 2px 8px rgba(0,0,0,0.15)', width: '220px', fontSize: 15 }}>Return to Login</button>
          </>
        ) : (
          <>
            <label htmlFor="email" style={{ display: 'block', marginBottom: 4, fontWeight: 500, color: theme.colors.primary, textShadow: '0 1px 4px rgba(0,0,0,0.15)' }}>Enter your email address</label>
            <input
              id="email"
              type="email"
              name="email"
              placeholder="Enter your email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
              style={{ width: '220px', padding: '8px', border: `1px solid ${theme.colors.border}`, borderRadius: theme.borderRadius, fontSize: 15, marginBottom: 4, background: 'rgba(255,255,255,0.18)' }}
            />
            <button type="submit" style={{ width: '220px', background: theme.colors.primary, color: theme.colors.background, border: 'none', borderRadius: 6, padding: '8px 0', fontWeight: 600, cursor: 'pointer', boxShadow: '0 2px 8px rgba(0,0,0,0.15)', fontSize: 15 }}>Send Reset Link</button>
          </>
        )}
      </form>
    </div>
  );
};

export default ForgotPassword; 