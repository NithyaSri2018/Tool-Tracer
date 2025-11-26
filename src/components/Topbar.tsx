import React from 'react';
import { theme } from '../styles/theme';
import { getCurrentUser, logout } from '../utils/authService';
import { useHistory } from 'react-router-dom';

const Topbar: React.FC = () => {
  const user = getCurrentUser();
  const history = useHistory();

  const handleLogout = () => {
    logout();
    history.push('/login');
  };

  return (
    <header
      style={{
        width: '100%',
        background: theme.colors.surface,
        color: theme.colors.primaryDark,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: `${theme.spacing(4)} ${theme.spacing(4)}`,
        boxShadow: theme.boxShadow,
        borderBottom: `1px solid ${theme.colors.border}`,
        minHeight: 72,
        boxSizing: 'border-box',
        flexWrap: 'wrap',
      }}
    >
      {/* Breadcrumbs and search */}
      <div style={{ display: 'flex', alignItems: 'center', gap: theme.spacing(8) }}>
        <div style={{ fontWeight: 600, color: theme.colors.primary, fontSize: '1.1rem' }}>
          Tool Tracer Overview
        </div>
        <input
          type="text"
          placeholder="Search for reports, equipments"
          style={{
            border: `1px solid ${theme.colors.border}`,
            borderRadius: theme.borderRadius,
            padding: `${theme.spacing(2)} ${theme.spacing(4)}`,
            fontSize: 14,
            outline: 'none',
            background: theme.colors.background,
            color: theme.colors.text,
            minWidth: 240,
          }}
        />
      </div>
      {/* User info */}
      <div style={{ display: 'flex', alignItems: 'center', gap: theme.spacing(4), height: '100%' }}>
        {user && (
          <>
            <span style={{ color: theme.colors.textSecondary, fontWeight: 500 }}>{user.name}</span>
            <div style={{
              width: 40,
              height: 40,
              borderRadius: '50%',
              background: theme.colors.primary,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: theme.colors.textLight,
              fontWeight: 700,
              fontSize: 18,
            }}>
              {user.name ? user.name[0].toUpperCase() : 'U'}
            </div>
            <button
              onClick={handleLogout}
              style={{
                marginLeft: theme.spacing(2),
                background: theme.colors.danger,
                color: theme.colors.textLight,
                border: 'none',
                borderRadius: theme.borderRadius,
                padding: `${theme.spacing(2)} ${theme.spacing(4)}`,
                fontWeight: 600,
                cursor: 'pointer',
                height: '40px',
                display: 'flex',
                alignItems: 'center',
              }}
            >
              Logout
            </button>
          </>
        )}
      </div>
    </header>
  );
};

export default Topbar; 