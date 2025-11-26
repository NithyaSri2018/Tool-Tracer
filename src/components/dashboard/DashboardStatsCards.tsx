import React from 'react';
import { theme } from '../../styles/theme';

interface Stat {
  label: string;
  value: string;
  icon: string;
  color: string;
  description: string;
}

const DashboardStatsCards: React.FC<{ stats?: Stat[] }> = ({ stats }) => (
  <div
    style={{
      display: 'flex',
      gap: theme.spacing(8),
      flexWrap: 'wrap',
      marginBottom: theme.spacing(8),
    }}
  >
    {stats && stats.length > 0 ? (
      stats.map((stat) => (
        <div
          key={stat.label}
          style={{
            background: theme.colors.surface,
            borderRadius: theme.borderRadius,
            boxShadow: theme.boxShadow,
            padding: theme.spacing(8),
            minWidth: 220,
            flex: '1 1 220px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            borderLeft: `6px solid ${stat.color}`,
          }}
        >
          <span style={{ fontSize: 36, marginBottom: theme.spacing(2) }}>{stat.icon}</span>
          <div style={{ fontSize: 32, fontWeight: 700, color: stat.color, marginBottom: theme.spacing(2) }}>{stat.value}</div>
          <div style={{ color: theme.colors.textSecondary, fontWeight: 500, fontSize: 15, textAlign: 'center' }}>{stat.label}</div>
        </div>
      ))
    ) : (
      <div style={{ color: theme.colors.textSecondary, fontWeight: 500 }}>No data available</div>
    )}
  </div>
);

export default DashboardStatsCards; 