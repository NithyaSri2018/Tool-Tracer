import React, { useState } from 'react';
import { theme } from '../styles/theme';

const CreateBoxSet: React.FC = () => {
  const [boxName, setBoxName] = useState('');
  const [tools, setTools] = useState<string[]>(['']);
  const [submitted, setSubmitted] = useState(false);

  const handleToolChange = (idx: number, value: string) => {
    const updated = [...tools];
    updated[idx] = value;
    setTools(updated);
  };

  const addToolField = () => setTools([...tools, '']);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div style={{ padding: theme.spacing(8) }}>
      <h2 style={{ color: theme.colors.primary, marginBottom: theme.spacing(6) }}>Create Box Set</h2>
      {submitted ? (
        <div style={{ color: theme.colors.success, fontWeight: 500 }}>Box set created successfully!</div>
      ) : (
        <form onSubmit={handleSubmit} style={{ maxWidth: 400 }}>
          <label style={{ display: 'block', marginBottom: theme.spacing(2), fontWeight: 500 }}>Box Set Name</label>
          <input
            type="text"
            value={boxName}
            onChange={e => setBoxName(e.target.value)}
            required
            style={{ width: '100%', padding: theme.spacing(3), border: `1px solid ${theme.colors.border}`, borderRadius: theme.borderRadius, fontSize: 16, marginBottom: theme.spacing(4) }}
          />
          <label style={{ display: 'block', marginBottom: theme.spacing(2), fontWeight: 500 }}>Tools in Box</label>
          {tools.map((tool, idx) => (
            <input
              key={idx}
              type="text"
              value={tool}
              onChange={e => handleToolChange(idx, e.target.value)}
              placeholder={`Tool ${idx + 1}`}
              required
              style={{ width: '100%', padding: theme.spacing(3), border: `1px solid ${theme.colors.border}`, borderRadius: theme.borderRadius, fontSize: 16, marginBottom: theme.spacing(2) }}
            />
          ))}
          <button type="button" onClick={addToolField} style={{ marginBottom: theme.spacing(4), background: theme.colors.info, color: theme.colors.background, border: 'none', borderRadius: 6, padding: `${theme.spacing(2)} ${theme.spacing(4)}`, fontWeight: 600, cursor: 'pointer' }}>Add Another Tool</button>
          <button type="submit" style={{ width: '100%', background: theme.colors.primary, color: theme.colors.background, border: 'none', borderRadius: 6, padding: `${theme.spacing(3)} 0`, fontWeight: 600, cursor: 'pointer' }}>Create Box Set</button>
        </form>
      )}
    </div>
  );
};

export default CreateBoxSet; 