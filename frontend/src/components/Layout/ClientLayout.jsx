import React from 'react';
import { Outlet, NavLink, Link } from 'react-router-dom';
import { Home, Package, Download, FileText, Heart, Bell, User, Shield, Activity, Users, Search } from 'lucide-react';

const ClientLayout = () => {
  const navItems = [
    { to: '/client', icon: Home, label: 'Dashboard' },
    { to: '/client/orders', icon: Package, label: 'My Purchases' },
    { to: '/client/invoices', icon: FileText, label: 'Invoices' },
    { to: '/wishlist', icon: Heart, label: 'Wishlist (Storefront)' },
    { to: '/client/subscriptions', icon: Users, label: 'Following' },
  ];

  const settingsItems = [
    { to: '/client/profile', icon: User, label: 'Profile' },
    { to: '/client/security', icon: Shield, label: 'Security' },
    { to: '/client/activity', icon: Activity, label: 'Activity Log' },
    { to: '/client/notifications', icon: Bell, label: 'Notifications' },
  ];

  const activeStyle = { backgroundColor: 'var(--foreground)', color: 'var(--background)' };
  const defaultStyle = { color: 'var(--muted)' };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f9f9f9' }}>
      {/* Sidebar */}
      <aside style={{ width: '260px', backgroundColor: 'var(--surface)', borderRight: '1px solid var(--border)', display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--border)' }}>
          <Link to="/" style={{ fontSize: '1.25rem', fontWeight: '700' }}>PublishIndia</Link>
          <div style={{ fontSize: '0.75rem', color: 'var(--muted)', marginTop: '0.25rem' }}>Client Portal</div>
        </div>

        <nav style={{ padding: '1.5rem', flex: 1, display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <div style={{ fontSize: '0.75rem', fontWeight: '600', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: '0.5rem' }}>Shopping</div>
            {navItems.map(item => (
              <NavLink 
                key={item.to} 
                to={item.to} 
                end={item.to === '/client'}
                style={({ isActive }) => ({
                  display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.75rem 1rem', 
                  borderRadius: 'var(--radius-sm)', fontSize: '0.875rem', fontWeight: '500',
                  textDecoration: 'none', transition: 'all 0.2s',
                  ...(isActive ? activeStyle : defaultStyle)
                })}
              >
                <item.icon size={18} />
                {item.label}
              </NavLink>
            ))}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <div style={{ fontSize: '0.75rem', fontWeight: '600', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: '0.5rem' }}>Account</div>
            {settingsItems.map(item => (
              <NavLink 
                key={item.to} 
                to={item.to} 
                style={({ isActive }) => ({
                  display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.75rem 1rem', 
                  borderRadius: 'var(--radius-sm)', fontSize: '0.875rem', fontWeight: '500',
                  textDecoration: 'none', transition: 'all 0.2s',
                  ...(isActive ? activeStyle : defaultStyle)
                })}
              >
                <item.icon size={18} />
                {item.label}
              </NavLink>
            ))}
          </div>
        </nav>
      </aside>

      {/* Main Content */}
      <main style={{ flex: 1, display: 'flex', flexDirection: 'column', height: '100vh', overflowY: 'auto' }}>
        <header style={{ height: '70px', borderBottom: '1px solid var(--border)', backgroundColor: 'var(--surface)', display: 'flex', alignItems: 'center', justifyContent: 'flex-end', padding: '0 2rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', width: '100%', justifyContent: 'space-between' }}>
            <div className="search-container" style={{ width: '400px', flex: 1, maxWidth: '500px' }}>
              <Search size={16} />
              <input type="text" className="search-input" placeholder="Search orders, invoices, wishlist..." style={{ backgroundColor: 'var(--background)' }} />
              <div style={{ position: 'absolute', right: '1rem', display: 'flex', gap: '0.25rem' }}>
                <kbd style={{ backgroundColor: 'var(--border)', padding: '0.2rem 0.4rem', borderRadius: '4px', fontSize: '0.65rem', fontWeight: 700, color: 'var(--muted)' }}>⌘</kbd>
                <kbd style={{ backgroundColor: 'var(--border)', padding: '0.2rem 0.4rem', borderRadius: '4px', fontSize: '0.65rem', fontWeight: 700, color: 'var(--muted)' }}>K</kbd>
              </div>
            </div>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
              <Link to="/" className="btn btn-outline">Back to Marketplace</Link>
              <div style={{ width: '36px', height: '36px', borderRadius: '50%', backgroundColor: 'var(--border)' }}></div>
            </div>
          </div>
        </header>
        <div style={{ padding: '2rem', flex: 1, maxWidth: '1000px', margin: '0 auto', width: '100%' }}>
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default ClientLayout;
