import React from 'react';
import { Inbox } from 'lucide-react';
import Button from './Button';

const EmptyState = ({ 
  icon = <Inbox size={48} />, 
  title = "No data found", 
  description = "There is nothing to display here at the moment.", 
  actionLabel, 
  onAction 
}) => {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '4rem 2rem',
      textAlign: 'center',
      backgroundColor: 'var(--surface)',
      border: '1px dashed var(--border)',
      borderRadius: 'var(--radius-md)'
    }}>
      <div style={{ color: 'var(--muted)', marginBottom: '1.5rem' }}>
        {icon}
      </div>
      <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>{title}</h3>
      <p style={{ color: 'var(--muted)', fontSize: '0.875rem', maxWidth: '400px', marginBottom: actionLabel ? '1.5rem' : 0 }}>
        {description}
      </p>
      {actionLabel && onAction && (
        <Button onClick={onAction}>{actionLabel}</Button>
      )}
    </div>
  );
};

export default EmptyState;
