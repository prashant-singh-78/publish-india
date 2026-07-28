import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { Home, LayoutGrid, DollarSign, Settings, Bell, HelpCircle, FileText, ArrowLeft, Search } from 'lucide-react';

const DashboardLayout = () => {
  const location = useLocation();

  const navItems = [
    { name: 'Dashboard', path: '/publisher', icon: <Home size={18} /> },
    { name: 'Projects', path: '/publisher/projects', icon: <LayoutGrid size={18} /> },
    { name: 'Analytics & Sales', path: '/publisher/analytics', icon: <DollarSign size={18} /> },
    { name: 'Wallet & Payouts', path: '/publisher/wallet', icon: <FileText size={18} /> },
    { name: 'Notifications', path: '/publisher/notifications', icon: <Bell size={18} /> },
    { name: 'Settings', path: '/publisher/settings', icon: <Settings size={18} /> },
    { name: 'Support', path: '/publisher/support', icon: <HelpCircle size={18} /> },
  ];

  return (
    <div className="app-container" style={{ backgroundColor: 'var(--muted-bg)' }}>
      {/* Sidebar */}
      <aside style={{
        width: 'var(--sidebar-width)',
        backgroundColor: 'var(--surface)',
        borderRight: '1px solid var(--border)',
        display: 'flex',
        flexDirection: 'column',
        position: 'fixed',
        height: '100vh',
        zIndex: 40
      }}>
        <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'linear-gradient(135deg, var(--foreground), var(--muted))', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--background)', fontWeight: 800 }}>P</div>
          <h2 style={{ fontSize: '1.25rem', margin: 0, fontWeight: 700 }}>Publisher<span style={{ color: 'var(--accent)' }}>.</span></h2>
        </div>
        
        <nav style={{ flex: 1, padding: '1.5rem 1rem', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.name}
                to={item.path}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  padding: '0.75rem 1rem',
                  borderRadius: 'var(--radius-md)',
                  color: isActive ? 'var(--foreground)' : 'var(--muted)',
                  backgroundColor: isActive ? 'var(--muted-bg)' : 'transparent',
                  fontWeight: isActive ? 600 : 500,
                  fontSize: '0.875rem',
                  transition: 'all 0.2s'
                }}
              >
                {item.icon}
                {item.name}
              </Link>
            );
          })}
        </nav>

        <div style={{ padding: '1.5rem', borderTop: '1px solid var(--border)' }}>
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.75rem 1rem', borderRadius: 'var(--radius-md)', color: 'var(--muted)', fontSize: '0.875rem', fontWeight: 500, transition: 'background 0.2s' }}>
            <ArrowLeft size={18} /> Exit to Storefront
          </Link>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="main-content" style={{ marginLeft: 'var(--sidebar-width)' }}>
        {/* Top Navbar */}
        <header style={{
          height: 'var(--navbar-height)',
          backgroundColor: 'rgba(var(--surface-rgb), 0.8)',
          backdropFilter: 'blur(12px)',
          borderBottom: '1px solid var(--border)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'flex-end',
          padding: '0 2rem',
          position: 'sticky',
          top: 0,
          zIndex: 30
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', width: '100%', justifyContent: 'space-between' }}>
            <div className="search-container" style={{ width: '400px', flex: 1, maxWidth: '500px' }}>
              <Search size={16} />
              <input type="text" className="search-input" placeholder="Search projects, sales, analytics..." style={{ backgroundColor: 'var(--background)' }} />
              <div style={{ position: 'absolute', right: '1rem', display: 'flex', gap: '0.25rem' }}>
                <kbd style={{ backgroundColor: 'var(--border)', padding: '0.2rem 0.4rem', borderRadius: '4px', fontSize: '0.65rem', fontWeight: 700, color: 'var(--muted)' }}>⌘</kbd>
                <kbd style={{ backgroundColor: 'var(--border)', padding: '0.2rem 0.4rem', borderRadius: '4px', fontSize: '0.65rem', fontWeight: 700, color: 'var(--muted)' }}>K</kbd>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
            <button className="icon-btn" style={{ color: 'var(--muted)', background: 'none', border: 'none', cursor: 'pointer' }}><Bell size={20} /></button>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer' }}>
              <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: 'var(--border)' }}></div>
              <span style={{ fontSize: '0.875rem', fontWeight: 500 }}>Studio Account</span>
            </div>
          </div>
          </div>
        </header>

        {/* Dynamic Content */}
        <main className="content-area" style={{ padding: '2rem' }}>
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
