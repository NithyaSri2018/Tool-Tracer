import React, { useEffect, useState } from 'react';
import { getTools, Tool } from '../utils/toolService';
import { theme } from '../styles/theme';

const ViewToolsInventory: React.FC = () => {
  const [tools, setTools] = useState<Tool[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getTools().then(data => {
      setTools(data);
      setLoading(false);
    });
  }, []);

  if (loading) return <div style={{ padding: theme.spacing(8) }}>Loading...</div>;
  if (tools.length === 0) return <div style={{ padding: theme.spacing(8) }}>No tools in inventory.</div>;

  return (
    <div style={{ padding: theme.spacing(8) }}>
      <h2 style={{ color: theme.colors.primary, marginBottom: theme.spacing(6) }}>Tools Inventory</h2>
      <table style={{ width: '100%', borderCollapse: 'collapse', background: theme.colors.surface, borderRadius: theme.borderRadius, boxShadow: theme.boxShadow }}>
        <thead>
          <tr style={{ background: theme.colors.primaryLight }}>
            <th style={{ padding: theme.spacing(3), textAlign: 'left' }}>Tool Name</th>
            <th style={{ padding: theme.spacing(3), textAlign: 'left' }}>Status</th>
            <th style={{ padding: theme.spacing(3), textAlign: 'left' }}>Issued To</th>
          </tr>
        </thead>
        <tbody>
          {tools.map(tool => (
            <tr key={tool.id}>
              <td style={{ padding: theme.spacing(3) }}>{tool.name}</td>
              <td style={{ padding: theme.spacing(3) }}>{tool.status}</td>
              <td style={{ padding: theme.spacing(3) }}>{tool.issuedTo || '-'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ViewToolsInventory; 