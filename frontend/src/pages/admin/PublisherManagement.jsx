import React, { useState } from 'react';
import { Search, Filter, CheckCircle, XCircle, Ban, DollarSign, FolderGit2 } from 'lucide-react';

const PublisherManagement = () => {
  const [publishers, setPublishers] = useState([
    { id: 1, username: 'TechCorp', email: 'admin@techcorp.com', kyc: 'Verified', projects: 12, earnings: '$14,200', joined: '2023-11-05' },
    { id: 2, username: 'DevStudios', email: 'hello@devstudios.io', kyc: 'Pending', projects: 0, earnings: '$0', joined: '2024-04-10' },
  ]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <div>
        <h1 style={{ margin: '0 0 0.5rem 0' }}>Publisher Management</h1>
        <p style={{ margin: 0, color: 'var(--muted)' }}>Verify KYC, review uploaded projects, and manage seller wallets.</p>
      </div>

      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ backgroundColor: 'var(--surface)', borderBottom: '1px solid var(--border)' }}>
              <th style={thStyle}>Publisher</th>
              <th style={thStyle}>Verification</th>
              <th style={thStyle}>Metrics</th>
              <th style={thStyle}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {publishers.map(pub => (
              <tr key={pub.id} style={{ borderBottom: '1px solid var(--border)' }}>
                <td style={tdStyle}>
                  <div style={{ fontWeight: 600 }}>{pub.username}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>{pub.email}</div>
                </td>
                <td style={tdStyle}>
                  {pub.kyc === 'Verified' ? (
                     <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: '#10b981' }}><CheckCircle size={14} /> Verified</span>
                  ) : (
                     <div style={{ display: 'flex', gap: '0.5rem' }}>
                       <button className="btn-text" style={{ color: '#10b981', padding: 0 }}>Verify</button>
                       <button className="btn-text" style={{ color: 'var(--danger)', padding: 0 }}>Reject</button>
                     </div>
                  )}
                </td>
                <td style={tdStyle}>
                  <div style={{ display: 'flex', gap: '1rem', fontSize: '0.75rem' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}><FolderGit2 size={14} /> {pub.projects}</span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}><DollarSign size={14} /> {pub.earnings}</span>
                  </div>
                </td>
                <td style={tdStyle}>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button className="btn btn-outline" style={{ padding: '0.25rem 0.5rem', fontSize: '0.75rem' }}>View Wallet</button>
                    <button className="btn btn-outline" style={{ padding: '0.25rem 0.5rem', fontSize: '0.75rem', borderColor: 'var(--danger)', color: 'var(--danger)' }}><Ban size={12} /> Ban</button>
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

export default PublisherManagement;
