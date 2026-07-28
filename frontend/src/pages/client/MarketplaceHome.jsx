import React, { useState, useEffect } from 'react';
import { Star, Heart, ArrowRight, Shield, Zap, Code, Users, CheckCircle } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import SEO from '../../components/ui/SEO';
import { useAuth } from '../../context/AuthContext';
import { get } from '../../utils/apiClient';

import { useWishlist } from '../../hooks/useWishlist';

const ProjectCard = ({ project }) => {
  const { toggleWishlist, isWishlisted } = useWishlist();
  const wishlisted = isWishlisted(project.id);
  
  return (
  <div className="card card-premium" style={{ padding: 0 }}>
    <Link to={`/project/${project.id}`} style={{ display: 'flex', flexDirection: 'column', height: '100%', textDecoration: 'none', color: 'inherit' }}>
      <div style={{ 
        height: '180px', 
        backgroundColor: 'var(--muted-bg)', 
        backgroundImage: project.image ? `url(${project.image})` : 'none',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        position: 'relative',
        borderTopLeftRadius: 'var(--radius-lg)',
        borderTopRightRadius: 'var(--radius-lg)'
      }}>
        <button 
          className="btn btn-ghost" 
          style={{ position: 'absolute', top: '10px', right: '10px', padding: '0.5rem', backgroundColor: 'var(--surface)', borderRadius: '50%' }} 
          onClick={(e) => { 
            e.preventDefault(); 
            toggleWishlist(project.id); 
          }}
        >
          <Heart size={16} fill={wishlisted ? 'var(--danger)' : 'none'} color={wishlisted ? 'var(--danger)' : 'currentColor'} />
        </button>
        <div style={{ position: 'absolute', bottom: '10px', left: '10px' }}>
          <span className="badge badge-outline" style={{ backgroundColor: 'var(--surface)', color: 'var(--foreground)' }}>{project.category}</span>
        </div>
      </div>
      <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', flex: 1 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.25rem' }}>
          <h3 style={{ fontSize: '1.125rem', margin: 0, fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{project.title}</h3>
        </div>
        <p style={{ fontSize: '0.875rem', color: 'var(--muted)', marginBottom: '1.5rem', flex: 1 }}>
          by <span style={{ color: 'var(--foreground)', fontWeight: 500 }}>{project.publisher}</span>
        </p>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.875rem' }}>
          <Star size={16} fill="currentColor" color="var(--foreground)" />
          <span style={{ fontWeight: 600, color: 'var(--foreground)' }}>{project.rating}</span>
          <span style={{ color: 'var(--muted)' }}>({project.reviews})</span>
        </div>
        <span style={{ fontWeight: 700, fontSize: '1.125rem' }}>{project.price}</span>
      </div>
    </div>
    </Link>
  </div>
  );
};

