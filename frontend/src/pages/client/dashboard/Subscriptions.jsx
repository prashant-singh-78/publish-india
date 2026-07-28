import React from 'react';
import { Users, Bell } from 'lucide-react';

const Subscriptions = () => {
  const publishers = [
    { id: 1, name: 'JohnDoe', avatar: 'JD', updates: 3, lastRelease: 'React Admin Template PRO' },
    { id: 2, name: 'TechCorp', avatar: 'TC', updates: 1, lastRelease: 'Django E-commerce API' },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <div>
        <h1>Following Publishers</h1>
        <p>Manage the publishers you follow and receive updates on their new releases.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
        {publishers.map(pub => (
          <div key={pub.id} className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1.5rem' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: 'var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>
              {pub.avatar}
            </div>
            <div style={{ flex: 1 }}>
              <h3 style={{ fontSize: '1rem', margin: '0 0 0.25rem 0' }}>{pub.name}</h3>
              <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--muted)' }}>Latest: {pub.lastRelease}</p>
            </div>
            <button className="btn btn-outline" style={{ padding: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Bell size={16} fill="var(--foreground)" />
            </button>
          </div>
        ))}
        
        {publishers.length === 0 && (
          <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '4rem 0', color: 'var(--muted)' }}>
            <Users size={48} style={{ margin: '0 auto 1rem', opacity: 0.2 }} />
            <h3>You are not following any publishers</h3>
            <p>Follow publishers to get notified about their new projects and updates.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Subscriptions;
