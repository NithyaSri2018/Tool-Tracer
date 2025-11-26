import React, { useState, useRef } from 'react';
import SectionCard from '../components/common/SectionCard';
import FormField from '../components/common/FormField';
import DataTable from '../components/common/DataTable';
import PrimaryButton from '../components/common/PrimaryButton';
import { theme } from '../styles/theme';
import toolNames from '../data/toolNames.json';
import toolTypes from '../data/toolTypes.json';
import Papa from 'papaparse';
import type { ParseResult, ParseError } from 'papaparse';

const toolColumns = [
  { label: 'Sl.no', key: 'slno' },
  { label: 'Tool Name', key: 'toolName' },
  { label: 'Tool Type', key: 'toolType' },
  { label: 'Quantity', key: 'quantity' },
  { label: 'QRcode', key: 'qrcode' },
];

const emptyToolRow = {
  toolName: '',
  toolType: '',
  qrCodeId: '',
  location: '',
  calibrationRequired: '',
  quantity: '',
};

// Tool code prefix mapping (customizable)
export const TOOL_CODE_MAP: Record<string, { name: string; description?: string }> = {
  SD: { name: 'Screwdriver', description: 'Screwdriver' },
  WR: { name: 'Wrench', description: 'Wrench' },
  PL: { name: 'Pliers', description: 'Pliers' },
  RT: { name: 'Ratchet', description: 'Ratchet' },
  SS: { name: 'Socket Set', description: 'Socket Set' },
  AK: { name: 'Allen Key Set', description: 'Allen Key Set' },
  ML: { name: 'Mallet', description: 'Mallet' },
  TW: { name: 'Torque Wrench', description: 'Torque Wrench' },
  TS: { name: 'Torque Screwdriver', description: 'Torque Screwdriver' },
  NR: { name: 'Nut Runner', description: 'Nut Runner' },
  RG: { name: 'Rivet Gun', description: 'Rivet Gun' },
  BB: { name: 'Bucking Bar', description: 'Bucking Bar' },
  VC: { name: 'Vernier Caliper', description: 'Vernier Caliper' },
  MC: { name: 'Micrometer', description: 'Micrometer' },
  FG: { name: 'Feeler Gauge', description: 'Feeler Gauge' },
  DI: { name: 'Dial Indicator', description: 'Dial Indicator' },
  TA: { name: 'Torque Angle Gauge', description: 'Torque Angle Gauge' },
  GN: { name: 'Go/No-Go Gauge', description: 'Go/No-Go Gauge' },
  BS: { name: 'Borescope', description: 'Borescope' },
  WS: { name: 'Wire Stripper', description: 'Wire Stripper' },
  CT: { name: 'Crimping Tool', description: 'Crimping Tool' },
  SW: { name: 'Safety Wire Pliers', description: 'Safety Wire Pliers' },
  AS: { name: 'Aviation Snips', description: 'Aviation Snips' },
  CC: { name: 'Cable Cutter', description: 'Cable Cutter' },
  ST: { name: 'Safety Wire Twister', description: 'Safety Wire Twister' },
  DB: { name: 'Deburring Tool', description: 'Deburring Tool' },
  RR: { name: 'Rivet Removal Tool', description: 'Rivet Removal Tool' },
  FR: { name: 'Fastener Removal Tool', description: 'Fastener Removal Tool' },
  CP: { name: 'Cotter Pin Puller', description: 'Cotter Pin Puller' },
  // Extended tool codes
  HB: { name: 'Hammer', description: 'Hammer' },
  CH: { name: 'Chisel', description: 'Chisel' },
  FL: { name: 'Flashlight', description: 'Flashlight' },
  TB: { name: 'Toolbox', description: 'Toolbox' },
  MB: { name: 'Measuring Tape', description: 'Measuring Tape' },
  CL: { name: 'Clamp', description: 'Clamp' },
  DR: { name: 'Drill', description: 'Drill' },
  SA: { name: 'Saw', description: 'Saw' },
  GR: { name: 'Grease Gun', description: 'Grease Gun' },
  SH: { name: 'Shear', description: 'Shear' },
  PN: { name: 'Punch', description: 'Punch' },
  FI: { name: 'File', description: 'File' },
  EX: { name: 'Extractor', description: 'Extractor' },
  BL: { name: 'Blower', description: 'Blower' },
  MT: { name: 'Multimeter', description: 'Multimeter' },
  LT: { name: 'Line Tester', description: 'Line Tester' },
  STB: { name: 'Soldering Iron', description: 'Soldering Iron' },
  HT: { name: 'Heat Gun', description: 'Heat Gun' },
  AN: { name: 'Antenna', description: 'Antenna' },
  CB: { name: 'Circuit Breaker Finder', description: 'Circuit Breaker Finder' },
  RGW: { name: 'Ring Wrench', description: 'Ring Wrench' },
  AD: { name: 'Adjustable Spanner', description: 'Adjustable Spanner' },
  // Add more mappings as needed
};

