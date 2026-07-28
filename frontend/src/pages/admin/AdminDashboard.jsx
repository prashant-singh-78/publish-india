import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Users, FileCode2, DollarSign, Activity } from 'lucide-react';

const StatCard = ({ title, value, subtext, icon: Icon, color }) => (
  <div className="card" style={{ display: 'flex', flexDirection: 'column', padding: '1.5rem', borderTop: `4px solid ${color || 'var(--foreground)'}` }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
      <div>
        <h3 style={{ fontSize: '0.875rem', color: 'var(--muted)', margin: '0 0 0.5rem 0', fontWeight: 600, textTransform: 'uppercase' }}>{title}</h3>
        <div style={{ fontSize: '2rem', fontWeight: 700 }}>{value}</div>
      </div>
      <div style={{ padding: '0.75rem', backgroundColor: 'var(--surface)', borderRadius: 'var(--radius-sm)' }}>
        <Icon size={20} color={color || 'var(--foreground)'} />
      </div>
    </div>
    <div style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>{subtext}</div>
  </div>
);

const AdminDashboard = () => {
  const kpis = {
    totalUsers: "1,248",
    publishers: "142",
    projects: "384",
    revenue: "$45,290",
    commission: "$9,058"
  };

  const revenueData = [
    { name: 'Mon', Total: 400 },
    { name: 'Tue', Total: 300 },
    { name: 'Wed', Total: 550 },
    { name: 'Thu', Total: 700 },
    { name: 'Fri', Total: 900 },
    { name: 'Sat', Total: 1200 },
    { name: 'Sun', Total: 850 },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', maxWidth: '1400px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ margin: '0 0 0.5rem 0' }}>Platform Overview</h1>
          <p style={{ margin: 0, color: 'var(--muted)' }}>Real-time metrics and financial aggregations.</p>
        </div>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <select className="btn btn-outline" style={{ padding: '0.5rem 1rem' }}>
            <option>Last 7 Days</option>
            <option>Last 30 Days</option>
            <option>This Year</option>
          </select>
          <button className="btn btn-primary">Download Report</button>
        </div>
      </div>

      {/* KPI Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem' }}>
        <StatCard title="Total Users" value={kpis.totalUsers} subtext="Across all roles" icon={Users} color="#3b82f6" />
        <StatCard title="Total Publishers" value={kpis.publishers} subtext="Approved sellers" icon={Users} color="#10b981" />
        <StatCard title="Total Projects" value={kpis.projects} subtext="Published & active" icon={FileCode2} color="#8b5cf6" />
        <StatCard title="Gross Revenue" value={kpis.revenue} subtext="Total volume processed" icon={DollarSign} color="#f59e0b" />
        <StatCard title="Platform Commission" value={kpis.commission} subtext="20% cut generated" icon={Activity} color="#ef4444" />
      </div>

      {/* Charts & Tables */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1.5rem' }}>
        <div className="card" style={{ height: '450px', display: 'flex', flexDirection: 'column' }}>
          <h3 style={{ fontSize: '1rem', marginBottom: '1.5rem' }}>Platform Revenue Trend</h3>
          <div style={{ flex: 1, width: '100%' }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorAdminTotal" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: 'var(--muted)', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: 'var(--muted)', fontSize: 12}} tickFormatter={(val) => `$${val}`} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)', borderRadius: 'var(--radius-md)' }}
                />
                <Area type="monotone" dataKey="Total" stroke="#10b981" strokeWidth={2} fillOpacity={1} fill="url(#colorAdminTotal)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <h3 style={{ fontSize: '1rem', margin: 0 }}>Pending Actions</h3>
          
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1rem', backgroundColor: 'var(--surface)', borderRadius: 'var(--radius-sm)' }}>
            <div>
              <div style={{ fontWeight: 600, fontSize: '0.875rem' }}>Withdrawal Requests</div>
              <div style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>14 pending reviews</div>
            </div>
            <button className="btn btn-outline" style={{ padding: '0.25rem 0.75rem', fontSize: '0.75rem' }}>Review</button>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1rem', backgroundColor: 'var(--surface)', borderRadius: 'var(--radius-sm)' }}>
            <div>
              <div style={{ fontWeight: 600, fontSize: '0.875rem' }}>Project Approvals</div>
              <div style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>3 pending approval</div>
            </div>
            <button className="btn btn-outline" style={{ padding: '0.25rem 0.75rem', fontSize: '0.75rem' }}>Review</button>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1rem', backgroundColor: 'var(--surface)', borderRadius: 'var(--radius-sm)' }}>
            <div>
              <div style={{ fontWeight: 600, fontSize: '0.875rem' }}>Refund Disputes</div>
              <div style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>1 unresolved</div>
            </div>
            <button className="btn btn-outline" style={{ padding: '0.25rem 0.75rem', fontSize: '0.75rem' }}>Resolve</button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
