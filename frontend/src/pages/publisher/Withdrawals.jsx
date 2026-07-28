import React, { useState } from 'react';
import { Landmark, ArrowUpRight, CheckCircle, Clock, XCircle, AlertCircle } from 'lucide-react';

const Withdrawals = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [payoutMethod, setPayoutMethod] = useState('bank');
  
  const withdrawals = [
    { id: 'W-902', amount: '$4,500', method: 'Bank Account (••4492)', status: 'pending', date: '2024-03-20 14:00' },
    { id: 'W-881', amount: '$2,100', method: 'UPI (john@upi)', status: 'completed', date: '2024-02-15 09:30' },
    { id: 'W-810', amount: '$5,000', method: 'Bank Account (••4492)', status: 'rejected', date: '2024-01-10 11:20' },
  ];

  const availableBalance = 3240.00;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <h1 style={{ margin: '0 0 0.5rem 0' }}>Withdrawals</h1>
          <p style={{ margin: 0, color: 'var(--muted)' }}>Request payouts and view your withdrawal history.</p>
        </div>
        <button onClick={() => setIsModalOpen(true)} className="btn btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <ArrowUpRight size={16} /> Request Payout
        </button>
      </div>

      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--border)' }}>
          <h3 style={{ margin: 0, fontSize: '1rem' }}>Payout History</h3>
        </div>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ backgroundColor: 'var(--surface)', borderBottom: '1px solid var(--border)' }}>
              <th style={thStyle}>ID</th>
              <th style={thStyle}>Amount</th>
              <th style={thStyle}>Method</th>
              <th style={thStyle}>Date</th>
              <th style={thStyle}>Status</th>
            </tr>
          </thead>
          <tbody>
            {withdrawals.map(w => (
              <tr key={w.id} style={{ borderBottom: '1px solid var(--border)' }}>
                <td style={{ ...tdStyle, fontWeight: 600 }}>{w.id}</td>
                <td style={{ ...tdStyle, fontWeight: 600 }}>{w.amount}</td>
                <td style={tdStyle}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Landmark size={14} color="var(--muted)" /> {w.method}
                  </div>
                </td>
                <td style={{ ...tdStyle, color: 'var(--muted)' }}>{w.date}</td>
                <td style={tdStyle}>
                  <span className={`badge ${w.status === 'completed' ? 'badge-primary' : w.status === 'rejected' ? 'badge-outline' : ''}`} style={{ 
                    borderColor: w.status === 'rejected' ? 'var(--danger)' : '',
                    color: w.status === 'rejected' ? 'var(--danger)' : ''
                  }}>
                    {w.status === 'pending' && <Clock size={12} style={{ marginRight: '4px' }} />}
                    {w.status === 'completed' && <CheckCircle size={12} style={{ marginRight: '4px' }} />}
                    {w.status === 'rejected' && <XCircle size={12} style={{ marginRight: '4px' }} />}
                    {w.status.charAt(0).toUpperCase() + w.status.slice(1)}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {isModalOpen && (
        <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 50 }}>
          <div className="card" style={{ width: '100%', maxWidth: '500px', margin: '1rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h2 style={{ margin: 0, fontSize: '1.25rem' }}>Request Payout</h2>
              <button className="icon-btn" onClick={() => setIsModalOpen(false)}><XCircle size={20} /></button>
            </div>
            
            <div style={{ backgroundColor: 'var(--surface)', padding: '1rem', borderRadius: 'var(--radius-md)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ color: 'var(--muted)', fontSize: '0.875rem' }}>Available Balance</span>
              <span style={{ fontSize: '1.25rem', fontWeight: 700, color: '#10b981' }}>${availableBalance.toFixed(2)}</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <label className="label">Amount to Withdraw (USD)</label>
                <input type="number" className="input" placeholder="0.00" max={availableBalance} />
                <span style={{ fontSize: '0.75rem', color: 'var(--muted)', marginTop: '0.25rem', display: 'block' }}>Minimum withdrawal is $50.00</span>
              </div>

              <div>
                <label className="label">Payout Method</label>
                <div style={{ display: 'flex', gap: '1rem' }}>
                  <button onClick={() => setPayoutMethod('bank')} className={`btn ${payoutMethod === 'bank' ? 'btn-primary' : 'btn-outline'}`} style={{ flex: 1 }}>Bank Account</button>
                  <button onClick={() => setPayoutMethod('upi')} className={`btn ${payoutMethod === 'upi' ? 'btn-primary' : 'btn-outline'}`} style={{ flex: 1 }}>UPI</button>
                </div>
              </div>

              {payoutMethod === 'bank' ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', padding: '1rem', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)' }}>
                  <div>
                    <label className="label">Account Holder Name</label>
                    <input type="text" className="input" placeholder="John Doe" />
                  </div>
                  <div>
                    <label className="label">Account Number</label>
                    <input type="text" className="input" placeholder="XXXXXXXXX" />
                  </div>
                  <div>
                    <label className="label">IFSC / Swift Code</label>
                    <input type="text" className="input" placeholder="HDFC0000123" />
                  </div>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', padding: '1rem', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)' }}>
                  <div>
                    <label className="label">UPI ID</label>
                    <input type="text" className="input" placeholder="username@upi" />
                  </div>
                </div>
              )}
            </div>

            <div style={{ display: 'flex', gap: '0.5rem', padding: '1rem', backgroundColor: 'rgba(239, 68, 68, 0.1)', borderRadius: 'var(--radius-sm)', color: 'var(--danger)', fontSize: '0.75rem' }}>
              <AlertCircle size={16} />
              <span>Ensure your details are correct. Incorrect details may result in delayed payouts or failed transfers.</span>
            </div>

            <button className="btn btn-primary" style={{ width: '100%', padding: '0.75rem' }}>Submit Request</button>
          </div>
        </div>
      )}
    </div>
  );
};

const thStyle = { padding: '1rem 1.5rem', fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--muted)', fontWeight: '600' };
const tdStyle = { padding: '1rem 1.5rem', verticalAlign: 'middle', fontSize: '0.875rem' };

export default Withdrawals;
