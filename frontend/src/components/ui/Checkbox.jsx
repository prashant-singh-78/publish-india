import React, { forwardRef } from 'react';

const Checkbox = forwardRef(({ label, className = '', ...props }, ref) => (
  <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', fontSize: '0.875rem' }} className={className}>
    <input 
      type="checkbox" 
      ref={ref}
      style={{
        width: '1rem',
        height: '1rem',
        accentColor: 'var(--foreground)',
        cursor: 'pointer'
      }}
      {...props} 
    />
    {label && <span>{label}</span>}
  </label>
));

Checkbox.displayName = 'Checkbox';
export default Checkbox;
