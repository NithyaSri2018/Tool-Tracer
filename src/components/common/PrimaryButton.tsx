import React from 'react';
import { theme } from '../../styles/theme';

type PrimaryButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  children: React.ReactNode;
  style?: React.CSSProperties;
};

const PrimaryButton: React.FC<PrimaryButtonProps> = ({ children, style, ...props }) => (
  <button
    style={{
      background: theme.colors.primary,
      color: theme.colors.textLight,
      border: 'none',
      borderRadius: theme.borderRadius,
      padding: `${theme.spacing(3)} ${theme.spacing(8)}`,
      fontWeight: 600,
      fontSize: 15,
      cursor: 'pointer',
      transition: 'background 0.2s',
      boxShadow: theme.boxShadow,
      ...style,
    }}
    {...props}
  >
    {children}
  </button>
);

export default PrimaryButton;