const MarketplaceHome = () => {
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuth();
  const [trending, setTrending] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTrending = async () => {
      try {
        const data = await get('/marketplace/public/projects/', { requireAuth: false });
        const projects = Array.isArray(data) ? data : (data.results || []);
        
        // Take top 4 for trending
        const formatted = projects.slice(0, 4).map(p => ({
          id: p.id,
          title: p.title,
          publisher: p.publisher_details ? p.publisher_details.name : 'Unknown Publisher',
          category: p.category_details ? p.category_details.name : 'Templates',
          price: `$${parseFloat(p.price).toFixed(2)}`,
          rating: 5.0,
          reviews: 0,
          image: p.media_details?.thumbnail_url || `https://picsum.photos/seed/${p.id}/600/400`
        }));
        setTrending(formatted);
      } catch (err) {
        console.error("Failed to load trending projects", err);
      } finally {
        setLoading(false);
      }
    };
    fetchTrending();
  }, []);

  return (
    <div>
      <SEO 
        title="Publish India - Premium SaaS Marketplace"
        description="Discover thousands of premium source codes, APIs, and UI Kits built by world-class developers."
        canonical="https://publishindia.com/"
      />
      {/* 1. Hero Section */}
      <section style={{ position: 'relative', overflow: 'hidden', padding: '11rem 2rem 7rem', textAlign: 'center' }}>
        <div className="hero-gradient"></div>
        <div style={{ maxWidth: '850px', margin: '0 auto' }}>
          <div className="badge badge-outline badge-glow" style={{ 
            marginBottom: '2rem', padding: '0.6rem 1.4rem', fontSize: '0.875rem', 
            border: '1px solid rgba(0, 112, 243, 0.4)', background: 'rgba(0, 112, 243, 0.08)', 
            color: 'var(--accent)', fontWeight: 600, letterSpacing: '0.02em', display: 'inline-flex', alignItems: 'center', gap: '0.4rem'
          }}>
            🚀 <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700 }}>Introducing PublishIndia 2.0</span>
          </div>
          <h1 style={{ marginBottom: '1.5rem', fontWeight: 900, fontSize: 'clamp(2.8rem, 6vw, 4.8rem)', letterSpacing: '-0.04em', lineHeight: 1.08 }}>
            Build software <br />
            <span className="dynamic-gradient-text">faster than ever.</span>
          </h1>
          <p style={{ fontSize: '1.25rem', maxWidth: '640px', margin: '0 auto 3rem', color: 'var(--muted)', lineHeight: 1.6, fontWeight: 400 }}>
            Discover thousands of premium source codes, APIs, and UI Kits built by world-class developers. Start your next project in minutes, not months.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/search" className="btn btn-primary" style={{ padding: '1rem 2.25rem', fontSize: '1.1rem', fontWeight: 600, boxShadow: '0 8px 24px rgba(0,112,243,0.3)' }}>
              Explore Marketplace <ArrowRight size={20} />
            </Link>
            {isAuthenticated && user?.role?.name === 'Publisher' ? (
              <Link to="/publisher" className="btn btn-outline" style={{ padding: '1rem 2rem', fontSize: '1.1rem', fontWeight: 600 }}>
                Go to Publisher Dashboard
              </Link>
            ) : (
              <Link to="/register?role=publisher" className="btn btn-outline" style={{ padding: '1rem 2rem', fontSize: '1.1rem', fontWeight: 600 }}>
                Start Selling
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* 2. Marketplace Statistics */}
      <section style={{ borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)', backgroundColor: 'var(--surface)' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '2rem', padding: '4rem 2rem', textAlign: 'center' }}>
          <div>
            <div className="stat-number">10k+</div>
            <div style={{ color: 'var(--muted)', fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginTop: '0.3rem' }}>Creators</div>
          </div>
          <div>
            <div className="stat-number">50k+</div>
            <div style={{ color: 'var(--muted)', fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginTop: '0.3rem' }}>Assets</div>
          </div>
          <div>
            <div className="stat-number">$2M+</div>
            <div style={{ color: 'var(--muted)', fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginTop: '0.3rem' }}>Paid Out</div>
          </div>
          <div>
            <div className="stat-number">99.9%</div>
            <div style={{ color: 'var(--muted)', fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginTop: '0.3rem' }}>Uptime</div>
          </div>
        </div>
      </section>

      {/* 3. Featured Projects */}
      <section className="section">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '3rem' }}>
          <div>
            <h2 style={{ margin: 0 }}>Featured Assets</h2>
            <p style={{ margin: '0.5rem 0 0' }}>Hand-picked by our moderation team for exceptional quality.</p>
          </div>
          <Link to="/search?sort=featured" className="btn btn-outline">View All</Link>
        </div>
        {loading ? (
          <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--muted)' }}>Loading featured assets...</div>
        ) : (
          <div className="grid-4">
            {trending.map(p => <ProjectCard key={p.id} project={p} />)}
          </div>
        )}
      </section>

      {/* 4. Top Publishers */}
      <section className="section" style={{ backgroundColor: 'var(--surface)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)', maxWidth: 'none' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div className="section-title">
            <h2>Top Publishers</h2>
            <p>Meet the brilliant minds building the digital infrastructure of tomorrow.</p>
          </div>
          <div style={{ display: 'flex', gap: '2rem', overflowX: 'auto', paddingBottom: '2rem', scrollbarWidth: 'none' }}>
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} style={{ minWidth: '150px', textAlign: 'center' }}>
                <div style={{ 
                  width: '100px', height: '100px', borderRadius: '50%', margin: '0 auto 1rem', border: '1px solid var(--border)',
                  backgroundImage: `url(https://i.pravatar.cc/150?img=${i + 10})`, backgroundSize: 'cover', backgroundPosition: 'center'
                }}></div>
                <div style={{ fontWeight: 600 }}>Publisher {i}</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>★ 4.9 (1k+ sales)</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Features / Why Choose Us (Bento Box) */}
      <section className="section">
        <div className="section-title">
          <h2>Everything you need to ship.</h2>
          <p>We provide the most robust infrastructure for buying and selling digital code securely.</p>
        </div>
        
        <div className="bento-grid">
          <div className="bento-item bento-large" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <Shield size={32} color="var(--accent)" style={{ marginBottom: '1.5rem' }} />
            <h3>Bank-Grade Security</h3>
            <p>Every transaction is secured via HMAC SHA-256 webhooks and processed through Razorpay. Your source code and money are cryptographically safe.</p>
          </div>
          <div className="bento-item" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <Zap size={32} color="var(--foreground)" style={{ marginBottom: '1.5rem' }} />
            <h3>Instant Delivery</h3>
            <p>Files are chunked and streamed directly from AWS S3 the moment payment is verified.</p>
          </div>
          <div className="bento-item" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <Code size={32} color="var(--foreground)" style={{ marginBottom: '1.5rem' }} />
            <h3>Code Reviews</h3>
            <p>Every project undergoes automated linting and manual review before publishing.</p>
          </div>
          <div className="bento-item bento-large" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', backgroundColor: 'var(--foreground)', color: 'var(--background)' }}>
            <Users size={32} style={{ marginBottom: '1.5rem' }} />
            <h3 style={{ color: 'var(--background)' }}>Global Community</h3>
            <p style={{ color: '#aaa' }}>Join over 10,000 developers sharing knowledge, reporting bugs, and collaborating on the next generation of software tools.</p>
          </div>
        </div>
      </section>

      {/* 6. Pricing (Future Ready) */}
      <section className="section" style={{ backgroundColor: 'var(--surface)', borderTop: '1px solid var(--border)', maxWidth: 'none' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div className="section-title">
            <h2>Simple, transparent pricing.</h2>
            <p>Start buying for free. Sell with industry-low commission rates.</p>
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', maxWidth: '800px', margin: '0 auto', gap: '3rem' }}>
            <div className="card">
              <h3 style={{ fontSize: '1.25rem' }}>Client</h3>
              <div style={{ fontSize: '2.5rem', fontWeight: 800, margin: '1rem 0' }}>$0<span style={{ fontSize: '1rem', color: 'var(--muted)', fontWeight: 400 }}>/mo</span></div>
              <p>For buyers looking to download assets.</p>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '2rem' }}>
                <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><CheckCircle size={16} color="var(--accent)" /> Access to all public assets</li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><CheckCircle size={16} color="var(--accent)" /> Secure Checkout</li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><CheckCircle size={16} color="var(--accent)" /> License Management</li>
              </ul>
              <button className="btn btn-outline" style={{ width: '100%', marginTop: 'auto' }} onClick={() => navigate('/register?role=client')}>Create Account</button>
            </div>
            
            <div className="card card-premium" style={{ borderColor: 'var(--accent)' }}>
              <div className="badge badge-success" style={{ position: 'absolute', top: '1rem', right: '1rem' }}>Most Popular</div>
              <h3 style={{ fontSize: '1.25rem' }}>Publisher</h3>
              <div style={{ fontSize: '2.5rem', fontWeight: 800, margin: '1rem 0' }}>20%<span style={{ fontSize: '1rem', color: 'var(--muted)', fontWeight: 400 }}> fee</span></div>
              <p>For creators looking to sell their work.</p>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '2rem' }}>
                <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><CheckCircle size={16} color="var(--accent)" /> Unlimited Uploads</li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><CheckCircle size={16} color="var(--accent)" /> Advanced Analytics</li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><CheckCircle size={16} color="var(--accent)" /> Automated Payouts</li>
              </ul>
              <button className="btn btn-primary" style={{ width: '100%', marginTop: 'auto' }} onClick={() => navigate('/register?role=publisher')}>Start Selling</button>
            </div>
          </div>
        </div>
      </section>

      {/* 7. FAQ */}
      <section className="section">
        <div className="section-title">
          <h2>Frequently Asked Questions</h2>
        </div>
        <div style={{ maxWidth: '800px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {[
            { q: "How do I receive updates for a purchased project?", a: "Once you purchase a project, you receive a perpetual license. Anytime the publisher uploads a new version, it will automatically appear in your Client Dashboard for download." },
            { q: "What is your refund policy?", a: "If the code is drastically different from the description or broken, you can open a dispute within 14 days for a full refund." },
            { q: "How do payouts work for publishers?", a: "Funds are held in escrow for 14 days to clear any potential bank chargebacks. After that, they move to your available balance where you can request a direct Bank or UPI transfer." }
          ].map((faq, i) => (
            <div key={i} className="card" style={{ padding: '1.5rem', display: 'block' }}>
              <h4 style={{ margin: '0 0 0.5rem 0' }}>{faq.q}</h4>
              <p style={{ margin: 0, fontSize: '0.875rem' }}>{faq.a}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default MarketplaceHome;
