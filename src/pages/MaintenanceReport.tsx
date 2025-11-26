import React, { useEffect, useState } from 'react';
import { theme } from '../styles/theme';

type MaintenanceRecord = {
  id: string;
  tool: string;
  date: string;
  status: string;
  remarks: string;
};

const MaintenanceReport: React.FC = () => {
  const [records, setRecords] = useState<MaintenanceRecord[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch real data here
    setLoading(false);
  }, []);

  if (loading) return <div style={{ padding: theme.spacing(8) }}>Loading...</div>;
  if (records.length === 0) return <div style={{ padding: theme.spacing(8) }}>No maintenance records found.</div>;

  return (
    <div style={{ padding: theme.spacing(8) }}>
      <h2 style={{ color: theme.colors.primary, marginBottom: theme.spacing(6) }}>Maintenance Report</h2>
      <table style={{ width: '100%', borderCollapse: 'collapse', background: theme.colors.surface, borderRadius: theme.borderRadius, boxShadow: theme.boxShadow }}>
        <thead>
          <tr style={{ background: theme.colors.primaryLight }}>
            <th style={{ padding: theme.spacing(3), textAlign: 'left' }}>Tool</th>
            <th style={{ padding: theme.spacing(3), textAlign: 'left' }}>Date</th>
            <th style={{ padding: theme.spacing(3), textAlign: 'left' }}>Status</th>
            <th style={{ padding: theme.spacing(3), textAlign: 'left' }}>Remarks</th>
          </tr>
        </thead>
        <tbody>
          {records.map(rec => (
            <tr key={rec.id}>
              <td style={{ padding: theme.spacing(3) }}>{rec.tool}</td>
              <td style={{ padding: theme.spacing(3) }}>{rec.date}</td>
              <td style={{ padding: theme.spacing(3) }}>{rec.status}</td>
              <td style={{ padding: theme.spacing(3) }}>{rec.remarks}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default MaintenanceReport; 