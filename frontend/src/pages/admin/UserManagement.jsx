import React, { useState } from 'react';
import { Search, Filter, MoreVertical, Ban, CheckCircle, Trash2, Key } from 'lucide-react';

const UserManagement = () => {
  const [users, setUsers] = useState([
    { id: 1, username: 'johndoe', email: 'john@example.com', role: 'Publisher', status: 'Active', joined: '2024-01-15' },
    { id: 2, username: 'alex_buyer', email: 'alex@example.com', role: 'Client', status: 'Active', joined: '2024-02-20' },
    { id: 3, username: 'badactor', email: 'spam@example.com', role: 'Client', status: 'Suspended', joined: '2024-03-01' },
  ]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <div>
        <h1 style={{ margin: '0 0 0.5rem 0' }}>User Management</h1>
        <p style={{ margin: 0, color: 'var(--muted)' }}>View, moderate, and manage all users across the platform.</p>
      </div>

      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <div style={{ padding: '1.5rem', display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border)' }}>
          <div style={{ display: 'flex', gap: '1rem', flex: 1, maxWidth: '500px' }}>
            <div className="search-container" style={{ flex: 1 }}>
              <Search size={18} />
              <input type="text" placeholder="Search by username or email..." className="search-input" style={{ width: '100%', backgroundColor: 'var(--background)' }} />
            </div>
            <button className="btn btn-outline" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Filter size={16} /> Filter
            </button>
          </div>
        </div>

        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ backgroundColor: 'var(--surface)', borderBottom: '1px solid var(--border)' }}>
              <th style={thStyle}>User</th>
              <th style={thStyle}>Role</th>
              <th style={thStyle}>Status</th>
              <th style={thStyle}>Joined</th>
              <th style={thStyle}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map(user => (
              <tr key={user.id} style={{ borderBottom: '1px solid var(--border)' }}>
                <td style={tdStyle}>
                  <div style={{ fontWeight: 600 }}>{user.username}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>{user.email}</div>
                </td>
                <td style={tdStyle}>
                  <span className={`badge ${user.role === 'Publisher' ? 'badge-primary' : 'badge-outline'}`}>{user.role}</span>
                </td>
                <td style={tdStyle}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: user.status === 'Active' ? '#10b981' : '#ef4444', fontSize: '0.875rem' }}>
                    {user.status === 'Active' ? <CheckCircle size={14} /> : <Ban size={14} />}
                    {user.status}
                  </span>
                </td>
                <td style={tdStyle}>{user.joined}</td>
                <td style={tdStyle}>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    {user.status === 'Active' ? (
                      <button className="btn-text" style={{ color: 'var(--danger)', display: 'flex', alignItems: 'center', gap: '0.25rem' }}><Ban size={14} /> Suspend</button>
                    ) : (
                      <button className="btn-text" style={{ color: '#10b981', display: 'flex', alignItems: 'center', gap: '0.25rem' }}><CheckCircle size={14} /> Activate</button>
                    )}
                    <button className="icon-btn"><Trash2 size={16} color="var(--danger)" /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const thStyle = { padding: '1rem 1.5rem', fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--muted)', fontWeight: '600' };
const tdStyle = { padding: '1rem 1.5rem', verticalAlign: 'middle', fontSize: '0.875rem' };

export default UserManagement;
