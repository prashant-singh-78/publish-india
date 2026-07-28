import React from 'react';

const Badge = ({ children, variant = 'neutral', className = '', ...props }) => {
  const baseClass = 'badge';
  const variantClass = variant === 'outline' ? 'badge-outline' : `badge-${variant}`;
  
  return (
    <span className={`${baseClass} ${variantClass} ${className}`} {...props}>
      {children}
    </span>
  );
};

export default Badge;
