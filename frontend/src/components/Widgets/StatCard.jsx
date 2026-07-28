import React from 'react';
import Card, { CardContent } from '../ui/Card';

const StatCard = ({ title, value, trend, trendValue, icon: Icon }) => {
  const isPositive = trend === 'up';
  
  return (
    <Card hoverable style={{ padding: '1.5rem' }}>
      <CardContent style={{ display: 'flex', flexDirection: 'column', gap: '1rem', padding: 0 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h3 style={{ fontSize: '0.875rem', color: 'var(--muted)', margin: 0, fontWeight: 500 }}>{title}</h3>
          <div style={{ color: 'var(--foreground)', padding: '0.5rem', backgroundColor: 'var(--muted-bg)', borderRadius: 'var(--radius-md)' }}>
            <Icon size={18} />
          </div>
        </div>
        
        <div>
          <div style={{ fontSize: '1.75rem', fontWeight: '800', letterSpacing: '-0.02em', color: 'var(--foreground)' }}>{value}</div>
          {trendValue && (
            <div style={{ fontSize: '0.75rem', color: isPositive ? '#00c853' : 'var(--muted)', marginTop: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.25rem', fontWeight: 500 }}>
              {trendValue}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default StatCard;
