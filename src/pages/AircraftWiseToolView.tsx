import React, { useEffect, useState } from 'react';
import { theme } from '../styles/theme';

type AircraftTool = {
  id: string;
  aircraft: string;
  tool: string;
  status: string;
};

const AircraftWiseToolView: React.FC = () => {
  const [records, setRecords] = useState<AircraftTool[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch real data here
    setLoading(false);
  }, []);

  if (loading) return <div style={{ padding: theme.spacing(8) }}>Loading...</div>;
  if (records.length === 0) return <div style={{ padding: theme.spacing(8) }}>No aircraft tool records found.</div>;

  return (
    <div style={{ padding: theme.spacing(8) }}>
      <h2 style={{ color: theme.colors.primary, marginBottom: theme.spacing(6) }}>Aircraft-wise Tool View</h2>
      <table style={{ width: '100%', borderCollapse: 'collapse', background: theme.colors.surface, borderRadius: theme.borderRadius, boxShadow: theme.boxShadow }}>
        <thead>
          <tr style={{ background: theme.colors.primaryLight }}>
            <th style={{ padding: theme.spacing(3), textAlign: 'left' }}>Aircraft</th>
            <th style={{ padding: theme.spacing(3), textAlign: 'left' }}>Tool</th>
            <th style={{ padding: theme.spacing(3), textAlign: 'left' }}>Status</th>
          </tr>
        </thead>
        <tbody>
          {records.map(rec => (
            <tr key={rec.id}>
              <td style={{ padding: theme.spacing(3) }}>{rec.aircraft}</td>
              <td style={{ padding: theme.spacing(3) }}>{rec.tool}</td>
              <td style={{ padding: theme.spacing(3) }}>{rec.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AircraftWiseToolView; 