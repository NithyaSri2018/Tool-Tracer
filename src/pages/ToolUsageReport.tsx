import React, { useEffect, useState } from 'react';
import { theme } from '../styles/theme';

type ToolUsage = {
  id: string;
  tool: string;
  usedBy: string;
  date: string;
  duration: string;
};

const ToolUsageReport: React.FC = () => {
  const [records, setRecords] = useState<ToolUsage[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch real data here
    setLoading(false);
  }, []);

  if (loading) return <div style={{ padding: theme.spacing(8) }}>Loading...</div>;
  if (records.length === 0) return <div style={{ padding: theme.spacing(8) }}>No tool usage records found.</div>;

  return (
    <div style={{ padding: theme.spacing(8) }}>
      <h2 style={{ color: theme.colors.primary, marginBottom: theme.spacing(6) }}>Tool Usage Report</h2>
      <table style={{ width: '100%', borderCollapse: 'collapse', background: theme.colors.surface, borderRadius: theme.borderRadius, boxShadow: theme.boxShadow }}>
        <thead>
          <tr style={{ background: theme.colors.primaryLight }}>
            <th style={{ padding: theme.spacing(3), textAlign: 'left' }}>Tool</th>
            <th style={{ padding: theme.spacing(3), textAlign: 'left' }}>Used By</th>
            <th style={{ padding: theme.spacing(3), textAlign: 'left' }}>Date</th>
            <th style={{ padding: theme.spacing(3), textAlign: 'left' }}>Duration</th>
          </tr>
        </thead>
        <tbody>
          {records.map(rec => (
            <tr key={rec.id}>
              <td style={{ padding: theme.spacing(3) }}>{rec.tool}</td>
              <td style={{ padding: theme.spacing(3) }}>{rec.usedBy}</td>
              <td style={{ padding: theme.spacing(3) }}>{rec.date}</td>
              <td style={{ padding: theme.spacing(3) }}>{rec.duration}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ToolUsageReport; 