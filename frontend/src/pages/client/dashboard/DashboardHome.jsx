import React from 'react';
import { Package, Download, Heart, Clock } from 'lucide-react';
import StatCard from '../../../components/Widgets/StatCard';

const ClientDashboardHome = () => {
  const stats = {
    orders: 12,
    wishlist: 4,
    downloads: 45
  };

  const recentActivity = [
    { id: 1, action: 'Purchased', target: 'React Admin Template PRO', date: '2 days ago' },
    { id: 2, action: 'Downloaded Update for', target: 'Django E-commerce API', date: '1 week ago' },
    { id: 3, action: 'Added to Wishlist:', target: 'SaaS Figma UI Kit', date: '2 weeks ago' },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <div>
        <h1>Welcome back, Alex!</h1>
        <p>Manage your purchases, download source code, and track your favorite publishers.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
        <StatCard title="Total Purchases" value={stats.orders} icon={Package} />
        <StatCard title="Total Downloads" value={stats.downloads} icon={Download} />
        <StatCard title="Wishlisted Items" value={stats.wishlist} icon={Heart} />
      </div>

      <div className="card">
        <h3 style={{ fontSize: '1rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Clock size={18} /> Recent Activity
        </h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {recentActivity.map(activity => (
            <div key={activity.id} style={{ display: 'flex', alignItems: 'center', gap: '1rem', paddingBottom: '1rem', borderBottom: '1px solid var(--border)' }}>
              <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--accent)' }}></div>
              <div>
                <span style={{ fontWeight: 500 }}>{activity.action}</span> <span style={{ color: 'var(--muted)' }}>{activity.target}</span>
              </div>
              <div style={{ marginLeft: 'auto', fontSize: '0.75rem', color: 'var(--muted)' }}>{activity.date}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ClientDashboardHome;
