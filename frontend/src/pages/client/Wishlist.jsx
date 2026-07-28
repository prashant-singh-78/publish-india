import React from 'react';
import { Heart, Trash2, ArrowRight } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useWishlist } from '../../hooks/useWishlist';
import Button from '../../components/ui/Button';

const Wishlist = () => {
  const { wishlist, loading, toggleWishlist } = useWishlist();
  const navigate = useNavigate();

  if (loading) {
    return <div style={{ textAlign: 'center', padding: '4rem' }}>Loading wishlist...</div>;
  }

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '4rem 2rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
        <Heart fill="var(--danger)" color="var(--danger)" size={28} />
        <h1 style={{ margin: 0 }}>My Wishlist</h1>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {wishlist.map(item => {
          const project = item.project_details;
          if (!project) return null;
          
          return (
            <div key={item.id} className="card" style={{ display: 'flex', alignItems: 'center', gap: '2rem', padding: '1rem' }}>
              <Link to={`/project/${project.id}`}>
                <div style={{ width: '120px', height: '80px', backgroundColor: 'var(--border)', borderRadius: 'var(--radius-sm)', backgroundImage: `url(${project.media?.thumbnail_url || 'https://picsum.photos/seed/'+project.id+'/120/80'})`, backgroundSize: 'cover' }}></div>
              </Link>
              
              <div style={{ flex: 1 }}>
                <Link to={`/project/${project.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                  <h3 style={{ fontSize: '1.125rem', marginBottom: '0.25rem' }}>{project.title}</h3>
                </Link>
                <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--muted)' }}>by {project.publisher?.name || 'Unknown'}</p>
              </div>
              
              <div style={{ fontWeight: 600, fontSize: '1.125rem' }}>
                ${parseFloat(project.price).toFixed(2)}
              </div>
              
              <div style={{ display: 'flex', gap: '1rem' }}>
                <Button variant="primary" onClick={() => navigate(`/checkout/${project.id}`)}>Buy Now</Button>
                <button className="icon-btn" style={{ color: 'var(--danger)' }} onClick={() => toggleWishlist(project.id)}><Trash2 size={20} /></button>
              </div>
            </div>
          );
        })}
        
        {wishlist.length === 0 && (
          <div style={{ textAlign: 'center', padding: '4rem 0', color: 'var(--muted)' }}>
            <Heart size={48} style={{ margin: '0 auto 1rem', opacity: 0.2 }} />
            <h3>Your wishlist is empty</h3>
            <p>Save items you like and they will appear here.</p>
            <Link to="/search" className="btn btn-primary" style={{ marginTop: '1rem', display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
              Browse Marketplace <ArrowRight size={16} />
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default Wishlist;
