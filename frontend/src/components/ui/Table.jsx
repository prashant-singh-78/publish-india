import React from 'react';

export const Table = ({ children, className = '', ...props }) => (
  <div style={{ overflowX: 'auto', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', backgroundColor: 'var(--surface)' }}>
    <table className={className} style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }} {...props}>
      {children}
    </table>
  </div>
);

export const TableHeader = ({ children, className = '', ...props }) => (
  <thead className={className} style={{ borderBottom: '1px solid var(--border)', backgroundColor: 'var(--muted-bg)' }} {...props}>
    {children}
  </thead>
);

export const TableBody = ({ children, className = '', ...props }) => (
  <tbody className={className} {...props}>
    {children}
  </tbody>
);

export const TableRow = ({ children, className = '', hover = true, ...props }) => (
  <tr className={`${className} ${hover ? 'table-row-hover' : ''}`} style={{ borderBottom: '1px solid var(--border)', transition: 'background-color 0.2s' }} {...props}>
    {children}
    <style>{`
      .table-row-hover:hover { background-color: var(--surface-hover); }
      tr:last-child { border-bottom: none; }
    `}</style>
  </tr>
);

export const TableHead = ({ children, className = '', ...props }) => (
  <th className={className} style={{ padding: '1rem', fontWeight: 600, fontSize: '0.875rem', color: 'var(--muted)' }} {...props}>
    {children}
  </th>
);

export const TableCell = ({ children, className = '', ...props }) => (
  <td className={className} style={{ padding: '1rem', fontSize: '0.875rem', color: 'var(--foreground)' }} {...props}>
    {children}
  </td>
);
