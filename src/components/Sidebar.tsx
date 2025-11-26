import React, { useState } from 'react';
import { theme } from '../styles/theme';
import { Link, useLocation } from 'react-router-dom';

const navItems = [
  {
    label: 'Home',
    path: '/dashboard',
    icon: '🏠',
    subpages: [],
  },
  {
    label: 'Tool Issue',
    icon: '🛠️',
    subpages: [
      { label: 'Issue Tools in Shift', path: '/tool-issue/in-shift' },
      { label: 'Receive Tools in Shift', path: '/tool-issue/receive-in-shift' },
      { label: 'Issue Tools on Loan', path: '/tool-issue/on-loan' },
      { label: 'Receive Tools on Loan', path: '/tool-issue/receive-on-loan' },
    ],
  },
  {
    label: 'Tool Return',
    icon: '🔄',
    subpages: [
      { label: 'Receive Tools in Shift', path: '/tool-issue/receive-in-shift' },
      { label: 'Receive Tools on Loan', path: '/tool-issue/receive-on-loan' },
    ],
  },
  {
    label: 'TMS',
    icon: '📦',
    subpages: [
      { label: 'Add Tools to Inventory', path: '/tms/add-inventory' },
      { label: 'Create Box Set', path: '/tms/create-box-set' },
      { label: 'View Box Set', path: '/tms/view-box-set' },
      { label: 'View Tools Inventory', path: '/tms/view-inventory' },
    ],
  },
  {
    label: 'User',
    icon: '👤',
    subpages: [
      { label: 'User Management', path: '/user/management' },
      { label: 'User Profile', path: '/user/profile' },
      { label: 'Tool History', path: '/user/tool-history' },
    ],
  },
  {
    label: 'Reports',
    icon: '📊',
    subpages: [
      { label: 'Shift Closure Report', path: '/reports/shift-closure' },
      { label: 'Tool Usage Report', path: '/reports/tool-usage' },
      { label: 'Maintenance Report', path: '/reports/maintenance' },
      { label: 'Aircraft-wise Tool View', path: '/reports/aircraft-wise' },
    ],
  },
];

const Sidebar: React.FC = () => {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const location = useLocation();
  const activePath = location.pathname;

  const handleMenuClick = (label: string, hasSubpages: boolean) => {
    if (hasSubpages) {
      setOpenMenu(openMenu === label ? null : label);
    }
  };

  return (
    <aside
      style={{
        width: '220px',
        background: theme.colors.sidebar,
        color: theme.colors.primaryDark,
        height: '100%',
        padding: theme.spacing(4) + ' 0',
        boxSizing: 'border-box',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        borderRight: `1px solid ${theme.colors.border}`,
        boxShadow: theme.boxShadow,
      }}
    >
      {/* Logo placeholder */}
      <div style={{
        width: 64,
        height: 64,
        borderRadius: '50%',
        overflow: 'hidden',
        background: '#fff',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: theme.spacing(8),
        cursor: 'pointer',
        boxShadow: '0 2px 8px rgba(0,0,0,0.10)',
      }}
        onClick={() => window.open('/logo.png', '_blank')}
        title="Open logo"
      >
        <img src="/logo.png" alt="Tool Tracer Logo" style={{ width: 60, height: 60, objectFit: 'contain', borderRadius: '50%', background: '#fff' }} />
      </div>
      <nav style={{ width: '100%' }}>
        <ul style={{ listStyle: 'none', padding: 0, margin: 0, width: '100%' }}>
          {navItems.map((item) => {
            const isActive = item.subpages.some(sub => sub.path === activePath) || item.path === activePath;
            const isOpen = openMenu === item.label;
            return (
              <li key={item.label} style={{ marginBottom: theme.spacing(6), width: '100%' }}>
                <div
                  onClick={() => handleMenuClick(item.label, item.subpages.length > 0)}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    textDecoration: 'none',
                    color: isActive ? theme.colors.primary : theme.colors.textSecondary,
                    fontWeight: isActive ? 700 : 500,
                    background: isActive ? theme.colors.primaryLight : 'transparent',
                    borderRadius: theme.borderRadius,
                    padding: `${theme.spacing(3)} 0`,
                    boxShadow: isActive ? theme.boxShadow : 'none',
                    transition: 'background 0.2s, color 0.2s',
                    cursor: item.subpages.length > 0 ? 'pointer' : 'default',
                  }}
                >
                  <span style={{ fontSize: 32, marginBottom: theme.spacing(2) }}>{item.icon}</span>
                  {item.path ? (
                    <Link to={item.path} style={{ color: 'inherit', textDecoration: 'none', fontSize: 18 }}>{item.label}</Link>
                  ) : (
                    <span style={{ fontSize: 18 }}>{item.label}</span>
                  )}
                </div>
                {/* Subpages */}
                {item.subpages.length > 0 && isOpen && (
                  <ul style={{
                    listStyle: 'none',
                    padding: 0,
                    margin: 0,
                    marginTop: theme.spacing(2),
                    background: theme.colors.surface,
                    borderRadius: theme.borderRadius,
                    boxShadow: theme.boxShadow,
                  }}>
                    {item.subpages.map((sub) => (
                      <li key={sub.path} style={{ width: '100%' }}>
                        <Link
                          to={sub.path}
                          style={{
                            display: 'block',
                            color: activePath === sub.path ? theme.colors.primary : theme.colors.textSecondary,
                            background: activePath === sub.path ? theme.colors.primaryLight : 'transparent',
                            fontWeight: activePath === sub.path ? 700 : 500,
                            padding: `${theme.spacing(3)} ${theme.spacing(6)}`,
                            borderRadius: theme.borderRadius,
                            textDecoration: 'none',
                            fontSize: 16,
                            transition: 'background 0.2s, color 0.2s',
                          }}
                        >
                          {sub.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar; 