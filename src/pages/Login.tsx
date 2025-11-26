import React, { useState } from 'react';
import { useHistory } from 'react-router-dom';
import { theme } from '../styles/theme';
import { login as loginService } from '../utils/authService';

const Login: React.FC = () => {
  const [scanned, setScanned] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const history = useHistory();

  const handleScan = (data: string | null) => {
    if (data && !scanned) {
      setScanned(true);
      alert(`Login successful! QR: ${data}`);
      // TODO: Redirect or set user context
    }
  };

  const handleError = (err: any) => {
    setError('Camera not found or scanning failed.');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await loginService(form.email, form.password);
      history.push('/dashboard');
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        width: '100vw',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: "url('/login-bg.jpg') center/cover no-repeat",
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <form onSubmit={handleSubmit} style={{ width: 'auto', display: 'flex', flexDirection: 'column', alignItems: 'center', padding: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 18 }}>
          <div style={{
            width: 70,
            height: 70,
            borderRadius: '50%',
            overflow: 'hidden',
            background: '#fff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 2px 8px rgba(0,0,0,0.10)',
            marginRight: 18,
          }}>
            <img 
              src="/logo.png" 
              alt="Tool Tracer Logo" 
              style={{ 
                width: '100%', 
                height: '100%', 
                objectFit: 'contain', 
                borderRadius: '50%',
                background: '#fff',
              }} 
            />
          </div>
          <h2 style={{ color: theme.colors.primary, margin: 0, textShadow: '0 2px 8px rgba(0,0,0,0.2)', fontSize: 32, fontWeight: 700 }}>Tool Tracer</h2>
        </div>
        <label htmlFor="email" style={{ display: 'block', marginBottom: 4, fontWeight: 500, color: theme.colors.primary, textShadow: '0 1px 4px rgba(0,0,0,0.15)' }}>Enter Email</label>
        <input
          id="email"
          type="email"
          name="email"
          placeholder="Enter your email"
          value={form.email}
          onChange={handleChange}
          required
          style={{
            width: '220px',
            padding: '8px',
            border: `1px solid ${theme.colors.border}`,
            borderRadius: theme.borderRadius,
            fontSize: 15,
            marginBottom: 4,
            background: 'rgba(255,255,255,0.18)',
          }}
        />
        <label htmlFor="password" style={{ display: 'block', marginBottom: 4, fontWeight: 500, color: theme.colors.primary, textShadow: '0 1px 4px rgba(0,0,0,0.15)' }}>Enter Password</label>
        <input
          id="password"
          type="password"
          name="password"
          placeholder="Enter your password"
          value={form.password}
          onChange={handleChange}
          required
          style={{
            width: '220px',
            padding: '8px',
            border: `1px solid ${theme.colors.border}`,
            borderRadius: theme.borderRadius,
            fontSize: 15,
            marginBottom: 4,
            background: 'rgba(255,255,255,0.18)',
          }}
        />
        <div style={{ textAlign: 'right', marginBottom: 8, width: '220px' }}>
          <a href="/forgot-password" style={{ color: theme.colors.primary, textDecoration: 'underline', fontSize: 13, cursor: 'pointer' }}>
            Forgot Password?
          </a>
        </div>
        <button
          type="submit"
          style={{
            width: '220px',
            background: theme.colors.primary,
            color: theme.colors.background,
            border: 'none',
            borderRadius: '6px',
            padding: '8px 0',
            fontWeight: 600,
            cursor: 'pointer',
            marginBottom: 12,
            boxShadow: '0 2px 8px rgba(0,0,0,0.15)'
          }}
          disabled={loading}
        >
          {loading ? 'Logging in...' : 'Login'}
        </button>
        <div style={{ margin: '8px 0', color: theme.colors.textSecondary, textShadow: '0 1px 4px rgba(0,0,0,0.15)', fontSize: 13 }}>or login with QR code</div>
        {error && <div style={{ color: theme.colors.danger, marginTop: 8, fontWeight: 500, textShadow: '0 1px 4px rgba(0,0,0,0.15)', fontSize: 13 }}>{error}</div>}
        <a
          href="/signup"
          style={{
            marginTop: 8,
            color: theme.colors.primary,
            textDecoration: 'underline',
            fontWeight: 500,
            cursor: 'pointer',
            display: 'block',
            textShadow: '0 1px 4px rgba(0,0,0,0.15)',
            fontSize: 13
          }}
        >
          Don't have an account? Sign up
        </a>
      </form>
    </div>
  );
};

export default Login; 