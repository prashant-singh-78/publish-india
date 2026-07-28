import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertCircle, CheckCircle, Info, XCircle } from 'lucide-react';

const Alert = ({ title, children, variant = 'info', className = '', onClose, ...props }) => {
  
  const variantStyles = {
    info: { bg: 'rgba(0, 112, 243, 0.1)', border: '1px solid rgba(0, 112, 243, 0.3)', color: '#0070f3', icon: <Info size={20} /> },
    success: { bg: 'rgba(0, 200, 83, 0.1)', border: '1px solid rgba(0, 200, 83, 0.3)', color: '#00c853', icon: <CheckCircle size={20} /> },
    warning: { bg: 'rgba(255, 171, 0, 0.1)', border: '1px solid rgba(255, 171, 0, 0.3)', color: '#ffab00', icon: <AlertCircle size={20} /> },
    error: { bg: 'rgba(255, 61, 113, 0.1)', border: '1px solid rgba(255, 61, 113, 0.3)', color: '#ff3d71', icon: <XCircle size={20} /> },
  };

  const style = variantStyles[variant];

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className={`card ${className}`}
        style={{ 
          backgroundColor: style.bg, 
          borderColor: style.border, 
          padding: '1rem',
          display: 'flex',
          gap: '1rem',
          alignItems: 'flex-start',
          boxShadow: 'none'
        }}
        {...props}
      >
        <div style={{ color: style.color }}>{style.icon}</div>
        <div style={{ flex: 1 }}>
          {title && <h4 style={{ margin: '0 0 0.25rem 0', color: 'var(--foreground)' }}>{title}</h4>}
          <div style={{ color: 'var(--muted)', fontSize: '0.875rem' }}>{children}</div>
        </div>
        {onClose && (
          <button onClick={onClose} style={{ color: 'var(--muted)', padding: '0.25rem' }}>
            <XCircle size={16} />
          </button>
        )}
      </motion.div>
    </AnimatePresence>
  );
};

export default Alert;