function parseToolCode(code: string) {
  // Example: SD/10/01
  const parts = code.split('/');
  const prefix = parts[0];
  const type = parts[1] ? parts[1] + (parts[2] ? `/${parts[2]}` : '') : '';
  return {
    toolName: TOOL_CODE_MAP[prefix]?.name || '',
    toolType: type || '',
  };
}

const AddToolsToInventory: React.FC = () => {
  const [toolRows, setToolRows] = useState([{ ...emptyToolRow }]);
  const [editIndex, setEditIndex] = useState<number | null>(null);
  const [errors, setErrors] = useState<{ [key: number]: string }>({});
  const formRef = useRef<HTMLFormElement>(null);
  const [bulkUploadData, setBulkUploadData] = useState<any[]>([]);
  const [bulkUploadErrors, setBulkUploadErrors] = useState<string[]>([]);
  const [showBulkUpload, setShowBulkUpload] = useState(false);
  // Add a new state for QR/Barcode input in the form
  const [qrInput, setQrInput] = useState('');

  const validateRow = (row: typeof emptyToolRow) => {
    if (!row.toolName || !row.toolType || !row.qrCodeId || !row.location || !row.calibrationRequired) {
      return 'All fields are required.';
    }
    return '';
  };

  const handleRowChange = (idx: number, field: string, value: string) => {
    let updatedRows = toolRows.map((row, i) =>
      i === idx ? { ...row, [field]: value } : row
    );
    // If QR code is changed, auto-populate toolName and toolType
    if (field === 'qrCodeId') {
      const parsed = parseToolCode(value);
      updatedRows = updatedRows.map((row, i) =>
        i === idx ? { ...row, ...parsed, qrCodeId: value } : row
      );
    }
    setToolRows(updatedRows);
    // Validation
    const error = validateRow(updatedRows[idx]);
    setErrors(prev => ({ ...prev, [idx]: error }));
    // If QR code is entered and this is the last row and all fields are valid, add a new row
    if (
      field === 'qrCodeId' &&
      value &&
      idx === toolRows.length - 1 &&
      !validateRow(updatedRows[idx])
    ) {
      setToolRows([...updatedRows, { ...emptyToolRow }]);
    }
  };

  const handleAddRow = () => {
    setToolRows([...toolRows, { ...emptyToolRow }]);
  };

  const handleEdit = (idx: number) => {
    setEditIndex(idx);
    // Scroll to form
    formRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleDelete = (idx: number) => {
    setToolRows(toolRows.filter((_, i) => i !== idx));
    setErrors(prev => {
      const newErrors = { ...prev };
      delete newErrors[idx];
      return newErrors;
    });
    if (editIndex === idx) setEditIndex(null);
  };

  const handleSaveEdit = () => {
    setEditIndex(null);
  };

  const handleBulkUploadFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    Papa.parse(file as any, {
      header: true,
      skipEmptyLines: true,
      complete: (results: ParseResult<any>) => {
        const data = results.data as any[];
        const errors: string[] = [];

        // Handle PapaParse parsing errors
        if (results.errors && results.errors.length > 0) {
          results.errors.forEach((err, idx) => {
            errors.push(`Parse error in row ${err.row ?? idx + 2}: ${err.message}`);
          });
        }

        const validRows = data.filter((row, idx) => {
          // Auto-populate toolName and toolType from qrCodeId
          if (row.qrCodeId) {
            const parsed = parseToolCode(row.qrCodeId);
            row.toolName = parsed.toolName;
            row.toolType = parsed.toolType;
          }
          const required = row.toolName && row.toolType && row.qrCodeId && row.location && row.calibrationRequired;
          if (!required) errors.push(`Row ${idx + 2} is missing required fields.`);
          return required;
        });
        setBulkUploadData(validRows);
        setBulkUploadErrors(errors);
      }
    });
  };

  const handleConfirmBulkUpload = () => {
    setToolRows([...toolRows, ...bulkUploadData.map(row => ({
      toolName: row.toolName,
      toolType: row.toolType,
      qrCodeId: row.qrCodeId,
      location: row.location,
      calibrationRequired: row.calibrationRequired,
      quantity: row.quantity || 1
    }))]);
    setBulkUploadData([]);
    setShowBulkUpload(false);
    setBulkUploadErrors([]);
  };

  return (
    <div style={{ maxWidth: 900, margin: '0 auto', marginTop: theme.spacing(10) }}>
      <SectionCard title="Add Tools to Inventory">
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: theme.spacing(2) }}>
          <button
            type="button"
            onClick={() => setShowBulkUpload(true)}
            style={{
              padding: `${theme.spacing(2)} ${theme.spacing(4)}`,
              borderRadius: theme.borderRadius,
              border: `1px solid ${theme.colors.primary}`,
              background: theme.colors.primary,
              color: '#fff',
              fontWeight: 600,
              fontSize: 16,
              cursor: 'pointer',
            }}
          >
            Bulk Upload
          </button>
        </div>
        {showBulkUpload && (
          <div style={{ marginBottom: theme.spacing(4), border: '1px solid #ccc', borderRadius: 8, padding: 16, background: '#fafafa' }}>
            <div style={{ marginBottom: 8 }}>
              <input type="file" accept=".csv" onChange={handleBulkUploadFile} />
            </div>
            {bulkUploadErrors.length > 0 && (
              <div style={{ color: 'red', marginBottom: 8 }}>
                {bulkUploadErrors.map((err, i) => <div key={i}>{err}</div>)}
              </div>
            )}
            {bulkUploadData.length > 0 && (
              <>
                <div style={{ marginBottom: 8, fontWeight: 500 }}>Preview:</div>
                <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: 8 }}>
                  <thead>
                    <tr>
                      <th>Tool Name</th>
                      <th>Tool Type</th>
                      <th>QR Code ID</th>
                      <th>Location</th>
                      <th>Calibration Required</th>
                      <th>Quantity</th>
                    </tr>
                  </thead>
                  <tbody>
                    {bulkUploadData.map((row, i) => (
                      <tr key={i}>
                        <td>{row.toolName}</td>
                        <td>{row.toolType}</td>
                        <td>{row.qrCodeId}</td>
                        <td>{row.location}</td>
                        <td>{row.calibrationRequired}</td>
                        <td>{row.quantity || 1}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <button
                  type="button"
                  onClick={handleConfirmBulkUpload}
                  style={{
                    padding: `${theme.spacing(2)} ${theme.spacing(4)}`,
                    borderRadius: theme.borderRadius,
                    border: `1px solid ${theme.colors.primary}`,
                    background: theme.colors.primary,
                    color: '#fff',
                    fontWeight: 600,
                    fontSize: 16,
                    cursor: 'pointer',
                  }}
                >
                  Confirm Upload
                </button>
                <button
                  type="button"
                  onClick={() => { setShowBulkUpload(false); setBulkUploadData([]); setBulkUploadErrors([]); }}
                  style={{
                    marginLeft: 8,
                    padding: `${theme.spacing(2)} ${theme.spacing(4)}`,
                    borderRadius: theme.borderRadius,
                    border: `1px solid #aaa`,
                    background: '#fff',
                    color: '#333',
                    fontWeight: 600,
                    fontSize: 16,
                    cursor: 'pointer',
                  }}
                >
                  Cancel
                </button>
              </>
            )}
          </div>
        )}
        <form ref={formRef}>
          {toolRows.map((row, idx) => (
            <div key={idx} style={{
              display: 'flex',
              gap: theme.spacing(6),
              marginBottom: theme.spacing(4),
              background: idx % 2 === 0 ? '#f9f9f9' : '#fff',
              padding: theme.spacing(2),
              borderRadius: theme.borderRadius,
              border: editIndex === idx ? `2px solid ${theme.colors.primary}` : undefined
            }}>
              <FormField label="Tool Name" required>
                <select
                  value={row.toolName}
                  onChange={e => handleRowChange(idx, 'toolName', e.target.value)}
                  style={{ padding: theme.spacing(2), borderRadius: theme.borderRadius, border: `1px solid ${theme.colors.border}` }}
                  disabled={editIndex !== null && editIndex !== idx}
                >
                  <option value="">Select</option>
                  {Array.from(new Set(toolNames)).map(name => (
                    <option key={name} value={name}>{name}</option>
                  ))}
                </select>
              </FormField>
              <FormField label="Tool Type" required>
                <select
                  value={row.toolType}
                  onChange={e => handleRowChange(idx, 'toolType', e.target.value)}
                  style={{ padding: theme.spacing(2), borderRadius: theme.borderRadius, border: `1px solid ${theme.colors.border}` }}
                  disabled={editIndex !== null && editIndex !== idx}
                >
                  <option value="">Select</option>
                  {Array.from(new Set(toolTypes)).map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </FormField>
              <FormField label="QR/Barcode" required>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <input
                    type="text"
                    value={row.qrCodeId}
                    onChange={e => handleRowChange(idx, 'qrCodeId', e.target.value)}
                    style={{ padding: theme.spacing(2), borderRadius: theme.borderRadius, border: `1px solid ${theme.colors.border}` }}
                    disabled={editIndex !== null && editIndex !== idx}
                    placeholder="Scan or enter code (e.g., SD/10/01)"
                  />
                  <button
                    type="button"
                    style={{
                      padding: '6px 12px',
                      borderRadius: 4,
                      border: `1px solid ${theme.colors.primary}`,
                      background: theme.colors.primary,
                      color: '#fff',
                      fontWeight: 600,
                      cursor: 'pointer',
                    }}
                    onClick={() => {
                      if (editIndex !== null && editIndex !== idx) return;
                      const code = window.prompt('Scan or enter QR/Barcode:');
                      if (code) handleRowChange(idx, 'qrCodeId', code);
                    }}
                  >
                    Scan
                  </button>
                </div>
                <div style={{ fontSize: 12, color: '#888', marginTop: 4 }}>
                  <span>Prefix mapping: </span>
                  {Object.entries(TOOL_CODE_MAP).map(([prefix, { name }]) => (
                    <span key={prefix} style={{ marginRight: 8 }}>{prefix} = {name}</span>
                  ))}
                </div>
              </FormField>
              <FormField label="Location" required>
                <select
                  value={row.location}
                  onChange={e => handleRowChange(idx, 'location', e.target.value)}
                  style={{ padding: theme.spacing(2), borderRadius: theme.borderRadius, border: `1px solid ${theme.colors.border}` }}
                  disabled={editIndex !== null && editIndex !== idx}
                >
                  <option value="">Select</option>
                  <option value="Rack">Rack</option>
                  <option value="Shelf">Shelf</option>
                  <option value="Box set">Box set</option>
                </select>
              </FormField>
              <FormField label="Calibration Required" required>
                <div style={{ display: 'flex', alignItems: 'center', gap: theme.spacing(2) }}>
                  <label>
                    <input
                      type="radio"
                      name={`calibrationRequired-${idx}`}
                      value="Yes"
                      checked={row.calibrationRequired === 'Yes'}
                      onChange={() => handleRowChange(idx, 'calibrationRequired', 'Yes')}
                      disabled={editIndex !== null && editIndex !== idx}
                    />
                    Yes
                  </label>
                  <label>
                    <input
                      type="radio"
                      name={`calibrationRequired-${idx}`}
                      value="No"
                      checked={row.calibrationRequired === 'No'}
                      onChange={() => handleRowChange(idx, 'calibrationRequired', 'No')}
                      disabled={editIndex !== null && editIndex !== idx}
                    />
                    No
                  </label>
                </div>
              </FormField>
              {errors[idx] && (
                <div style={{ color: 'red', fontSize: 12, marginTop: 8 }}>{errors[idx]}</div>
              )}
              {editIndex === idx ? (
                <button type="button" onClick={handleSaveEdit} style={{ marginLeft: 8 }}>Save</button>
              ) : (
                <>
                  <button type="button" onClick={() => handleEdit(idx)} style={{ marginLeft: 8 }}>Edit</button>
                  <button type="button" onClick={() => handleDelete(idx)} style={{ marginLeft: 8, color: 'red' }}>Delete</button>
                </>
              )}
            </div>
          ))}
          <div style={{ marginBottom: theme.spacing(4) }}>
            <button
              type="button"
              onClick={handleAddRow}
              style={{
                padding: `${theme.spacing(2)} ${theme.spacing(4)}`,
                borderRadius: theme.borderRadius,
                border: `1px solid ${theme.colors.primary}`,
                background: theme.colors.primary,
                color: '#fff',
                fontWeight: 600,
                fontSize: 16,
                cursor: 'pointer',
                marginRight: theme.spacing(2)
              }}
            >
              + Add Tool
            </button>
          </div>
          <div style={{ marginBottom: theme.spacing(6) }}>
            <div style={{ fontWeight: 500, color: theme.colors.textSecondary, marginBottom: theme.spacing(2) }}>
              Add tool/box Serial number in below
            </div>
            <DataTable
              columns={toolColumns}
              data={toolRows
                .filter(row => row.qrCodeId && !validateRow(row)) // Only show valid rows
                .map((row, idx) => ({
                  slno: idx + 1,
                  toolName: row.toolName,
                  toolType: row.toolType,
                  quantity: row.quantity || 1,
                  qrcode: row.qrCodeId,
                  edit: <button type="button" onClick={() => handleEdit(idx)}>Edit</button>,
                  delete: <button type="button" onClick={() => handleDelete(idx)} style={{ color: 'red' }}>Delete</button>
                }))}
            />
          </div>
          <PrimaryButton type="submit">Save</PrimaryButton>
        </form>
      </SectionCard>
    </div>
  );
};

export default AddToolsToInventory; 