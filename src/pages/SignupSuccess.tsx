import React from 'react';
import { useLocation, useHistory } from 'react-router-dom';
import QRCode from 'react-qr-code';
import { theme } from '../styles/theme';
import PrimaryButton from '../components/common/PrimaryButton';

const SignupSuccess: React.FC = () => {
  const location = useLocation<{ name: string; email: string }>();
  const history = useHistory();
  const { name, email } = location.state || {};

  if (!email) {
    // If accessed directly, redirect to signup
    history.replace('/signup');
    return null;
  }

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: theme.colors.background,
    }}>
      <div style={{
        background: theme.colors.background,
        borderRadius: '16px',
        boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
        padding: theme.spacing(10),
        minWidth: 340,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      }}>
        <h2 style={{ color: theme.colors.primary, marginBottom: theme.spacing(4) }}>Signup Successful!</h2>
        <p style={{ marginBottom: theme.spacing(4) }}>Welcome, <b>{name}</b>!</p>
        <p style={{ marginBottom: theme.spacing(4) }}>Scan this QR code to log in:</p>
        <div style={{ background: '#fff', padding: 16, borderRadius: 8, marginBottom: theme.spacing(6) }}>
          <QRCode value={email} size={128} title="Login QR Code" />
        </div>
        <PrimaryButton onClick={() => history.push('/login')} style={{ width: '100%' }}>
          Go to Login
        </PrimaryButton>
      </div>
    </div>
  );
};

export default SignupSuccess; 