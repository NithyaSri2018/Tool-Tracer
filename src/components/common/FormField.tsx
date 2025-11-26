import React from 'react';
import { theme } from '../../styles/theme';

type FormFieldProps = {
  label: string;
  required?: boolean;
  children: React.ReactNode;
  style?: React.CSSProperties;
};

const FormField: React.FC<FormFieldProps> = ({ label, required, children, style }) => (
  <div style={{ marginBottom: theme.spacing(4), ...style }}>
    <label style={{ display: 'block', fontWeight: 500, marginBottom: theme.spacing(2), color: theme.colors.text }}>
      {label} {required && <span style={{ color: theme.colors.danger }}>*</span>}
    </label>
    {children}
  </div>
);

export default FormField; 