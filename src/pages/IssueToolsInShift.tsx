import React, { useState, useEffect } from 'react';
import SectionCard from '../components/common/SectionCard';
import FormField from '../components/common/FormField';
import DataTable from '../components/common/DataTable';
import PrimaryButton from '../components/common/PrimaryButton';
import { theme } from '../styles/theme';
import { getTools, issueTool, Tool } from '../utils/toolService';
import { getCurrentUser } from '../utils/authService';

const toolColumns = [
  { label: 'Delete', key: 'delete', render: (_: any, row: any) => <span style={{ color: theme.colors.danger, cursor: 'pointer' }}>Delete</span> },
  { label: 'SerialNo', key: 'serialNo' },
  { label: 'Tool Name', key: 'toolName' },
  { label: 'Tool Serial No.', key: 'toolSerialNo' },
  { label: 'Quantity', key: 'quantity' },
];

const toolData: any[] = [];

const IssueToolsInShift: React.FC = () => {
  const [purpose, setPurpose] = useState('Aircraft');
  const [aircraftNo, setAircraftNo] = useState('');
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
      const allTools = await getTools();
      setTools(allTools.filter(t => t.status === 'available'));
    } catch (err: any) {
      setError('Failed to load tools');
    } finally {
      setLoading(false);
    }
  };

  const handleIssue = async (toolId: string) => {
    setError(null);
    setMessage(null);
    const user = getCurrentUser();
    if (!user) {
      setError('User not logged in');
      return;
    }
    setLoading(true);
    try {
      await issueTool(toolId, user.email);
      setMessage('Tool issued successfully!');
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
          <FormField label="" style={{ marginBottom: theme.spacing(2) }}>
            <label style={{ fontWeight: 500 }}>
              <input type="radio" name="techIdType" defaultChecked /> QRCode
            </label>
            <label style={{ marginLeft: theme.spacing(4), fontWeight: 500 }}>
              <input type="radio" name="techIdType" /> ServiceNo
            </label>
          </FormField>
          <FormField label="Technician QRCode">
            <input type="text" style={{ width: '100%', padding: theme.spacing(2), borderRadius: theme.borderRadius, border: `1px solid ${theme.colors.border}` }} />
          </FormField>
          <div style={{ display: 'flex', justifyContent: 'center', margin: `${theme.spacing(4)} 0` }}>
            {/* Replace with actual technician image */}
            <img src="https://cdn-icons-png.flaticon.com/512/1995/1995574.png" alt="Technician" style={{ width: 80, height: 80, borderRadius: '50%', border: `2px solid ${theme.colors.primary}` }} />
          </div>
          <div style={{ fontSize: 15, color: theme.colors.text }}>
            {/* Show technician details only if real data is present */}
            {/* Example: {technician && <div>Name: <b>{technician.name}</b></div>} */}
          </div>
        </SectionCard>
      </div>
      {/* Main Form */}
      <div style={{ flex: 1 }}>
        <form onSubmit={e => e.preventDefault()}>
          <div style={{ display: 'flex', gap: theme.spacing(6), marginBottom: theme.spacing(4) }}>
            <FormField label="Purpose" required>
              <label style={{ fontWeight: 500 }}>
                <input type="radio" name="purpose" checked={purpose === 'Aircraft'} onChange={() => setPurpose('Aircraft')} /> Aircraft
              </label>
              <label style={{ marginLeft: theme.spacing(4), fontWeight: 500 }}>
                <input type="radio" name="purpose" checked={purpose === 'General'} onChange={() => setPurpose('General')} /> General
              </label>
            </FormField>
            <FormField label="Aircraft No" required>
              <select value={aircraftNo} onChange={e => setAircraftNo(e.target.value)} style={{ padding: theme.spacing(2), borderRadius: theme.borderRadius, border: `1px solid ${theme.colors.border}` }}>
                <option value="">Select</option>
                <option value="A1">A1</option>
                <option value="A2">A2</option>
              </select>
            </FormField>
            <FormField label="Scan Box Set QR">
              <input type="text" style={{ padding: theme.spacing(2), borderRadius: theme.borderRadius, border: `1px solid ${theme.colors.border}` }} />
            </FormField>
            <FormField label="Scan Tool QR Code">
              <input type="text" style={{ padding: theme.spacing(2), borderRadius: theme.borderRadius, border: `1px solid ${theme.colors.border}` }} />
            </FormField>
            <FormField label="Select Tools">
              <select style={{ padding: theme.spacing(2), borderRadius: theme.borderRadius, border: `1px solid ${theme.colors.border}` }}>
                <option value="">Select</option>
                <option value="Tool1">Tool1</option>
                <option value="Tool2">Tool2</option>
              </select>
            </FormField>
          </div>
          <SectionCard title="Available Tools">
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
                  <tr><td colSpan={2} style={{ textAlign: 'center', padding: theme.spacing(4) }}>No available tools</td></tr>
                )}
                {tools.map(tool => (
                  <tr key={tool.id}>
                    <td style={{ padding: theme.spacing(2) }}>{tool.name}</td>
                    <td style={{ padding: theme.spacing(2) }}>
                      <PrimaryButton onClick={() => handleIssue(tool.id)} disabled={loading}>Issue</PrimaryButton>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </SectionCard>
        </form>
      </div>
    </div>
  );
};

export default IssueToolsInShift; 