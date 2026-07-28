import React from 'react';
import { ArrowUpRight, ArrowDownRight, RefreshCcw } from 'lucide-react';

const Wallet = () => {
  const walletData = {
    available: "$3,240.00",
    pending: "$840.00",
    totalEarned: "$12,450.00"
  };

  const transactions = [
    { id: 'TRX-998', type: 'credit', amount: '+$49.00', desc: 'Sale: React Admin Template', date: '2024-03-15 14:30' },
    { id: 'TRX-997', type: 'debit', amount: '-$1,200.00', desc: 'Withdrawal to Bank Account', date: '2024-03-14 09:00' },
    { id: 'TRX-996', type: 'credit', amount: '+$99.00', desc: 'Sale: SaaS Boilerplate', date: '2024-03-12 11:15' },
    { id: 'TRX-995', type: 'refund', amount: '-$29.00', desc: 'Refund: E-commerce API', date: '2024-03-10 16:45' },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <div>
        <h1>Wallet & Ledger</h1>
        <p>Manage your earnings, view pending clearances, and track transaction history.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1rem' }}>
        <div className="card" style={{ backgroundColor: 'var(--foreground)', color: 'var(--background)' }}>
          <h3 style={{ color: 'var(--background)', opacity: 0.8, fontSize: '0.875rem', fontWeight: 500, margin: 0 }}>Available for Withdrawal</h3>
          <div style={{ fontSize: '2.5rem', fontWeight: 700, margin: '1rem 0' }}>{walletData.available}</div>
          <button 
            onClick={() => window.location.href = '/publisher/withdrawals'}
            style={{ backgroundColor: 'var(--background)', color: 'var(--foreground)', border: 'none', padding: '0.5rem 1rem', borderRadius: 'var(--radius-sm)', fontWeight: 600, cursor: 'pointer' }}>
            Request Payout
          </button>
        </div>

        <div className="card">
          <h3 style={{ color: 'var(--muted)', fontSize: '0.875rem', fontWeight: 500, margin: 0 }}>Pending Earnings (Escrow)</h3>
          <div style={{ fontSize: '2rem', fontWeight: 700, margin: '1rem 0 0' }}>{walletData.pending}</div>
          <p style={{ fontSize: '0.75rem', margin: '0.5rem 0 0' }}>Clears automatically 14 days after sale.</p>
        </div>
        
        <div className="card">
          <h3 style={{ color: 'var(--muted)', fontSize: '0.875rem', fontWeight: 500, margin: 0 }}>Total Lifetime Earnings</h3>
          <div style={{ fontSize: '2rem', fontWeight: 700, margin: '1rem 0 0' }}>{walletData.totalEarned}</div>
        </div>
      </div>

      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--border)' }}>
          <h3 style={{ margin: 0, fontSize: '1rem' }}>Transaction Ledger</h3>
        </div>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ backgroundColor: 'var(--surface)', borderBottom: '1px solid var(--border)' }}>
              <th style={thStyle}>Transaction</th>
              <th style={thStyle}>Amount</th>
              <th style={thStyle}>Date</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map(trx => (
              <tr key={trx.id} style={{ borderBottom: '1px solid var(--border)' }}>
                <td style={tdStyle}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ 
                      padding: '0.5rem', borderRadius: '50%', 
                      backgroundColor: trx.type === 'credit' ? 'rgba(0,200,83,0.1)' : trx.type === 'debit' ? 'rgba(0,0,0,0.05)' : 'rgba(255,61,113,0.1)',
                      color: trx.type === 'credit' ? '#00c853' : trx.type === 'debit' ? 'var(--foreground)' : '#ff3d71'
                    }}>
                      {trx.type === 'credit' ? <ArrowDownRight size={16} /> : trx.type === 'debit' ? <ArrowUpRight size={16} /> : <RefreshCcw size={16} />}
                    </div>
                    <div>
                      <div style={{ fontWeight: '500', fontSize: '0.875rem' }}>{trx.desc}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>{trx.id}</div>
                    </div>
                  </div>
                </td>
                <td style={{ ...tdStyle, fontWeight: '600', color: trx.type === 'credit' ? '#00c853' : 'inherit' }}>
                  {trx.amount}
                </td>
                <td style={{ ...tdStyle, color: 'var(--muted)' }}>{trx.date}</td>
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

export default Wallet;
