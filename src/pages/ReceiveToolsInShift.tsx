import React, { useState, useEffect } from 'react';
import SectionCard from '../components/common/SectionCard';
import FormField from '../components/common/FormField';
import PrimaryButton from '../components/common/PrimaryButton';
import { theme } from '../styles/theme';
import { getTools, returnTool, Tool } from '../utils/toolService';
import { getCurrentUser } from '../utils/authService';

const ReceiveToolsInShift: React.FC = () => {
  const [tools, setTools] = useState<Tool[]>([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchTools();
  }, []);

  const fetchTools = async () => {
    setLoading(true);
    setError(null);
    try {
      const user = getCurrentUser();
      if (!user) {
        setError('User not logged in');
        setTools([]);
        return;
      }
      const allTools = await getTools();
      setTools(allTools.filter(t => t.status === 'issued' && t.issuedTo === user.email));
    } catch (err: any) {
      setError('Failed to load tools');
    } finally {
      setLoading(false);
    }
  };

  const handleReturn = async (toolId: string) => {
    setError(null);
    setMessage(null);
    setLoading(true);
    try {
      await returnTool(toolId);
      setMessage('Tool returned successfully!');
      fetchTools();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ display: 'flex', gap: theme.spacing(8), alignItems: 'flex-start', margin: theme.spacing(8) }}>
      {/* Technician Details */}
      <div style={{ flex: '0 0 320px' }}>
        <SectionCard title="Technician Details">
          <FormField label={`Technician QRCode`}>
            <input type="text" style={{ width: '100%', padding: theme.spacing(2), borderRadius: theme.borderRadius, border: `1px solid ${theme.colors.border}` }} />
          </FormField>
          <div style={{ display: 'flex', justifyContent: 'center', margin: `${theme.spacing(4)} 0` }}>
            <img src="" alt="Technician" style={{ width: 80, height: 80, borderRadius: '50%', border: `2px solid ${theme.colors.primary}` }} />
          </div>
          <div style={{ fontSize: 15, color: theme.colors.text }}>
            {/* Show technician details only if real data is present */}
            {/* Example: {technician && <div>Name: <b>{technician.name}</b></div>} */}
          </div>
        </SectionCard>
      </div>
      {/* Main Form */}
      <div style={{ flex: 1 }}>
        <SectionCard title="Issued Tools">
          {loading && <div>Loading tools...</div>}
          {error && <div style={{ color: theme.colors.danger }}>{error}</div>}
          {message && <div style={{ color: theme.colors.success }}>{message}</div>}
          <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: theme.spacing(4) }}>
            <thead>
              <tr style={{ background: theme.colors.primaryLight }}>
                <th style={{ padding: theme.spacing(2) }}>Tool Name</th>
                <th style={{ padding: theme.spacing(2) }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {tools.length === 0 && !loading && (
                <tr><td colSpan={2} style={{ textAlign: 'center', padding: theme.spacing(4) }}>No issued tools</td></tr>
              )}
              {tools.map(tool => (
                <tr key={tool.id}>
                  <td style={{ padding: theme.spacing(2) }}>{tool.name}</td>
                  <td style={{ padding: theme.spacing(2) }}>
                    <PrimaryButton onClick={() => handleReturn(tool.id)} disabled={loading}>Return</PrimaryButton>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </SectionCard>
      </div>
    </div>
  );
};

export default ReceiveToolsInShift; 