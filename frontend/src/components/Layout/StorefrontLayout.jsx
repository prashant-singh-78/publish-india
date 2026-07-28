import React, { useState, useEffect } from 'react';
import { Outlet, Link, useNavigate } from 'react-router-dom';
import { Search, ShoppingCart, Heart, User, ChevronDown, Package, Code, BookOpen, Layers, LogOut } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const StorefrontLayout = () => {
  const [scrolled, setScrolled] = useState(false);
  const [showMegaMenu, setShowMegaMenu] = useState(false);
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      
      {/* Sticky Glass Navbar */}
      <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '3rem' }}>
          <Link to="/" style={{ fontSize: '1.25rem', fontWeight: 800, letterSpacing: '-0.05em' }}>
            PublishIndia<span style={{ color: 'var(--accent)' }}>.</span>
          </Link>
          
          <nav style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Link to="/" className="nav-link">Home</Link>
            <Link to="/projects" className="nav-link">Projects</Link>
            
            {/* Mega Menu Trigger */}
            <div 
              onMouseEnter={() => setShowMegaMenu(true)}
              onMouseLeave={() => setShowMegaMenu(false)}
              style={{ position: 'relative' }}
            >
              <button className="nav-link" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                Categories <ChevronDown size={14} />
              </button>
              
              {/* Mega Menu Dropdown */}
              {showMegaMenu && (
                <div style={{
                  position: 'absolute', top: '100%', left: '50%', transform: 'translateX(-50%)',
                  paddingTop: '1rem', width: '600px', zIndex: 50
                }}>
                  <div className="card glass" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', padding: '1.5rem' }}>
                    <Link to="/search?category=templates" className="nav-link" style={{ display: 'flex', gap: '1rem', padding: '1rem' }}>
                      <div style={{ padding: '0.75rem', backgroundColor: 'var(--muted-bg)', borderRadius: 'var(--radius-md)' }}><Layers size={20} /></div>
                      <div>
                        <div style={{ fontWeight: 600, color: 'var(--foreground)' }}>Web Templates</div>
                        <div style={{ fontSize: '0.75rem' }}>React, Next.js, Vue, and HTML</div>
                      </div>
                    </Link>
                    <Link to="/search?category=apis" className="nav-link" style={{ display: 'flex', gap: '1rem', padding: '1rem' }}>
                      <div style={{ padding: '0.75rem', backgroundColor: 'var(--muted-bg)', borderRadius: 'var(--radius-md)' }}><Code size={20} /></div>
                      <div>
                        <div style={{ fontWeight: 600, color: 'var(--foreground)' }}>Backend APIs</div>
                        <div style={{ fontSize: '0.75rem' }}>Django, Node, Go, and Python</div>
                      </div>
                    </Link>
                    <Link to="/search?category=uikits" className="nav-link" style={{ display: 'flex', gap: '1rem', padding: '1rem' }}>
                      <div style={{ padding: '0.75rem', backgroundColor: 'var(--muted-bg)', borderRadius: 'var(--radius-md)' }}><Package size={20} /></div>
                      <div>
                        <div style={{ fontWeight: 600, color: 'var(--foreground)' }}>UI Kits</div>
                        <div style={{ fontSize: '0.75rem' }}>Figma, Sketch, and Framer</div>
                      </div>
                    </Link>
                    <Link to="/search?category=plugins" className="nav-link" style={{ display: 'flex', gap: '1rem', padding: '1rem' }}>
                      <div style={{ padding: '0.75rem', backgroundColor: 'var(--muted-bg)', borderRadius: 'var(--radius-md)' }}><BookOpen size={20} /></div>
                      <div>
                        <div style={{ fontWeight: 600, color: 'var(--foreground)' }}>Plugins</div>
                        <div style={{ fontSize: '0.75rem' }}>WordPress, Shopify, and more</div>
                      </div>
                    </Link>
                  </div>
                </div>
              )}
            </div>
            
            <Link to="/search" className="nav-link">Marketplace</Link>
            <Link to="/pricing" className="nav-link">Pricing</Link>
          </nav>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div className="search-container" style={{ width: '300px', position: 'relative' }}>
            <Search size={16} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--muted)' }} />
            <input 
              type="text" 
              className="search-input" 
              placeholder="Search assets..." 
              onKeyDown={(e) => {
                if (e.key === 'Enter' && e.target.value.trim()) {
                  navigate(`/search?q=${encodeURIComponent(e.target.value.trim())}`);
                }
              }}
              style={{ paddingLeft: '2.5rem', paddingRight: '3rem', width: '100%' }}
            />
            <div style={{ position: 'absolute', right: '0.5rem', top: '50%', transform: 'translateY(-50%)', display: 'flex', gap: '0.25rem' }}>
              <kbd style={{ backgroundColor: 'var(--border)', padding: '0.15rem 0.35rem', borderRadius: '4px', fontSize: '0.6rem', fontWeight: 700, color: 'var(--muted)' }}>⌘</kbd>
              <kbd style={{ backgroundColor: 'var(--border)', padding: '0.15rem 0.35rem', borderRadius: '4px', fontSize: '0.6rem', fontWeight: 700, color: 'var(--muted)' }}>K</kbd>
            </div>
          </div>
          
          <Link to="/wishlist" className="btn btn-ghost" style={{ padding: '0.5rem' }} aria-label="Wishlist"><Heart size={20} /></Link>
          <Link to="/projects" className="btn btn-ghost" style={{ padding: '0.5rem' }} aria-label="Cart"><ShoppingCart size={20} /></Link>
          
          <div style={{ width: '1px', height: '24px', backgroundColor: 'var(--border)', margin: '0 0.5rem' }}></div>
          
          {!isAuthenticated ? (
            <>
              <Link to="/login" className="btn btn-ghost" style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}>Sign In</Link>
              <Link to="/register" className="btn btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}>Start Selling</Link>
            </>
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Link to={user?.role?.name === 'Admin' ? '/admin' : user?.role?.name === 'Publisher' ? '/publisher' : '/client'} className="btn btn-ghost" style={{ padding: '0.5rem 1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <User size={18} /> {user?.first_name || 'Dashboard'}
              </Link>
              <button onClick={handleLogout} className="btn btn-ghost" style={{ padding: '0.5rem', color: '#ff3d71' }} aria-label="Logout">
                <LogOut size={18} />
              </button>
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main style={{ flex: 1 }}>
        <Outlet />
      </main>

      {/* Premium Multi-Column Footer */}
      <footer style={{ borderTop: '1px solid var(--border)', backgroundColor: 'var(--surface)', padding: '6rem 2rem 2rem' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div className="grid-4" style={{ marginBottom: '4rem' }}>
            <div>
              <Link to="/" style={{ fontSize: '1.5rem', fontWeight: 800, letterSpacing: '-0.05em', display: 'block', marginBottom: '1rem' }}>
                PublishIndia<span style={{ color: 'var(--accent)' }}>.</span>
              </Link>
              <p style={{ fontSize: '0.875rem', maxWidth: '250px' }}>
                The premium marketplace for digital assets, source code, and developer tools.
              </p>
            </div>
            
            <div>
              <h4 style={{ fontSize: '0.875rem', marginBottom: '1.5rem', color: 'var(--foreground)' }}>Product</h4>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <li><Link to="/projects" className="nav-link" style={{ padding: 0 }}>All Projects</Link></li>
                <li><Link to="/search?category=templates" className="nav-link" style={{ padding: 0 }}>Templates</Link></li>
                <li><Link to="/search?category=apis" className="nav-link" style={{ padding: 0 }}>APIs & Backends</Link></li>
                <li><Link to="/search?category=uikits" className="nav-link" style={{ padding: 0 }}>UI/UX Kits</Link></li>
                <li><Link to="/pricing" className="nav-link" style={{ padding: 0 }}>Pricing</Link></li>
              </ul>
            </div>

            <div>
              <h4 style={{ fontSize: '0.875rem', marginBottom: '1.5rem', color: 'var(--foreground)' }}>Resources</h4>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <li><Link to="/contact" className="nav-link" style={{ padding: 0 }}>Contact Us</Link></li>
                <li><Link to="/faq" className="nav-link" style={{ padding: 0 }}>FAQ</Link></li>
                <li><Link to="/docs" className="nav-link" style={{ padding: 0 }}>Documentation</Link></li>
                <li><Link to="/blog" className="nav-link" style={{ padding: 0 }}>Blog</Link></li>
              </ul>
            </div>

            <div>
              <h4 style={{ fontSize: '0.875rem', marginBottom: '1.5rem', color: 'var(--foreground)' }}>Legal</h4>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <li><Link to="/terms" className="nav-link" style={{ padding: 0 }}>Terms & Conditions</Link></li>
                <li><Link to="/privacy" className="nav-link" style={{ padding: 0 }}>Privacy Policy</Link></li>
                <li><Link to="/refund" className="nav-link" style={{ padding: 0 }}>Refund Policy</Link></li>
                <li><Link to="/shipping" className="nav-link" style={{ padding: 0 }}>Shipping Policy</Link></li>
              </ul>
            </div>
          </div>
          
          <div style={{ paddingTop: '2rem', borderTop: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.875rem', color: 'var(--muted)' }}>
            <p>© {new Date().getFullYear()} PublishIndia Inc. All rights reserved.</p>
            <div style={{ display: 'flex', gap: '1.5rem' }}>
              <span>Status: All systems operational</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default StorefrontLayout;
