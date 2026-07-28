import React, { forwardRef } from 'react';
import { motion } from 'framer-motion';

const Card = forwardRef(({ className = '', children, hoverable = false, premium = false, ...props }, ref) => {
  const baseClass = `card ${premium ? 'card-premium' : ''} ${className}`;
  
  return (
    <motion.div
      ref={ref}
      className={baseClass}
      whileHover={hoverable ? { y: -2, boxShadow: 'var(--shadow-lg)', borderColor: 'var(--border-hover)' } : {}}
      {...props}
    >
      {children}
    </motion.div>
  );
});
Card.displayName = 'Card';

export const CardHeader = ({ className = '', children, ...props }) => (
  <div className={className} style={{ marginBottom: '1.5rem', ...props.style }} {...props}>
    {children}
  </div>
);

export const CardTitle = ({ className = '', children, ...props }) => (
  <h3 className={className} style={{ margin: 0, fontSize: '1.25rem', fontWeight: 600, ...props.style }} {...props}>
    {children}
  </h3>
);

export const CardDescription = ({ className = '', children, ...props }) => (
  <p className={className} style={{ margin: '0.25rem 0 0 0', fontSize: '0.875rem', color: 'var(--muted)', ...props.style }} {...props}>
    {children}
  </p>
);

export const CardContent = ({ className = '', children, ...props }) => (
  <div className={className} style={{ flex: 1, ...props.style }} {...props}>
    {children}
  </div>
);

export const CardFooter = ({ className = '', children, ...props }) => (
  <div className={className} style={{ marginTop: '1.5rem', display: 'flex', alignItems: 'center', ...props.style }} {...props}>
    {children}
  </div>
);

export default Card;
