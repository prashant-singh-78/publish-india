import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, Star, Code, ExternalLink, Loader } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEO from '../../components/ui/SEO';
import Button from '../../components/ui/Button';
import Card, { CardContent } from '../../components/ui/Card';
import { get } from '../../utils/apiClient';

import WishlistButton from '../../components/marketplace/WishlistButton';

const AllProjects = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const categories = ['All', 'Frontend', 'Backend', 'Fullstack', 'Mobile'];

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        setLoading(true);
        const data = await get('/marketplace/public/projects/', { requireAuth: false });
        const results = Array.isArray(data) ? data : (data.results || []);
        
        // Map backend format to frontend format
        const formattedProjects = results.map(p => ({
          id: p.id,
          title: p.title,
          publisher: p.publisher_details ? p.publisher_details.name : 'Unknown Publisher',
          price: p.price,
          rating: 5.0, // Hardcoded for now if not available in backend
          category: p.category_details ? p.category_details.name : 'Uncategorized',
          tech: p.technologies ? p.technologies.map(t => t.name) : [],
          image: p.media_details?.thumbnail_url || `https://picsum.photos/seed/${p.id}/600/400`
        }));
        
        setProjects(formattedProjects);
      } catch (err) {
        console.error("Failed to load projects", err);
        setError("Failed to load projects. Please try again later.");
      } finally {
        setLoading(false);
      }
    };
    
    fetchProjects();
  }, []);

  const filteredProjects = projects.filter(project => {
    const matchesSearch = project.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          project.publisher.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === 'All' || project.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div style={{ backgroundColor: 'var(--background)', minHeight: '100vh', paddingBottom: '4rem' }}>
      <SEO 
        title="All Projects - Publish India" 
        description="Discover premium source code, UI kits, and templates uploaded by expert publishers on Publish India."
      />
      
      {/* Header Section */}
      <section style={{ backgroundColor: 'var(--surface)', borderBottom: '1px solid var(--border)', padding: '4rem 2rem', textAlign: 'center' }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          style={{ maxWidth: '800px', margin: '0 auto' }}
        >
          <h1 style={{ fontSize: '3rem', fontWeight: 800, marginBottom: '1rem', letterSpacing: '-0.02em' }}>
            Explore <span style={{ color: 'var(--accent)' }}>Projects</span>
          </h1>
          <p style={{ fontSize: '1.125rem', color: 'var(--muted)', marginBottom: '2.5rem' }}>
            Discover top-tier source code and templates built by our community of expert developers.
          </p>
          
          <div style={{ display: 'flex', gap: '1rem', maxWidth: '600px', margin: '0 auto' }}>
            <div style={{ position: 'relative', flex: 1 }}>
              <Search size={20} color="var(--muted)" style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)' }} />
              <input 
                type="text" 
                placeholder="Search projects, publishers, or tech..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{
                  width: '100%',
                  padding: '1rem 1rem 1rem 3rem',
                  borderRadius: 'var(--radius-lg)',
                  border: '1px solid var(--border)',
                  backgroundColor: 'var(--background)',
                  color: 'var(--foreground)',
                  fontSize: '1rem',
                  outline: 'none'
                }}
              />
            </div>
            <Button variant="primary" size="lg" style={{ borderRadius: 'var(--radius-lg)' }}>
              Search
            </Button>
          </div>
        </motion.div>
      </section>

      {/* Main Content */}
      <section style={{ maxWidth: '1200px', margin: '0 auto', padding: '3rem 2rem' }}>
        
        {/* Categories */}
        <div style={{ display: 'flex', gap: '0.75rem', overflowX: 'auto', paddingBottom: '1rem', marginBottom: '2rem', scrollbarWidth: 'none' }}>
          {categories.map((cat, idx) => (
            <button
              key={idx}
              onClick={() => setActiveCategory(cat)}
              style={{
                padding: '0.5rem 1.25rem',
                borderRadius: 'var(--radius-full)',
                fontWeight: 500,
                fontSize: '0.875rem',
                border: '1px solid',
                borderColor: activeCategory === cat ? 'var(--accent)' : 'var(--border)',
                backgroundColor: activeCategory === cat ? 'var(--accent)' : 'transparent',
                color: activeCategory === cat ? '#fff' : 'var(--foreground)',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                whiteSpace: 'nowrap'
              }}
            >
              {cat}
            </button>
          ))}
          <Button variant="outline" size="sm" style={{ marginLeft: 'auto', borderRadius: 'var(--radius-full)' }}>
            <Filter size={16} style={{ marginRight: '6px' }} /> Filters
          </Button>
        </div>

        {/* Project Grid */}
        {loading ? (
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '4rem' }}>
            <Loader size={32} className="spin" style={{ color: 'var(--accent)' }} />
          </div>
        ) : error ? (
          <div style={{ textAlign: 'center', padding: '4rem 2rem', backgroundColor: 'rgba(255, 61, 113, 0.1)', color: '#ff3d71', borderRadius: 'var(--radius-lg)', border: '1px dashed #ff3d71' }}>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Oops!</h3>
            <p>{error}</p>
          </div>
        ) : filteredProjects.length > 0 ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '2rem' }}>
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <Card className="card-premium" style={{ height: '100%', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
                  <div style={{ position: 'relative', height: '180px', overflow: 'hidden', backgroundColor: 'var(--muted-bg)' }}>
                    <Link to={`/project/${project.id}`} style={{ display: 'block', height: '100%' }}>
                      <img src={project.image} alt={project.title} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.3s ease' }} />
                    </Link>
                    <div style={{ position: 'absolute', top: '12px', right: '12px', backgroundColor: 'rgba(0,0,0,0.7)', color: '#fff', padding: '4px 8px', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <Star size={12} fill="#ffc107" color="#ffc107" /> {project.rating}
                    </div>
                    <WishlistButton 
                      projectId={project.id} 
                      style={{ position: 'absolute', top: '12px', left: '12px' }} 
                    />
                  </div>
                  <CardContent style={{ padding: '1.5rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                    <div style={{ fontSize: '0.75rem', color: 'var(--accent)', fontWeight: 600, marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                      {project.category}
                    </div>
                    <Link to={`/project/${project.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                      <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', lineHeight: 1.3 }}>{project.title}</h3>
                    </Link>
                    <div style={{ color: 'var(--muted)', fontSize: '0.875rem', marginBottom: '1rem' }}>
                      By {project.publisher}
                    </div>
                    
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.5rem' }}>
                      {project.tech.map((t, i) => (
                        <span key={i} style={{ fontSize: '0.75rem', padding: '2px 8px', backgroundColor: 'var(--border)', borderRadius: '4px', color: 'var(--foreground)' }}>
                          {t}
                        </span>
                      ))}
                    </div>

                    <div style={{ marginTop: 'auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '1rem', borderTop: '1px solid var(--border)' }}>
                      <div style={{ fontSize: '1.25rem', fontWeight: 700 }}>
                        ${parseFloat(project.price).toFixed(2)}
                      </div>
                      <Link to={`/project/${project.id}`} style={{ textDecoration: 'none' }}>
                        <Button variant="primary" size="sm" style={{ borderRadius: 'var(--radius-full)' }}>
                          View Details <ExternalLink size={14} style={{ marginLeft: '6px' }} />
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '4rem 2rem', backgroundColor: 'var(--surface)', borderRadius: 'var(--radius-lg)', border: '1px dashed var(--border)' }}>
            <Code size={48} color="var(--muted)" style={{ margin: '0 auto 1rem' }} />
            <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>No projects found</h3>
            <p style={{ color: 'var(--muted)' }}>Check back later! Publishers are working hard on new projects.</p>
            {searchQuery && (
              <Button variant="outline" style={{ marginTop: '1.5rem' }} onClick={() => {setSearchQuery(''); setActiveCategory('All');}}>
                Clear Filters
              </Button>
            )}
          </div>
        )}
      </section>
    </div>
  );
};

export default AllProjects;
