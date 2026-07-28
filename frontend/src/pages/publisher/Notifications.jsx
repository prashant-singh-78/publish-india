import React, { useState } from 'react';
import { Bell, Check, CheckCircle, Info, AlertTriangle, MessageSquare, Trash2 } from 'lucide-react';
import Card, { CardContent } from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import SEO from '../../components/ui/SEO';

const mockNotifications = [
  {
    id: 1,
    type: 'sale',
    title: 'New Sale: React Admin Template',
    message: 'You just earned $49.00 from a new sale.',
    time: '2 minutes ago',
    read: false,
  },
  {
    id: 2,
    type: 'system',
    title: 'System Update Completed',
    message: 'The marketplace backend was successfully upgraded to v2.0.',
    time: '2 hours ago',
    read: false,
  },
  {
    id: 3,
    type: 'alert',
    title: 'Action Required: Tax Information',
    message: 'Please update your W-8BEN form to ensure uninterrupted payouts.',
    time: '1 day ago',
    read: true,
  },
  {
    id: 4,
    type: 'message',
    title: 'New Review on Django API',
    message: 'A user left a 5-star review on your project.',
    time: '2 days ago',
    read: true,
  }
];

const Notifications = () => {
  const [notifications, setNotifications] = useState(mockNotifications);

  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  const deleteNotification = (id) => {
    setNotifications(notifications.filter(n => n.id !== id));
  };

  const getIcon = (type) => {
    switch(type) {
      case 'sale': return <CheckCircle size={20} color="#00e096" />;
      case 'system': return <Info size={20} color="#0095ff" />;
      case 'alert': return <AlertTriangle size={20} color="#ffaa00" />;
      case 'message': return <MessageSquare size={20} color="#8f00ff" />;
      default: return <Bell size={20} color="var(--muted)" />;
    }
  };

  return (
    <div>
      <SEO title="Notifications - Dashboard" />
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h1 style={{ fontSize: '1.75rem', margin: 0 }}>Notifications</h1>
          <p style={{ color: 'var(--muted)', margin: '0.25rem 0 0 0' }}>Stay updated with your sales and account alerts.</p>
        </div>
        <Button variant="outline" onClick={markAllAsRead}>
          <Check size={16} style={{ marginRight: '0.5rem' }} /> Mark all as read
        </Button>
      </div>

      <Card>
        <CardContent style={{ padding: 0 }}>
          {notifications.length === 0 ? (
            <div style={{ padding: '4rem 2rem', textAlign: 'center', color: 'var(--muted)' }}>
              <Bell size={48} style={{ opacity: 0.2, margin: '0 auto 1rem' }} />
              <p>You have no notifications.</p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              {notifications.map((notif, index) => (
                <div 
                  key={notif.id} 
                  style={{ 
                    display: 'flex', 
                    alignItems: 'flex-start', 
                    gap: '1rem',
                    padding: '1.5rem',
                    borderBottom: index !== notifications.length - 1 ? '1px solid var(--border)' : 'none',
                    backgroundColor: notif.read ? 'transparent' : 'var(--muted-bg)',
                    transition: 'background-color 0.2s ease'
                  }}
                >
                  <div style={{ 
                    padding: '0.75rem', 
                    backgroundColor: 'var(--surface)', 
                    borderRadius: '50%',
                    border: '1px solid var(--border)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    {getIcon(notif.type)}
                  </div>
                  
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
                      <h4 style={{ margin: 0, fontSize: '1rem', fontWeight: notif.read ? 500 : 700, color: 'var(--foreground)' }}>
                        {notif.title}
                      </h4>
                      <span style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>{notif.time}</span>
                    </div>
                    <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--muted)', lineHeight: 1.5 }}>
                      {notif.message}
                    </p>
                  </div>

                  <button 
                    onClick={() => deleteNotification(notif.id)}
                    style={{ 
                      background: 'transparent', border: 'none', color: 'var(--muted)', 
                      cursor: 'pointer', padding: '0.5rem', marginLeft: '1rem',
                      display: 'flex', alignItems: 'center', justifyContent: 'center'
                    }}
                    title="Delete Notification"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default Notifications;
