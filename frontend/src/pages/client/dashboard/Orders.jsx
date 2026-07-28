import React, { useState, useEffect } from 'react';
import { Download, FileText, CheckCircle, Loader } from 'lucide-react';
import { get } from '../../../utils/apiClient';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const data = await get('/business/client/orders/');
        const results = Array.isArray(data) ? data : (data.results || []);
        setOrders(results);
      } catch (err) {
        console.error("Failed to load orders", err);
        setError("Failed to load your purchase history.");
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  if (loading) {
    return <div style={{ display: 'flex', justifyContent: 'center', padding: '4rem' }}><Loader size={32} className="spin" style={{ color: 'var(--accent)' }} /></div>;
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <div>
        <h1>My Purchases & Downloads</h1>
        <p>Access your purchased source code and view order receipts.</p>
      </div>
      
      {error && <div style={{ color: 'var(--danger)', padding: '1rem', backgroundColor: 'rgba(255, 61, 113, 0.1)', borderRadius: 'var(--radius-md)' }}>{error}</div>}

      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ backgroundColor: 'var(--surface)', borderBottom: '1px solid var(--border)' }}>
              <th style={thStyle}>Order ID</th>
              <th style={thStyle}>Project</th>
              <th style={thStyle}>Date & Amount</th>
              <th style={thStyle}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {orders.length === 0 ? (
              <tr>
                <td colSpan={4} style={{ textAlign: 'center', padding: '3rem', color: 'var(--muted)' }}>
                  You have not purchased any projects yet.
                </td>
              </tr>
            ) : orders.map(order => (
              <tr key={order.id} style={{ borderBottom: '1px solid var(--border)' }}>
                <td style={tdStyle}>
                  <div style={{ fontWeight: 600, fontSize: '0.875rem' }}>{order.id.split('-')[0].toUpperCase()}</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: order.status === 'completed' ? '#00c853' : 'var(--muted)', fontSize: '0.75rem', marginTop: '0.25rem', textTransform: 'capitalize' }}>
                    {order.status === 'completed' && <CheckCircle size={12} />} {order.status}
                  </div>
                </td>
                <td style={tdStyle}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ width: '48px', height: '48px', backgroundColor: 'var(--muted-bg)', borderRadius: 'var(--radius-sm)', backgroundImage: `url(${order.project_thumbnail || 'https://picsum.photos/seed/'+order.id+'/48'})`, backgroundSize: 'cover' }}></div>
                    <div>
                      <div style={{ fontWeight: 500, fontSize: '0.875rem' }}>{order.project_title}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>by {order.publisher_name || 'Unknown'}</div>
                    </div>
                  </div>
                </td>
                <td style={tdStyle}>
                  <div style={{ fontSize: '0.875rem' }}>{new Date(order.created_at).toLocaleDateString()}</div>
                  <div style={{ fontWeight: 600, marginTop: '0.25rem' }}>{order.currency === 'USD' ? '$' : '₹'}{parseFloat(order.amount).toFixed(2)}</div>
                </td>
                <td style={{ ...tdStyle, display: 'flex', gap: '0.5rem' }}>
                  <button className="btn btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.875rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }} disabled={order.status !== 'completed'}>
                    <Download size={16} /> Download ZIP
                  </button>
                  <button className="btn btn-outline" style={{ padding: '0.5rem 1rem', fontSize: '0.875rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }} disabled={order.status !== 'completed'}>
                    <FileText size={16} /> Invoice
                  </button>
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
const tdStyle = { padding: '1rem 1.5rem', verticalAlign: 'middle' };

export default Orders;
