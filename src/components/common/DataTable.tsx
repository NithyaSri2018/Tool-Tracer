import React from 'react';
import { theme } from '../../styles/theme';

type Column = {
  label: string;
  key: string;
  render?: (value: any, row: any) => React.ReactNode;
};

type RowAction = {
  label: string;
  onClick: (row: any) => void;
  color?: string;
};

type DataTableProps = {
  columns: Column[];
  data: any[];
  rowActions?: RowAction[];
};

const DataTable: React.FC<DataTableProps> = ({ columns, data, rowActions }) => (
  <div style={{ overflowX: 'auto', marginBottom: theme.spacing(6) }}>
    <table style={{ width: '100%', borderCollapse: 'collapse', background: theme.colors.surface, borderRadius: theme.borderRadius, boxShadow: theme.boxShadow }}>
      <thead>
        <tr style={{ background: theme.colors.primaryLight }}>
          {columns.map((col) => (
            <th key={col.key} style={{ textAlign: 'left', padding: theme.spacing(2), color: theme.colors.primaryDark }}>{col.label}</th>
          ))}
          {rowActions && <th style={{ padding: theme.spacing(2) }}>Actions</th>}
        </tr>
      </thead>
      <tbody>
        {data.length === 0 ? (
          <tr>
            <td colSpan={columns.length + (rowActions ? 1 : 0)} style={{ textAlign: 'center', padding: theme.spacing(4), color: theme.colors.textSecondary }}>
              No data to display
            </td>
          </tr>
        ) : (
          data.map((row, idx) => (
            <tr key={idx} style={{ borderBottom: `1px solid ${theme.colors.border}` }}>
              {columns.map((col) => (
                <td key={col.key} style={{ padding: theme.spacing(2) }}>
                  {col.render ? col.render(row[col.key], row) : row[col.key]}
                </td>
              ))}
              {rowActions && (
                <td style={{ padding: theme.spacing(2) }}>
                  {rowActions.map((action, aIdx) => (
                    <button
                      key={aIdx}
                      onClick={() => action.onClick(row)}
                      style={{
                        background: action.color || theme.colors.primary,
                        color: theme.colors.textLight,
                        border: 'none',
                        borderRadius: theme.borderRadius,
                        padding: `${theme.spacing(1)} ${theme.spacing(3)}`,
                        fontWeight: 500,
                        fontSize: 13,
                        marginRight: theme.spacing(2),
                        cursor: 'pointer',
                      }}
                    >
                      {action.label}
                    </button>
                  ))}
                </td>
              )}
            </tr>
          ))
        )}
      </tbody>
    </table>
  </div>
);

export default DataTable; 