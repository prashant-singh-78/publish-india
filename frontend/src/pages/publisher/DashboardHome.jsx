import React from 'react';
import { Link } from 'react-router-dom';
import StatCard from '../../components/Widgets/StatCard';
import LatestOrders from '../../components/Widgets/LatestOrders';
import RecentNotifications from '../../components/Widgets/RecentNotifications';
import { 
  FolderGit2, 
  CheckCircle, 
  Clock, 
  XCircle, 
  Download, 
  ShoppingCart, 
  DollarSign, 
  Wallet 
} from 'lucide-react';
import Button from '../../components/ui/Button';

const DashboardHome = () => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ margin: 0, fontSize: '2rem' }}>Overview</h1>
          <p style={{ margin: '0.25rem 0 0 0' }}>Welcome back, Publisher. Here's what's happening today.</p>
        </div>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <Button variant="outline">Download Report</Button>
          <Link to="/publisher/projects/upload">
            <Button variant="primary" leftIcon={<FolderGit2 size={18} />}>New Project</Button>
          </Link>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem' }}>
        <StatCard title="Total Projects" value="12" icon={FolderGit2} />
        <StatCard title="Published" value="8" icon={CheckCircle} />
        <StatCard title="Pending" value="3" icon={Clock} />
        <StatCard title="Rejected" value="1" icon={XCircle} />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem' }}>
        <StatCard title="Downloads" value="1,245" trend="up" trendValue="+12% from last month" icon={Download} />
        <StatCard title="Sales" value="342" trend="up" trendValue="+5% from last month" icon={ShoppingCart} />
        <StatCard title="Revenue" value="$12,450" trend="up" trendValue="+18% from last month" icon={DollarSign} />
        <StatCard title="Wallet Balance" value="$3,240" icon={Wallet} />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '1.5rem' }}>
        <LatestOrders />
        <RecentNotifications />
      </div>
      
    </div>
  );
};

export default DashboardHome;
