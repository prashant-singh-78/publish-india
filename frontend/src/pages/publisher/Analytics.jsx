import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import StatCard from '../../components/Widgets/StatCard';
import { DollarSign, Download, Eye, TrendingUp } from 'lucide-react';

const Analytics = () => {
  // Mock Data from the backend AnalyticsDashboardView
  const kpis = {
    revenue: "$12,450.00",
    sales: 342,
    conversion: "4.2%",
    views: "8,145"
  };

  const revenueData = [
    { name: 'Jan', Total: 1200 },
    { name: 'Feb', Total: 2100 },
    { name: 'Mar', Total: 1800 },
    { name: 'Apr', Total: 3200 },
    { name: 'May', Total: 2900 },
    { name: 'Jun', Total: 4500 },
  ];

  const topProjects = [
    { id: 1, title: 'React Admin Template', sales: 145, revenue: '$7,105' },
    { id: 2, title: 'SaaS Boilerplate', sales: 89, revenue: '$8,811' },
    { id: 3, title: 'E-commerce API', sales: 108, revenue: '$3,132' },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <div>
        <h1>Analytics Dashboard</h1>
        <p>Deep dive into your sales, revenue, and project performance.</p>
      </div>

      {/* KPIs */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
        <StatCard title="Total Revenue" value={kpis.revenue} trend="up" trendValue="+18% (30 days)" icon={DollarSign} />
        <StatCard title="Total Sales" value={kpis.sales} trend="up" trendValue="+5% (30 days)" icon={Download} />
        <StatCard title="Project Views" value={kpis.views} trend="up" trendValue="+22% (30 days)" icon={Eye} />
        <StatCard title="Conversion Rate" value={kpis.conversion} trend="up" trendValue="+1.2% (30 days)" icon={TrendingUp} />
      </div>

      {/* Charts */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(500px, 1fr))', gap: '1.5rem' }}>
        <div className="card" style={{ height: '400px', display: 'flex', flexDirection: 'column' }}>
          <h3 style={{ fontSize: '1rem', marginBottom: '1.5rem' }}>Revenue Over Time</h3>
          <div style={{ flex: 1, width: '100%' }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--foreground)" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="var(--foreground)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: 'var(--muted)', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: 'var(--muted)', fontSize: 12}} tickFormatter={(val) => `$${val}`} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)', borderRadius: 'var(--radius-md)' }}
                  itemStyle={{ color: 'var(--foreground)' }}
                />
                <Area type="monotone" dataKey="Total" stroke="var(--foreground)" strokeWidth={2} fillOpacity={1} fill="url(#colorTotal)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card">
          <h3 style={{ fontSize: '1rem', marginBottom: '1.5rem' }}>Best Selling Projects</h3>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border)', color: 'var(--muted)', fontSize: '0.75rem', textTransform: 'uppercase' }}>
                <th style={{ paddingBottom: '1rem' }}>Project Name</th>
                <th style={{ paddingBottom: '1rem' }}>Sales</th>
                <th style={{ paddingBottom: '1rem' }}>Revenue</th>
              </tr>
            </thead>
            <tbody>
              {topProjects.map((proj) => (
                <tr key={proj.id} style={{ borderBottom: '1px solid var(--border)' }}>
                  <td style={{ padding: '1rem 0', fontWeight: '500', fontSize: '0.875rem' }}>{proj.title}</td>
                  <td style={{ padding: '1rem 0', fontSize: '0.875rem' }}>{proj.sales}</td>
                  <td style={{ padding: '1rem 0', fontWeight: '600', fontSize: '0.875rem' }}>{proj.revenue}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
