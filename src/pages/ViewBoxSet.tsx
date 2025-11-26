import React, { useEffect, useState } from 'react';
import { theme } from '../styles/theme';

type BoxSet = {
  id: string;
  name: string;
  tools: string[];
};

const mockBoxSets: BoxSet[] = [
  { id: '1', name: 'Engine Tools', tools: ['Wrench', 'Screwdriver'] },
  { id: '2', name: 'Electrical Tools', tools: ['Multimeter', 'Wire Cutter'] },
];

const ViewBoxSet: React.FC = () => {
  const [boxSets, setBoxSets] = useState<BoxSet[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setBoxSets(mockBoxSets);
      setLoading(false);
    }, 500);
  }, []);

  if (loading) return <div style={{ padding: theme.spacing(8) }}>Loading...</div>;
  if (boxSets.length === 0) return <div style={{ padding: theme.spacing(8) }}>No box sets found.</div>;

  return (
    <div style={{ padding: theme.spacing(8) }}>
      <h2 style={{ color: theme.colors.primary, marginBottom: theme.spacing(6) }}>View Box Sets</h2>
      <table style={{ width: '100%', borderCollapse: 'collapse', background: theme.colors.surface, borderRadius: theme.borderRadius, boxShadow: theme.boxShadow }}>
        <thead>
          <tr style={{ background: theme.colors.primaryLight }}>
            <th style={{ padding: theme.spacing(3), textAlign: 'left' }}>Box Name</th>
            <th style={{ padding: theme.spacing(3), textAlign: 'left' }}>Tools</th>
          </tr>
        </thead>
        <tbody>
          {boxSets.map(box => (
            <tr key={box.id}>
              <td style={{ padding: theme.spacing(3) }}>{box.name}</td>
              <td style={{ padding: theme.spacing(3) }}>{box.tools.join(', ')}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ViewBoxSet; 