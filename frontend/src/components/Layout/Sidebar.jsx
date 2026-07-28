import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  User, 
  FolderGit2, 
  Upload, 
  FileText, 
  CheckCircle, 
  Clock, 
  XCircle,
  BarChart3,
  Wallet,
  ArrowDownToLine,
  Bell,
  Settings,
  HelpCircle
} from 'lucide-react';

const Sidebar = ({ isOpen }) => {
  const NavItem = ({ to, icon: Icon, label }) => (
    <NavLink 
      to={to} 
      end={to === '/publisher'}
      className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
    >
      <Icon size={18} />
      <span>{label}</span>
    </NavLink>
  );

  return (
    <aside className={`sidebar ${isOpen ? '' : 'closed'}`}>
      <div className="sidebar-header">
        PublishIndia
      </div>
      
      <div className="nav-links">
        <NavItem to="/publisher" icon={LayoutDashboard} label="Dashboard" />
        <NavItem to="/publisher/profile" icon={User} label="Profile" />
        
        <div className="nav-section-title">Projects</div>
        <NavItem to="/publisher/projects" icon={FolderGit2} label="All Projects" />
        <NavItem to="/publisher/projects/upload" icon={Upload} label="Upload Project" />
        <NavItem to="/publisher/projects/drafts" icon={FileText} label="Drafts" />
        <NavItem to="/publisher/projects/published" icon={CheckCircle} label="Published" />
        <NavItem to="/publisher/projects/pending" icon={Clock} label="Pending Approval" />
        <NavItem to="/publisher/projects/rejected" icon={XCircle} label="Rejected" />
        
        <div className="nav-section-title">Finances & Data</div>
        <NavItem to="/publisher/analytics" icon={BarChart3} label="Analytics" />
        <NavItem to="/publisher/wallet" icon={Wallet} label="Wallet" />
        <NavItem to="/publisher/withdrawals" icon={ArrowDownToLine} label="Withdrawals" />
        
        <div className="nav-section-title">System</div>
        <NavItem to="/publisher/notifications" icon={Bell} label="Notifications" />
        <NavItem to="/publisher/settings" icon={Settings} label="Settings" />
        <NavItem to="/publisher/support" icon={HelpCircle} label="Support" />
      </div>
    </aside>
  );
};

export default Sidebar;
