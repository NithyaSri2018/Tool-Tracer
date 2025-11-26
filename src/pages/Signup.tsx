import React, { useState } from 'react';
import { useHistory } from 'react-router-dom';
import FormField from '../components/common/FormField';
import PrimaryButton from '../components/common/PrimaryButton';
import { theme } from '../styles/theme';
import { signup as signupService } from '../utils/authService';

const Signup: React.FC = () => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const history = useHistory();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    setLoading(true);
    try {
      const user = await signupService(form.name, form.email, form.password);
      history.push({
        pathname: '/signup-success',
        state: { name: user.name, email: user.email },
      });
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
        <h2 style={{ color: theme.colors.primary, marginBottom: 12, textShadow: '0 2px 8px rgba(0,0,0,0.2)' }}>Sign Up</h2>
        <label htmlFor="name" style={{ display: 'block', marginBottom: 4, fontWeight: 500, color: theme.colors.primary, textShadow: '0 1px 4px rgba(0,0,0,0.15)' }}>Name</label>
        <input
          id="name"
          type="text"
          name="name"
          placeholder="Enter your name"
          value={form.name}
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
        <label htmlFor="email" style={{ display: 'block', marginBottom: 4, fontWeight: 500, color: theme.colors.primary, textShadow: '0 1px 4px rgba(0,0,0,0.15)' }}>Email</label>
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
        <label htmlFor="password" style={{ display: 'block', marginBottom: 4, fontWeight: 500, color: theme.colors.primary, textShadow: '0 1px 4px rgba(0,0,0,0.15)' }}>Password</label>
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
        <label htmlFor="confirmPassword" style={{ display: 'block', marginBottom: 4, fontWeight: 500, color: theme.colors.primary, textShadow: '0 1px 4px rgba(0,0,0,0.15)' }}>Confirm Password</label>
        <input
          id="confirmPassword"
          type="password"
          name="confirmPassword"
          placeholder="Confirm your password"
          value={form.confirmPassword}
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
          {loading ? 'Signing up...' : 'Sign Up'}
        </button>
        {error && <div style={{ color: theme.colors.danger, marginTop: 8, fontWeight: 500, textShadow: '0 1px 4px rgba(0,0,0,0.15)', fontSize: 13 }}>{error}</div>}
        <a
          href="/login"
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
          Already have an account? Login
        </a>
      </form>
    </div>
  );
};

export default Signup; 