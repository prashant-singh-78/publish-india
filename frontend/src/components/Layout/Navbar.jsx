import React from 'react';
import { Menu, Search, Bell, ChevronDown } from 'lucide-react';

const Navbar = ({ toggleSidebar }) => {
  return (
    <header className="navbar">
      <div className="navbar-left">
        <button onClick={toggleSidebar} className="icon-btn" aria-label="Toggle sidebar">
          <Menu size={20} />
        </button>
        
        <div className="search-bar">
          <Search size={16} color="var(--muted)" />
          <input type="text" placeholder="Search projects, orders..." />
        </div>
      </div>
      
      <div className="navbar-right">
        <button className="icon-btn" aria-label="Notifications">
          <Bell size={20} />
        </button>
        
        <div className="user-profile" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
          <div className="user-avatar">P</div>
          <ChevronDown size={16} color="var(--muted)" />
        </div>
      </div>
    </header>
  );
};

export default Navbar;
