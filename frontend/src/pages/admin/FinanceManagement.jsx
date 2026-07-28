import React, { useState } from 'react';
import { Download, CheckCircle, XCircle, DollarSign, Clock, ArrowRightLeft } from 'lucide-react';

const FinanceManagement = () => {
  const [activeTab, setActiveTab] = useState('withdrawals');

  const withdrawals = [
    { id: 'W-902', publisher: 'JohnDoe', amount: '$4,500', bank: 'HDFC Bank •••• 4492', status: 'pending', date: '2 hours ago' },
    { id: 'W-901', publisher: 'TechCorp', amount: '$12,200', bank: 'ICICI Bank •••• 1102', status: 'completed', date: '1 day ago' },
  ];

  const payments = [
    { id: 'ORD-8932', client: 'alex_buyer', amount: '$49', status: 'successful', date: '1 hour ago' },
    { id: 'ORD-8933', client: 'sarah_m', amount: '$129', status: 'failed', date: '3 hours ago' },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <div>
        <h1 style={{ margin: '0 0 0.5rem 0' }}>Financial Management</h1>
        <p style={{ margin: 0, color: 'var(--muted)' }}>Review publisher payouts and monitor platform-wide payments.</p>
      </div>

      <div style={{ display: 'flex', gap: '1rem', borderBottom: '1px solid var(--border)', paddingBottom: '1rem' }}>
        <button onClick={() => setActiveTab('withdrawals')} className={`btn ${activeTab === 'withdrawals' ? 'btn-primary' : 'btn-text'}`}>Withdrawal Requests</button>
        <button onClick={() => setActiveTab('payments')} className={`btn ${activeTab === 'payments' ? 'btn-primary' : 'btn-text'}`}>Platform Payments</button>
      </div>

      {activeTab === 'withdrawals' && (
        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ backgroundColor: 'var(--surface)', borderBottom: '1px solid var(--border)' }}>
                <th style={thStyle}>ID & Date</th>
                <th style={thStyle}>Publisher</th>
                <th style={thStyle}>Details</th>
                <th style={thStyle}>Status</th>
                <th style={thStyle}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {withdrawals.map(w => (
                <tr key={w.id} style={{ borderBottom: '1px solid var(--border)' }}>
                  <td style={tdStyle}>
                    <div style={{ fontWeight: 600 }}>{w.id}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>{w.date}</div>
                  </td>
                  <td style={tdStyle}>{w.publisher}</td>
                  <td style={tdStyle}>
                    <div style={{ fontWeight: 600, color: '#10b981' }}>{w.amount}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>{w.bank}</div>
                  </td>
                  <td style={tdStyle}>
                    <span className={`badge ${w.status === 'pending' ? 'badge-primary' : 'badge-outline'}`}>{w.status}</span>
                  </td>
                  <td style={tdStyle}>
                    {w.status === 'pending' ? (
                      <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <button className="btn-text" style={{ color: '#10b981', padding: 0 }}><CheckCircle size={16} /> Approve</button>
                        <button className="btn-text" style={{ color: 'var(--danger)', padding: 0 }}><XCircle size={16} /> Reject</button>
                      </div>
                    ) : (
                      <span style={{ color: 'var(--muted)', fontSize: '0.75rem' }}>Processed</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 'payments' && (
        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ backgroundColor: 'var(--surface)', borderBottom: '1px solid var(--border)' }}>
                <th style={thStyle}>Order ID</th>
                <th style={thStyle}>Client</th>
                <th style={thStyle}>Amount</th>
                <th style={thStyle}>Status</th>
                <th style={thStyle}>Date</th>
              </tr>
            </thead>
            <tbody>
              {payments.map(p => (
                <tr key={p.id} style={{ borderBottom: '1px solid var(--border)' }}>
                  <td style={tdStyle}>{p.id}</td>
                  <td style={tdStyle}>{p.client}</td>
                  <td style={tdStyle}><span style={{ fontWeight: 600 }}>{p.amount}</span></td>
                  <td style={tdStyle}>
                    <span style={{ color: p.status === 'successful' ? '#10b981' : '#ef4444', display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.875rem' }}>
                      {p.status === 'successful' ? <CheckCircle size={14} /> : <XCircle size={14} />} {p.status}
                    </span>
                  </td>
                  <td style={tdStyle}>{p.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

const thStyle = { padding: '1rem 1.5rem', fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--muted)', fontWeight: '600' };
const tdStyle = { padding: '1rem 1.5rem', verticalAlign: 'middle', fontSize: '0.875rem' };

export default FinanceManagement;
