import React, { forwardRef } from 'react';
import { ChevronDown } from 'lucide-react';

const Select = forwardRef(({ className = '', error, options = [], ...props }, ref) => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', width: '100%' }}>
      <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
        <select
          ref={ref}
          className={`search-input ${className}`}
          style={{
            appearance: 'none',
            paddingRight: '2.5rem',
            border: error ? '1px solid #ef4444' : '1px solid var(--border)',
            borderRadius: 'var(--radius-md)',
            backgroundColor: 'var(--surface)',
            boxShadow: 'var(--shadow-sm)',
            cursor: 'pointer',
            ...props.style
          }}
          {...props}
        >
          {options.map(opt => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
        <span style={{ position: 'absolute', right: '1rem', pointerEvents: 'none', color: 'var(--muted)' }}>
          <ChevronDown size={16} />
        </span>
      </div>
      {error && <span style={{ color: '#ef4444', fontSize: '0.75rem' }}>{error}</span>}
    </div>
  );
});

Select.displayName = 'Select';
export default Select;
