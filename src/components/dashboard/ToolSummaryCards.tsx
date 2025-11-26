import React from 'react';
import { theme } from '../../styles/theme';

// Example props type for tool summary
export type ToolSummary = {
  id: string;
  name: string;
  imageUrl?: string;
  total: number;
  issued: number;
  available: number;
};

const ToolSummaryCards: React.FC<{ toolSummaries?: ToolSummary[] }> = ({ toolSummaries }) => {
  return (
    <div style={{
      display: 'flex',
      flexWrap: 'wrap',
      gap: theme.spacing(8),
      justifyContent: 'flex-start',
      maxWidth: '100%',
      minWidth: 0,
    }}>
      {toolSummaries && toolSummaries.length > 0 ? (
        toolSummaries.map((tool) => (
          <div
            key={tool.id}
            style={{
              background: theme.colors.surface,
              borderRadius: '12px',
              boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
              padding: theme.spacing(6),
              minWidth: 0,
              maxWidth: '100%',
              width: '220px',
              flex: '1 1 220px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
            }}
          >
            <div style={{
              width: '64px',
              height: '64px',
              background: theme.colors.primaryLight,
              borderRadius: '50%',
              marginBottom: theme.spacing(4),
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: theme.colors.background,
              fontSize: '2rem',
            }}>
              {/* Placeholder icon */}
              <span role="img" aria-label="tool">🔧</span>
            </div>
            <div style={{ fontWeight: 600, fontSize: '1.1rem', marginBottom: theme.spacing(2), textAlign: 'center' }}>{tool.name}</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: theme.spacing(2), width: '100%' }}>
              <div>
                <span style={{ color: theme.colors.primary, fontWeight: 500 }}>Total: </span>
                <span style={{ color: theme.colors.primary }}>{tool.total}</span>
              </div>
              <div>
                <span style={{ color: theme.colors.warning, fontWeight: 500 }}>Issued: </span>
                <span style={{ color: theme.colors.warning }}>{tool.issued}</span>
              </div>
              <div>
                <span style={{ color: theme.colors.success, fontWeight: 500 }}>Available: </span>
                <span style={{ color: theme.colors.success }}>{tool.available}</span>
              </div>
            </div>
          </div>
        ))
      ) : (
        <div style={{ color: theme.colors.textSecondary, fontWeight: 500 }}>No data available</div>
      )}
    </div>
  );
};

export default ToolSummaryCards; 