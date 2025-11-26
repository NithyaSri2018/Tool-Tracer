import React, { useState } from 'react';
import SectionCard from '../components/common/SectionCard';
import FormField from '../components/common/FormField';
import PrimaryButton from '../components/common/PrimaryButton';
import { theme } from '../styles/theme';

const ChangePassword: React.FC = () => {
  const [form, setForm] = useState({
    login: '',
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [show, setShow] = useState({
    current: false,
    new: false,
    confirm: false,
  });

  // Password validation regex: min 8 chars, upper, lower, number, special char
  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]).{8,}$/;

  const validate = () => {
    const newErrors: { [key: string]: string } = {};
    if (!form.login) newErrors.login = 'Login is required';
    if (!form.currentPassword) newErrors.currentPassword = 'Current password is required';
    if (!form.newPassword) newErrors.newPassword = 'New password is required';
    else if (!passwordRegex.test(form.newPassword))
      newErrors.newPassword = 'Password must be at least 8 characters and include upper, lower, number, and special character';
    if (form.newPassword !== form.confirmPassword)
      newErrors.confirmPassword = 'Passwords do not match';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
  };

  const handleShowToggle = (field: 'current' | 'new' | 'confirm') => {
    setShow((prev) => ({ ...prev, [field]: !prev[field] }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setMessage(null);
    if (!validate()) return;
    setLoading(true);
    try {
      // Mock API call
      await new Promise((resolve) => setTimeout(resolve, 1200));
      // Simulate success
      setMessage({ type: 'success', text: 'Password changed successfully!' });
      setForm({ login: '', currentPassword: '', newPassword: '', confirmPassword: '' });
      setSubmitted(false);
    } catch (err) {
      setMessage({ type: 'error', text: 'Failed to change password. Please try again.' });
    }
    setLoading(false);
  };

  return (
    <div style={{ maxWidth: 600, margin: '0 auto', marginTop: theme.spacing(10) }}>
      <SectionCard>
        <div style={{ fontWeight: 600, fontSize: 22, marginBottom: theme.spacing(4), color: theme.colors.primary }}>
          Change your Password
        </div>
        <div style={{ color: theme.colors.textSecondary, marginBottom: theme.spacing(6), fontSize: 15 }}>
          <b>Please Note:</b> For security purpose, your new password must be a minimum of eight characters long with a combination of uppercase and lowercase letters, numbers and special characters.
        </div>
        <form onSubmit={handleSubmit}>
          <FormField label="Login:">
            <input
              type="text"
              name="login"
              value={form.login}
              onChange={handleChange}
              style={{ width: '100%', padding: theme.spacing(2), borderRadius: theme.borderRadius, border: `1px solid ${theme.colors.border}` }}
              disabled={loading}
            />
            {submitted && errors.login && <div style={{ color: theme.colors.danger, fontSize: 13 }}>{errors.login}</div>}
          </FormField>
          <FormField label="Enter your Current Password:">
            <div style={{ position: 'relative' }}>
              <input
                type={show.current ? 'text' : 'password'}
                name="currentPassword"
                value={form.currentPassword}
                onChange={handleChange}
                style={{ width: '100%', padding: theme.spacing(2), borderRadius: theme.borderRadius, border: `1px solid ${theme.colors.border}` }}
                disabled={loading}
              />
              <span
                onClick={() => handleShowToggle('current')}
                style={{ position: 'absolute', right: 12, top: 10, cursor: 'pointer', color: theme.colors.textSecondary }}
                title={show.current ? 'Hide' : 'Show'}
              >
                {show.current ? '🙈' : '👁️'}
              </span>
            </div>
            {submitted && errors.currentPassword && <div style={{ color: theme.colors.danger, fontSize: 13 }}>{errors.currentPassword}</div>}
          </FormField>
          <FormField label="Choose a New Password:">
            <div style={{ position: 'relative' }}>
              <input
                type={show.new ? 'text' : 'password'}
                name="newPassword"
                value={form.newPassword}
                onChange={handleChange}
                style={{ width: '100%', padding: theme.spacing(2), borderRadius: theme.borderRadius, border: `1px solid ${theme.colors.border}` }}
                disabled={loading}
              />
              <span
                onClick={() => handleShowToggle('new')}
                style={{ position: 'absolute', right: 12, top: 10, cursor: 'pointer', color: theme.colors.textSecondary }}
                title={show.new ? 'Hide' : 'Show'}
              >
                {show.new ? '🙈' : '👁️'}
              </span>
            </div>
            {submitted && errors.newPassword && <div style={{ color: theme.colors.danger, fontSize: 13 }}>{errors.newPassword}</div>}
          </FormField>
          <FormField label="Confirm your New Password:">
            <div style={{ position: 'relative' }}>
              <input
                type={show.confirm ? 'text' : 'password'}
                name="confirmPassword"
                value={form.confirmPassword}
                onChange={handleChange}
                style={{ width: '100%', padding: theme.spacing(2), borderRadius: theme.borderRadius, border: `1px solid ${theme.colors.border}` }}
                disabled={loading}
              />
              <span
                onClick={() => handleShowToggle('confirm')}
                style={{ position: 'absolute', right: 12, top: 10, cursor: 'pointer', color: theme.colors.textSecondary }}
                title={show.confirm ? 'Hide' : 'Show'}
              >
                {show.confirm ? '🙈' : '👁️'}
              </span>
            </div>
            {submitted && errors.confirmPassword && <div style={{ color: theme.colors.danger, fontSize: 13 }}>{errors.confirmPassword}</div>}
          </FormField>
          <div style={{ display: 'flex', gap: theme.spacing(6), marginTop: theme.spacing(6) }}>
            <PrimaryButton type="submit" disabled={loading}>
              {loading ? 'Saving...' : 'Save'}
            </PrimaryButton>
            <PrimaryButton type="button" style={{ background: theme.colors.warning }} disabled={loading}>
              Cancel
            </PrimaryButton>
          </div>
        </form>
        {message && (
          <div style={{
            marginTop: theme.spacing(6),
            color: message.type === 'success' ? theme.colors.success : theme.colors.danger,
            fontWeight: 600,
            fontSize: 15,
          }}>
            {message.text}
          </div>
        )}
      </SectionCard>
    </div>
  );
};

export default ChangePassword; 