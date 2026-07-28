import React from 'react';
import { Bell, CheckCircle, AlertTriangle } from 'lucide-react';
import Card, { CardTitle, CardHeader, CardContent } from '../ui/Card';

const RecentNotifications = () => {
  const notifications = [
    { id: 1, title: 'Project Approved', message: 'Your "React Admin Template" is now live.', icon: CheckCircle, color: '#00c853', time: '10 mins ago' },
    { id: 2, title: 'Withdrawal Processed', message: 'Your payout of $1,250 has been sent.', icon: Bell, color: 'var(--foreground)', time: '2 hours ago' },
    { id: 3, title: 'Changes Requested', message: 'Admin requested changes on "E-commerce API".', icon: AlertTriangle, color: '#ffab00', time: '1 day ago' },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Notifications</CardTitle>
      </CardHeader>
      <CardContent style={{ padding: 0 }}>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {notifications.map((notif, idx) => {
            const Icon = notif.icon;
            return (
              <div 
                key={notif.id} 
                style={{ 
                  display: 'flex', 
                  gap: '1rem', 
                  padding: '1.25rem 1.5rem', 
                  borderBottom: idx !== notifications.length - 1 ? '1px solid var(--border)' : 'none',
                  transition: 'background-color 0.2s',
                  cursor: 'pointer'
                }}
                onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'var(--surface-hover)'}
                onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
              >
                <div style={{ color: notif.color, marginTop: '0.125rem' }}>
                  <Icon size={18} />
                </div>
                <div>
                  <div style={{ fontWeight: '600', fontSize: '0.875rem', color: 'var(--foreground)' }}>{notif.title}</div>
                  <div style={{ fontSize: '0.875rem', color: 'var(--muted)', marginTop: '0.25rem' }}>{notif.message}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--muted)', marginTop: '0.5rem', fontWeight: 500 }}>{notif.time}</div>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
};

export default RecentNotifications;
