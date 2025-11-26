import React from 'react';
import { theme } from '../../styles/theme';

type MainContentProps = {
  children: React.ReactNode;
};

const MainContent: React.FC<MainContentProps> = ({ children }) => (
  <main style={{
    background: theme.colors.background,
    padding: theme.spacing(8),
    overflow: 'visible',
  }}>
    {children}
  </main>
);

export default MainContent; 