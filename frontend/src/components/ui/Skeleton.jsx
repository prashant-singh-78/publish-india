import React from 'react';

const Skeleton = ({ className = '', style, width, height, circle = false, ...props }) => {
  return (
    <div
      className={className}
      style={{
        width: width || '100%',
        height: height || '1rem',
        borderRadius: circle ? '50%' : 'var(--radius-sm)',
        backgroundColor: 'var(--muted-bg)',
        backgroundImage: 'linear-gradient(90deg, rgba(255,255,255,0) 0, rgba(255,255,255,0.2) 20%, rgba(255,255,255,0) 60%)',
        backgroundSize: '200% 100%',
        animation: 'shimmer 1.5s infinite linear',
        ...style
      }}
      {...props}
    >
      <style>{`
        @keyframes shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
        @media (prefers-color-scheme: dark) {
          @keyframes shimmer {
            0% { background-position: -200% 0; }
            100% { background-position: 200% 0; }
          }
        }
      `}</style>
    </div>
  );
};

export default Skeleton;
