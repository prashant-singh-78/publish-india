import React, { forwardRef } from 'react';
import { motion } from 'framer-motion';

const Button = forwardRef(({ 
  className = '', 
  variant = 'primary', 
  size = 'md', 
  isLoading = false,
  leftIcon,
  rightIcon,
  children,
  disabled,
  ...props 
}, ref) => {
  
  const baseClass = 'btn';
  const variantClass = `btn-${variant}`;
  
  const sizeStyles = {
    sm: { padding: '0.5rem 1rem', fontSize: '0.875rem' },
    md: { padding: '0.75rem 1.5rem', fontSize: '1rem' },
    lg: { padding: '1rem 2rem', fontSize: '1.125rem' }
  };

  return (
    <motion.button
      ref={ref}
      whileTap={{ scale: 0.97 }}
      className={`${baseClass} ${variantClass} ${className}`}
      style={{ ...sizeStyles[size], opacity: disabled || isLoading ? 0.6 : 1, cursor: disabled || isLoading ? 'not-allowed' : 'pointer' }}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading && (
        <svg style={{ animation: 'spin 1s linear infinite', marginRight: '0.5rem' }} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="12" y1="2" x2="12" y2="6"></line>
          <line x1="12" y1="18" x2="12" y2="22"></line>
          <line x1="4.93" y1="4.93" x2="7.76" y2="7.76"></line>
          <line x1="16.24" y1="16.24" x2="19.07" y2="19.07"></line>
          <line x1="2" y1="12" x2="6" y2="12"></line>
          <line x1="18" y1="12" x2="22" y2="12"></line>
          <line x1="4.93" y1="19.07" x2="7.76" y2="16.24"></line>
          <line x1="16.24" y1="7.76" x2="19.07" y2="4.93"></line>
        </svg>
      )}
      {!isLoading && leftIcon && <span style={{ marginRight: '0.5rem', display: 'flex' }}>{leftIcon}</span>}
      {children}
      {!isLoading && rightIcon && <span style={{ marginLeft: '0.5rem', display: 'flex' }}>{rightIcon}</span>}
    </motion.button>
  );
});

Button.displayName = 'Button';
export default Button;
