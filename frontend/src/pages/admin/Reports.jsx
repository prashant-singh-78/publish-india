import React from 'react';
import { Download, FileText, TrendingUp, Users, Package } from 'lucide-react';

const ReportCard = ({ title, description, icon: Icon, color }) => (
  <div className="card" style={{ display: 'flex', alignItems: 'flex-start', gap: '1.5rem' }}>
    <div style={{ padding: '1rem', backgroundColor: `${color}15`, borderRadius: 'var(--radius-md)' }}>
      <Icon size={24} color={color} />
    </div>
    <div style={{ flex: 1 }}>
      <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1rem' }}>{title}</h3>
      <p style={{ margin: '0 0 1rem 0', fontSize: '0.875rem', color: 'var(--muted)' }}>{description}</p>
      <div style={{ display: 'flex', gap: '0.5rem' }}>
        <button className="btn btn-outline" style={{ padding: '0.25rem 0.75rem', fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
          <Download size={12} /> CSV
        </button>
        <button className="btn btn-outline" style={{ padding: '0.25rem 0.75rem', fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
          <FileText size={12} /> PDF
        </button>
      </div>
    </div>
  </div>
);

const Reports = () => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <div>
        <h1 style={{ margin: '0 0 0.5rem 0' }}>Data & Reports</h1>
        <p style={{ margin: 0, color: 'var(--muted)' }}>Generate and export comprehensive platform data.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem' }}>
        <ReportCard 
          title="Sales & Revenue Report" 
          description="Detailed breakdown of all platform orders, gross revenue, and applied taxes over a specific period."
          icon={TrendingUp}
          color="#10b981"
        />
        
        <ReportCard 
          title="Publisher Earnings Report" 
          description="Ledger of publisher wallet balances, total payouts, pending withdrawals, and commission deductions."
          icon={Users}
          color="#3b82f6"
        />

        <ReportCard 
          title="Projects & Downloads" 
          description="Metrics on most downloaded projects, views, wishlist additions, and category performance."
          icon={Package}
          color="#8b5cf6"
        />

        <ReportCard 
          title="Growth & Client Report" 
          description="New user acquisitions, active buyers, geographic distribution, and conversion rates."
          icon={TrendingUp}
          color="#f59e0b"
        />
      </div>

      <div className="card" style={{
        background: 'linear-gradient(to right, rgba(255,255,255,0.03), rgba(255,255,255,0.01))',
        border: '1px solid rgba(255,255,255,0.05)',
        boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
        backdropFilter: 'blur(10px)',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Subtle decorative glow */}
        <div style={{ position: 'absolute', top: '-50px', right: '-50px', width: '150px', height: '150px', background: 'rgba(59, 130, 246, 0.1)', filter: 'blur(50px)', borderRadius: '50%' }}></div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem', position: 'relative', zIndex: 1 }}>
          <div style={{ padding: '0.5rem', background: 'rgba(59, 130, 246, 0.1)', borderRadius: '8px', color: '#3b82f6', border: '1px solid rgba(59, 130, 246, 0.2)' }}>
            <Download size={20} />
          </div>
          <div>
            <h3 style={{ margin: 0, fontSize: '1.25rem', fontWeight: 600, letterSpacing: '-0.02em' }}>Custom Export</h3>
          </div>
        </div>
        <p style={{ color: 'var(--muted)', fontSize: '0.9rem', marginBottom: '2rem', marginLeft: '3.25rem', position: 'relative', zIndex: 1 }}>
          Select a date range and specific metrics to generate a custom CSV export.
        </p>
        
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
          gap: '1.25rem',
          alignItems: 'end',
          background: 'rgba(0,0,0,0.2)',
          padding: '1.5rem',
          borderRadius: '12px',
          border: '1px solid rgba(255,255,255,0.03)',
          position: 'relative',
          zIndex: 1
        }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Start Date</label>
            <input type="date" className="input" style={{ width: '100%', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', color: 'white', padding: '0.75rem 1rem', borderRadius: '8px', transition: 'all 0.2s' }} onFocus={(e) => e.target.style.borderColor = '#3b82f6'} onBlur={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.08)'} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>End Date</label>
            <input type="date" className="input" style={{ width: '100%', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', color: 'white', padding: '0.75rem 1rem', borderRadius: '8px', transition: 'all 0.2s' }} onFocus={(e) => e.target.style.borderColor = '#3b82f6'} onBlur={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.08)'} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Data Type</label>
            <select className="input" style={{ width: '100%', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', color: 'white', padding: '0.75rem 1rem', borderRadius: '8px', cursor: 'pointer', appearance: 'none', transition: 'all 0.2s' }} onFocus={(e) => e.target.style.borderColor = '#3b82f6'} onBlur={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.08)'}>
              <option style={{ background: '#1e1e1e' }}>All Transactions</option>
              <option style={{ background: '#1e1e1e' }}>Only Successful Orders</option>
              <option style={{ background: '#1e1e1e' }}>Only Withdrawals</option>
            </select>
          </div>
          <div style={{ marginTop: 'auto' }}>
            <button className="btn btn-primary" style={{ 
              width: '100%', 
              padding: '0.75rem 1.5rem', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center', 
              gap: '0.5rem',
              background: 'linear-gradient(135deg, #3b82f6, #2563eb)',
              border: '1px solid rgba(59, 130, 246, 0.5)',
              boxShadow: '0 4px 14px 0 rgba(59, 130, 246, 0.39)',
              color: 'white',
              fontWeight: 600,
              fontSize: '0.9rem',
              borderRadius: '8px',
              transition: 'all 0.2s ease',
              cursor: 'pointer'
            }}
            onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-1px)'}
            onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
            >
              <Download size={18} /> Generate Excel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;
