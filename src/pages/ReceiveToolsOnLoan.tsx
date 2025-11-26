import React, { useState, useEffect } from 'react';
import SectionCard from '../components/common/SectionCard';
import FormField from '../components/common/FormField';
import PrimaryButton from '../components/common/PrimaryButton';
import { theme } from '../styles/theme';
import { getTools, returnTool, Tool } from '../utils/toolService';

const TECHNICIANS_KEY = 'tms_technicians';

function getStoredTechnicians() {
  const data = localStorage.getItem(TECHNICIANS_KEY);
  return data ? JSON.parse(data) : [];
}

const ReceiveToolsOnLoan: React.FC = () => {
  const [tools, setTools] = useState<Tool[]>([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [technicians, setTechnicians] = useState<any[]>([]);
  const [selectedTech, setSelectedTech] = useState<any | null>(null);

  useEffect(() => {
    setTechnicians(getStoredTechnicians());
  }, []);

  useEffect(() => {
    fetchTools();
  }, [selectedTech]);

  const fetchTools = async () => {
    setLoading(true);
    setError(null);
    try {
      if (!selectedTech) {
        setTools([]);
        setLoading(false);
        return;
      }
      const allTools = await getTools();
      setTools(allTools.filter(t => t.status === 'issued' && t.issuedTo === (selectedTech.serviceNo || selectedTech.name)));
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
      setMessage('Tool returned from loan successfully!');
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
          <FormField label="Select Technician">
            <select
              value={selectedTech ? selectedTech.serviceNo : ''}
              onChange={e => {
                const tech = technicians.find(t => t.serviceNo === e.target.value);
                setSelectedTech(tech || null);
              }}
              style={{ width: '100%', padding: theme.spacing(2), borderRadius: theme.borderRadius, border: `1px solid ${theme.colors.border}` }}
            >
              <option value="">Select</option>
              {technicians.map(t => (
                <option key={t.serviceNo} value={t.serviceNo}>{t.name} ({t.serviceNo})</option>
              ))}
            </select>
          </FormField>
          {selectedTech && (
            <>
              <div style={{ display: 'flex', justifyContent: 'center', margin: `${theme.spacing(4)} 0` }}>
                <img src={selectedTech.photo ? URL.createObjectURL(selectedTech.photo) : 'https://cdn-icons-png.flaticon.com/512/1995/1995574.png'} alt="Technician" style={{ width: 80, height: 80, borderRadius: '50%', border: `2px solid ${theme.colors.primary}` }} />
              </div>
              <div style={{ fontSize: 15, color: theme.colors.text }}>
                <div>Name: <b>{selectedTech.name}</b></div>
                <div>Unit: <b>{selectedTech.unit}</b></div>
                <div>Service No: <b>{selectedTech.serviceNo}</b></div>
                <div>Trade: <b>{selectedTech.trade}</b></div>
                <div>Section: <b>{selectedTech.section}</b></div>
                <div>Rank: <b>{selectedTech.rank}</b></div>
                <div>Command: <b>{selectedTech.command}</b></div>
                <div>Mobile: <b>{selectedTech.mobile}</b></div>
                <div>Ch Sx: <b>{selectedTech.chSx}</b></div>
              </div>
            </>
          )}
        </SectionCard>
      </div>
      {/* Main Form */}
      <div style={{ flex: 1 }}>
        <SectionCard title="Tools on Loan">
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
                <tr><td colSpan={2} style={{ textAlign: 'center', padding: theme.spacing(4) }}>No tools on loan</td></tr>
              )}
              {tools.map(tool => (
                <tr key={tool.id}>
                  <td style={{ padding: theme.spacing(2) }}>{tool.name}</td>
                  <td style={{ padding: theme.spacing(2) }}>
                    <PrimaryButton onClick={() => handleReturn(tool.id)} disabled={loading}>Return from Loan</PrimaryButton>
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

export default ReceiveToolsOnLoan; 