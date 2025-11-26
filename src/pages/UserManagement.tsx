import React, { useState, useEffect } from 'react';
import SectionCard from '../components/common/SectionCard';
import FormField from '../components/common/FormField';
import DataTable from '../components/common/DataTable';
import PrimaryButton from '../components/common/PrimaryButton';
import { theme } from '../styles/theme';

const TECHNICIANS_KEY = 'tms_technicians';

const technicianColumns = [
  { label: 'Edit', key: 'edit', render: () => <span style={{ color: theme.colors.info, cursor: 'pointer' }}>Edit</span> },
  { label: 'Delete', key: 'delete', render: () => <span style={{ color: theme.colors.danger, cursor: 'pointer' }}>Delete</span> },
  { label: 'Technician Name', key: 'name' },
  { label: 'Email ID', key: 'email' },
  { label: 'Trade Name', key: 'trade' },
  { label: 'Ch Sx', key: 'chSx' },
  { label: 'Unit Name', key: 'unit' },
  { label: 'Section Name', key: 'section' },
  { label: 'Department', key: 'department' },
  { label: 'Mobile Number', key: 'mobile' },
];

function getStoredTechnicians() {
  const data = localStorage.getItem(TECHNICIANS_KEY);
  return data ? JSON.parse(data) : [];
}

function saveTechnicians(techs: any[]) {
  localStorage.setItem(TECHNICIANS_KEY, JSON.stringify(techs));
}

const UserManagement: React.FC = () => {
  const [form, setForm] = useState({
    name: '', email: '', trade: '', unit: '', mobile: '', section: '', department: '', chSx: '', photo: undefined as File | undefined,
  });
  const [technicians, setTechnicians] = useState<any[]>([]);

  useEffect(() => {
    setTechnicians(getStoredTechnicians());
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, files } = e.target as any;
    setForm(prev => ({ ...prev, [name]: files ? files[0] : value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newTech = { ...form };
    const updated = [...technicians, newTech];
    setTechnicians(updated);
    saveTechnicians(updated);
    setForm({ name: '', email: '', trade: '', unit: '', mobile: '', section: '', department: '', chSx: '', photo: undefined });
  };

  return (
    <div style={{ maxWidth: 1200, margin: '0 auto', marginTop: theme.spacing(10) }}>
      <SectionCard title="Add Technician">
        <form onSubmit={handleSubmit}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: theme.spacing(6), marginBottom: theme.spacing(4) }}>
            <FormField label="Technician Name" required style={{ flex: '1 1 220px' }}>
              <input name="name" type="text" value={form.name} onChange={handleChange} style={{ width: '100%', padding: theme.spacing(2), borderRadius: theme.borderRadius, border: `1px solid ${theme.colors.border}` }} />
            </FormField>
            <FormField label="Email ID" required style={{ flex: '1 1 220px' }}>
              <input name="email" type="email" value={form.email} onChange={handleChange} style={{ width: '100%', padding: theme.spacing(2), borderRadius: theme.borderRadius, border: `1px solid ${theme.colors.border}` }} />
            </FormField>
            <FormField label="Trade" required style={{ flex: '1 1 220px' }}>
              <select name="trade" value={form.trade} onChange={handleChange} style={{ width: '100%', padding: theme.spacing(2), borderRadius: theme.borderRadius, border: `1px solid ${theme.colors.border}` }}>
                <option value="">Select</option>
                <option value="AF Fit">AF Fit</option>
              </select>
            </FormField>
            <FormField label="Unit" required style={{ flex: '1 1 220px' }}>
              <select name="unit" value={form.unit} onChange={handleChange} style={{ width: '100%', padding: theme.spacing(2), borderRadius: theme.borderRadius, border: `1px solid ${theme.colors.border}` }}>
                <option value="">Select</option>
                <option value="AFA">AFA</option>
              </select>
            </FormField>
            <FormField label="Mobile Number" required style={{ flex: '1 1 220px' }}>
              <input name="mobile" type="text" value={form.mobile} onChange={handleChange} style={{ width: '100%', padding: theme.spacing(2), borderRadius: theme.borderRadius, border: `1px solid ${theme.colors.border}` }} />
            </FormField>
            <FormField label="Section" required style={{ flex: '1 1 220px' }}>
              <select name="section" value={form.section} onChange={handleChange} style={{ width: '100%', padding: theme.spacing(2), borderRadius: theme.borderRadius, border: `1px solid ${theme.colors.border}` }}>
                <option value="">Select</option>
                <option value="DSS(SD)">DSS(SD)</option>
              </select>
            </FormField>
            <FormField label="Department" required style={{ flex: '1 1 220px' }}>
              <input name="department" type="text" value={form.department} onChange={handleChange} style={{ width: '100%', padding: theme.spacing(2), borderRadius: theme.borderRadius, border: `1px solid ${theme.colors.border}` }} />
            </FormField>
            <FormField label="Ch Sx" style={{ flex: '1 1 220px' }}>
              <input name="chSx" type="text" value={form.chSx} onChange={handleChange} style={{ width: '100%', padding: theme.spacing(2), borderRadius: theme.borderRadius, border: `1px solid ${theme.colors.border}` }} />
            </FormField>
            <FormField label="Employee Photo" style={{ flex: '1 1 220px' }}>
              <input name="photo" type="file" accept="image/*" onChange={handleChange} />
            </FormField>
          </div>
          <PrimaryButton type="submit">Add</PrimaryButton>
        </form>
      </SectionCard>
      <SectionCard>
        <DataTable columns={technicianColumns} data={technicians} />
      </SectionCard>
    </div>
  );
};

export default UserManagement; 