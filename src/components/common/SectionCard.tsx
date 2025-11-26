import React from 'react';
import { theme } from '../../styles/theme';

type SectionCardProps = {
  title?: string;
  children: React.ReactNode;
  style?: React.CSSProperties;
};

const SectionCard: React.FC<SectionCardProps> = ({ title, children, style }) => (
  <div style={{
    background: theme.colors.surface,
    borderRadius: theme.borderRadius,
    boxShadow: theme.boxShadow,
    padding: theme.spacing(6),
    marginBottom: theme.spacing(6),
    ...style,
  }}>
    {title && <div style={{ fontWeight: 600, fontSize: 16, marginBottom: theme.spacing(4), color: theme.colors.primary }}>{title}</div>}
    {children}
  </div>
);

export default SectionCard; 