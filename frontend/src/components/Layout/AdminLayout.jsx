import React from 'react';
import { Outlet, NavLink, Link } from 'react-router-dom';
import { LayoutDashboard, Users, FileCode2, DollarSign, Settings, ShieldAlert, Bell, LogOut, Search } from 'lucide-react';

const AdminLayout = () => {
  const navItems = [
    { to: '/admin', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/admin/users', icon: Users, label: 'User Management' },
    { to: '/admin/publishers', icon: Users, label: 'Publishers' },
    { to: '/admin/projects', icon: FileCode2, label: 'Projects' },
    { to: '/admin/finance', icon: DollarSign, label: 'Finance' },
    { to: '/admin/reports', icon: ShieldAlert, label: 'Reports' },
  ];

  const activeStyle = { backgroundColor: 'var(--foreground)', color: 'var(--background)' };
  const defaultStyle = { color: 'var(--muted)' };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f9f9f9' }}>
      {/* Sidebar */}
      <aside style={{ width: '260px', backgroundColor: '#1a1a1a', color: '#fff', display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: '1.5rem', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
          <Link to="/" style={{ fontSize: '1.25rem', fontWeight: '700', color: '#fff', textDecoration: 'none' }}>PublishIndia</Link>
          <div style={{ fontSize: '0.75rem', color: '#888', marginTop: '0.25rem', letterSpacing: '1px' }}>ADMIN COMMAND CENTER</div>
        </div>

        <nav style={{ padding: '1.5rem', flex: 1, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          {navItems.map(item => (
            <NavLink 
              key={item.to} 
              to={item.to} 
              end={item.to === '/admin'}
              style={({ isActive }) => ({
                display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.75rem 1rem', 
                borderRadius: 'var(--radius-sm)', fontSize: '0.875rem', fontWeight: '500',
                textDecoration: 'none', transition: 'all 0.2s',
                backgroundColor: isActive ? 'rgba(255,255,255,0.1)' : 'transparent',
                color: isActive ? '#fff' : '#888'
              })}
            >
              <item.icon size={18} />
              {item.label}
            </NavLink>
          ))}
        </nav>
      </aside>

      {/* Main Content */}
      <main style={{ flex: 1, display: 'flex', flexDirection: 'column', height: '100vh', overflowY: 'auto' }}>
        <header style={{ height: '70px', borderBottom: '1px solid var(--border)', backgroundColor: 'var(--surface)', display: 'flex', alignItems: 'center', justifyContent: 'flex-end', padding: '0 2rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', width: '100%', justifyContent: 'space-between' }}>
            <div className="search-container" style={{ width: '400px', flex: 1, maxWidth: '500px' }}>
              <Search size={16} />
              <input type="text" className="search-input" placeholder="Search users, transactions, reports..." style={{ backgroundColor: 'var(--background)' }} />
              <div style={{ position: 'absolute', right: '1rem', display: 'flex', gap: '0.25rem' }}>
                <kbd style={{ backgroundColor: 'var(--border)', padding: '0.2rem 0.4rem', borderRadius: '4px', fontSize: '0.65rem', fontWeight: 700, color: 'var(--muted)' }}>⌘</kbd>
                <kbd style={{ backgroundColor: 'var(--border)', padding: '0.2rem 0.4rem', borderRadius: '4px', fontSize: '0.65rem', fontWeight: 700, color: 'var(--muted)' }}>K</kbd>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
            <button className="icon-btn"><Bell size={20} /></button>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', borderLeft: '1px solid var(--border)', paddingLeft: '1.5rem' }}>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: '0.875rem', fontWeight: 600 }}>SuperAdmin</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>System Operator</div>
              </div>
              <div style={{ width: '36px', height: '36px', borderRadius: '50%', backgroundColor: 'var(--border)' }}></div>
            </div>
          </div>
          </div>
        </header>
        <div style={{ padding: '2rem', flex: 1 }}>
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default AdminLayout;
