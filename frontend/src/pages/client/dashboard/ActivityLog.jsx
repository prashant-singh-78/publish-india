import React from 'react';
import { Shield, Smartphone, Laptop } from 'lucide-react';

const ActivityLog = () => {
  const sessions = [
    { id: 1, device: 'MacBook Pro (Chrome)', ip: '192.168.1.1', location: 'New York, USA', time: 'Active now', current: true, icon: Laptop },
    { id: 2, device: 'iPhone 13 (Safari)', ip: '10.0.0.45', location: 'New York, USA', time: 'Last active 2 hours ago', current: false, icon: Smartphone },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <div>
        <h1>Security & Activity Log</h1>
        <p>Monitor your connected devices and recent account activity.</p>
      </div>

      <div className="card">
        <h3 style={{ fontSize: '1rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Shield size={18} /> Connected Devices
        </h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {sessions.map(session => (
            <div key={session.id} style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', paddingBottom: '1rem', borderBottom: '1px solid var(--border)' }}>
              <div style={{ padding: '0.75rem', backgroundColor: 'var(--surface)', borderRadius: 'var(--radius-sm)' }}>
                <session.icon size={24} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span style={{ fontWeight: 600 }}>{session.device}</span>
                  {session.current && <span className="badge badge-primary">Current Session</span>}
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--muted)', marginTop: '0.25rem' }}>
                  {session.location} • IP: {session.ip}
                </div>
              </div>
              <div style={{ fontSize: '0.75rem', color: 'var(--muted)', textAlign: 'right' }}>
                <div>{session.time}</div>
                {!session.current && <button className="btn-text" style={{ color: 'var(--danger)', padding: 0, marginTop: '0.25rem' }}>Revoke Access</button>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ActivityLog;
