import React, { forwardRef } from 'react';

const Input = forwardRef(({ className = '', error, icon, ...props }, ref) => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', width: '100%' }}>
      <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
        {icon && <span style={{ position: 'absolute', left: '1rem', color: 'var(--muted)' }}>{icon}</span>}
        <input
          ref={ref}
          className={`search-input ${className}`}
          style={{
            paddingLeft: icon ? '2.5rem' : '1rem',
            border: error ? '1px solid #ef4444' : '1px solid var(--border)',
            borderRadius: 'var(--radius-md)',
            backgroundColor: 'var(--surface)',
            boxShadow: 'var(--shadow-sm)',
            ...props.style
          }}
          {...props}
        />
      </div>
      {error && <span style={{ color: '#ef4444', fontSize: '0.75rem' }}>{error}</span>}
    </div>
  );
});

Input.displayName = 'Input';
export default Input;
