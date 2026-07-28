import React, { useState, useEffect } from 'react';
import { Star, Filter, Heart, Search as SearchIcon } from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import { get } from '../../utils/apiClient';
import SEO from '../../components/ui/SEO';

const Search = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  
  // Local state for the input field
  const [searchInput, setSearchInput] = useState(initialQuery);
  // Store the active search query that the API uses
  const activeSearch = searchParams.get('q') || '';
  const [priceRange, setPriceRange] = useState(200);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        setLoading(true);
        // Build query string
        const params = new URLSearchParams();
        params.append('max_price', priceRange);
        if (activeSearch) {
          params.append('search', activeSearch);
        }
        
        const data = await get(`/marketplace/public/projects/?${params.toString()}`, { requireAuth: false });
        const projects = Array.isArray(data) ? data : (data.results || []);
        
        const formatted = projects.map(p => ({
          id: p.id,
          title: p.title,
          publisher: p.publisher_details ? p.publisher_details.name : 'Publisher',
          price: `$${parseFloat(p.price).toFixed(2)}`,
          rating: 5.0,
          category: p.category_details ? p.category_details.name : 'Misc',
          image: p.media_details?.thumbnail_url || `https://picsum.photos/seed/${p.id}/600/400`
        }));
        setResults(formatted);
      } catch (err) {
        console.error("Failed to load search results", err);
      } finally {
        setLoading(false);
      }
    };
    
    fetchProjects();
  }, [priceRange, activeSearch]);

  return (
    <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '8rem 2rem 4rem', display: 'flex', gap: '2rem', alignItems: 'flex-start' }}>
      <SEO 
        title={activeSearch ? `Search results for "${activeSearch}" - Publish India` : "Search Premium Assets - Publish India"} 
        description="Search through thousands of premium SaaS templates, REST APIs, UI kits, and source codes."
      />
      
      {/* Sidebar Filters */}
      <div style={{ width: '280px', position: 'sticky', top: '90px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem', fontWeight: 600 }}>
          <Filter size={18} /> Filters
        </div>
        
        <div className="card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          
          <div>
            <h4 style={{ fontSize: '0.875rem', marginBottom: '1rem' }}>Category</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.875rem' }}>
              <label style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}><input type="checkbox" /> Templates</label>
              <label style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}><input type="checkbox" /> APIs</label>
              <label style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}><input type="checkbox" /> UI Kits</label>
            </div>
          </div>

          <div>
            <h4 style={{ fontSize: '0.875rem', marginBottom: '1rem' }}>Price Range: Under ${priceRange}</h4>
            <input 
              type="range" 
              min="0" max="200" 
              value={priceRange} 
              onChange={(e) => setPriceRange(e.target.value)}
              style={{ width: '100%' }}
            />
          </div>
        </div>
      </div>

      {/* Main Results */}
      <div style={{ flex: 1 }}>
        
        {/* Dedicated Page Search Bar */}
        <div style={{ 
          marginBottom: '2rem', 
          display: 'flex', 
          gap: '0.75rem', 
          backgroundColor: 'var(--surface)', 
          padding: '0.5rem', 
          borderRadius: 'var(--radius-full)', 
          border: '1px solid var(--border)',
          boxShadow: '0 4px 20px rgba(0,0,0,0.2)',
          position: 'relative',
          overflow: 'hidden'
        }}>
          {/* Subtle gradient background effect */}
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(90deg, rgba(255,255,255,0.02) 0%, rgba(255,255,255,0) 100%)', pointerEvents: 'none' }} />
          
          <div style={{ position: 'relative', flex: 1, display: 'flex', alignItems: 'center' }}>
            <SearchIcon size={18} color="var(--muted)" style={{ position: 'absolute', left: '1rem' }} />
            <input 
              type="text" 
              placeholder="Search for premium templates, APIs, plugins..." 
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  setSearchParams(searchInput ? { q: searchInput } : {});
                }
              }}
              style={{ 
                width: '100%', 
                padding: '0.6rem 1rem 0.6rem 3rem', 
                fontSize: '0.95rem', 
                borderRadius: 'var(--radius-full)', 
                border: 'none',
                backgroundColor: 'transparent',
                color: 'var(--foreground)',
                outline: 'none',
              }}
            />
          </div>
          <button 
            className="btn btn-primary" 
            onClick={() => setSearchParams(searchInput ? { q: searchInput } : {})}
            style={{ 
              padding: '0 2rem', 
              fontSize: '0.95rem', 
              fontWeight: 600,
              borderRadius: 'var(--radius-full)',
              boxShadow: '0 2px 10px rgba(var(--accent-rgb), 0.2)'
            }}
          >
            Search Assets
          </button>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h2 style={{ fontSize: '1.5rem', margin: 0 }}>
            {activeSearch ? `Results for "${activeSearch}"` : 'All Projects'}
          </h2>
          <select style={{ padding: '0.5rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border)', backgroundColor: 'var(--surface)' }}>
            <option>Sort by: Trending</option>
            <option>Sort by: Price (Low to High)</option>
            <option>Sort by: Price (High to Low)</option>
          </select>
        </div>

        {loading ? (
          <div style={{ padding: '5rem', textAlign: 'center', color: 'var(--muted)' }}>
            <div className="spinner" style={{ margin: '0 auto 1rem', width: '40px', height: '40px', border: '3px solid var(--border)', borderTopColor: 'var(--accent)', borderRadius: '50%', animation: 'spin 1s linear infinite' }} />
            Loading premium projects...
          </div>
        ) : results.length === 0 ? (
          <div style={{ padding: '8rem 2rem', textAlign: 'center', backgroundColor: 'var(--surface)', borderRadius: 'var(--radius-lg)', border: '1px dashed var(--border)' }}>
            <div style={{ marginBottom: '1.5rem' }}>
              <span style={{ fontSize: '3rem' }}>🔍</span>
            </div>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem', fontWeight: 700 }}>No exact matches found</h3>
            <p style={{ color: 'var(--muted)', maxWidth: '400px', margin: '0 auto' }}>
              We couldn't find any projects matching your search criteria. Try using broader keywords or clearing your filters.
            </p>
            <button 
              className="btn btn-primary" 
              style={{ marginTop: '2rem' }}
              onClick={() => {
                setSearchParams({});
                setPriceRange(200);
              }}
            >
              Clear All Filters
            </button>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.5rem' }}>
            {results.map(project => (
              <Link to={`/project/${project.id}`} key={project.id} style={{ textDecoration: 'none', color: 'inherit' }}>
                <div className="card card-hover" style={{ padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column', height: '100%' }}>
                  <div style={{ 
                    height: '180px', 
                    backgroundColor: 'var(--muted-bg)', 
                    position: 'relative',
                    backgroundImage: project.image ? `url(${project.image})` : 'none',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center'
                  }}>
                    <button style={{ position: 'absolute', top: '10px', right: '10px', backgroundColor: 'var(--surface)', padding: '0.5rem', borderRadius: '50%', border: '1px solid var(--border)', color: 'var(--muted)', cursor: 'pointer' }} onClick={(e) => { e.preventDefault(); }}>
                      <Heart size={16} />
                    </button>
                  </div>
                  <div style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', flex: 1 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                      <h3 style={{ fontSize: '1rem', margin: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{project.title}</h3>
                      <span style={{ fontWeight: 600 }}>{project.price}</span>
                    </div>
                    <p style={{ fontSize: '0.75rem', color: 'var(--muted)', marginBottom: '1rem', flex: 1 }}>
                      by {project.publisher}
                    </p>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.75rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                        <Star size={14} fill="#ffab00" color="#ffab00" />
                        <span style={{ fontWeight: 500 }}>{project.rating}</span>
                      </div>
                      <span className="badge badge-neutral">{project.category}</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Search;
