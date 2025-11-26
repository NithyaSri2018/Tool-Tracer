import React from 'react';
import { theme } from '../../styles/theme';

interface ToolIssueStatus {
  no: number;
  name: string;
  section: string;
  time: string;
  status: string;
}

const statusColors: Record<string, string> = {
  'Pending Issue': theme.colors.warning,
  'On Loan': theme.colors.info,
  'Return Completed': theme.colors.success,
};

const ToolIssueStatusTable: React.FC<{ data?: ToolIssueStatus[] }> = ({ data }) => (
  <div
    style={{
      background: theme.colors.surface,
      borderRadius: theme.borderRadius,
      boxShadow: theme.boxShadow,
      padding: theme.spacing(6),
      marginBottom: theme.spacing(8),
      overflowX: 'auto',
    }}
  >
    <div style={{ fontWeight: 600, fontSize: 18, marginBottom: theme.spacing(4), color: theme.colors.primary }}>Tool Issue Status</div>
    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
      <thead>
        <tr style={{ background: theme.colors.primaryLight }}>
          <th style={{ textAlign: 'left', padding: theme.spacing(2), color: theme.colors.primaryDark }}>No.</th>
          <th style={{ textAlign: 'left', padding: theme.spacing(2), color: theme.colors.primaryDark }}>Name</th>
          <th style={{ textAlign: 'left', padding: theme.spacing(2), color: theme.colors.primaryDark }}>Section/Trade</th>
          <th style={{ textAlign: 'left', padding: theme.spacing(2), color: theme.colors.primaryDark }}>Issue/Return time</th>
          <th style={{ textAlign: 'left', padding: theme.spacing(2), color: theme.colors.primaryDark }}>Status</th>
        </tr>
      </thead>
      <tbody>
        {data && data.length > 0 ? (
          data.map((row) => (
            <tr key={row.no} style={{ borderBottom: `1px solid ${theme.colors.border}` }}>
              <td style={{ padding: theme.spacing(2) }}>{row.no}</td>
              <td style={{ padding: theme.spacing(2) }}>{row.name}</td>
              <td style={{ padding: theme.spacing(2) }}>{row.section}</td>
              <td style={{ padding: theme.spacing(2) }}>{row.time}</td>
              <td style={{ padding: theme.spacing(2) }}>
                <span
                  style={{
                    background: statusColors[row.status] || theme.colors.info,
                    color: theme.colors.textLight,
                    borderRadius: theme.borderRadius,
                    padding: `${theme.spacing(1)} ${theme.spacing(3)}`,
                    fontWeight: 600,
                    fontSize: 13,
                    display: 'inline-block',
                  }}
                >
                  {row.status}
                </span>
              </td>
            </tr>
          ))
        ) : (
          <tr>
            <td colSpan={5} style={{ textAlign: 'center', padding: theme.spacing(4), color: theme.colors.textSecondary, fontWeight: 500 }}>
              No data available
            </td>
          </tr>
        )}
      </tbody>
    </table>
  </div>
);

export default ToolIssueStatusTable; 