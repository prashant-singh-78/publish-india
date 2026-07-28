import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Star, Shield, Zap, Code, ChevronRight, CheckCircle, Package } from 'lucide-react';
import Button from '../../components/ui/Button';
import Card, { CardContent } from '../../components/ui/Card';
import SEO from '../../components/ui/SEO';
import { get } from '../../utils/apiClient';
import WishlistButton from '../../components/marketplace/WishlistButton';
import { useWishlist } from '../../hooks/useWishlist';

const ProjectDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProject = async () => {
      try {
        setLoading(true);
        // Fetch real data from the backend using apiClient
        const data = await get(`/marketplace/public/projects/${id}/`, { requireAuth: false });
        
        // Map the backend data format to the expected frontend format
        setProject({
          id: data.id,
          title: data.title,
          short_description: data.short_description,
          description: data.detailed_description,
          price: parseFloat(data.price),
          currency: data.currency,
          publisher: { 
            name: data.publisher_details ? data.publisher_details.name : 'Unknown Publisher', 
            rating: 5.0 
          },
          category: { name: data.category_details ? data.category_details.name : 'Uncategorized' },
          rating: 5.0, // Hardcoded for now until review system is active
          reviews_count: 0,
          sales_count: 0,
          technologies: data.technologies_details ? data.technologies_details.map(t => t.name) : [],
          last_updated: new Date(data.updated_at).toLocaleDateString(),
          image: data.media_details?.thumbnail_url || 'https://picsum.photos/seed/detail/1200/600'
        });
      } catch (err) {
        setError('Failed to load project details.');
      } finally {
        setLoading(false);
      }
    };

    fetchProject();
  }, [id]);

  if (loading) return <div style={{ display: 'flex', justifyContent: 'center', padding: '10rem 2rem', color: 'var(--muted)' }}>Loading project...</div>;
  if (error) return <div style={{ textAlign: 'center', padding: '10rem 2rem', color: '#ff3d71' }}>{error}</div>;
  if (!project) return null;

  return (
    <div style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
      <SEO 
        title={`${project.title} - Publish India`} 
        description={project.short_description}
        type="product"
        image={project.image}
        schema={{
          "@context": "https://schema.org/",
          "@type": "Product",
          "name": project.title,
          "image": project.image,
          "description": project.short_description,
          "brand": {
            "@type": "Brand",
            "name": project.publisher.name
          },
          "offers": {
            "@type": "Offer",
            "url": window.location.href,
            "priceCurrency": project.currency,
            "price": project.price,
            "availability": "https://schema.org/InStock",
            "seller": {
              "@type": "Organization",
              "name": "Publish India"
            }
          },
          "aggregateRating": {
            "@type": "AggregateRating",
            "ratingValue": project.rating,
            "reviewCount": project.reviews_count > 0 ? project.reviews_count : 1
          }
        }}
      />
      
      {/* Breadcrumbs */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--muted)', fontSize: '0.875rem', marginBottom: '2rem' }}>
        <Link to="/" style={{ color: 'var(--muted)' }}>Home</Link>
        <ChevronRight size={14} />
        <span>{project.category.name}</span>
        <ChevronRight size={14} />
        <span style={{ color: 'var(--foreground)' }}>{project.title}</span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '3rem' }}>
        {/* Left Column: Details */}
        <div>
          <div style={{ 
            width: '100%', height: '400px', backgroundColor: 'var(--muted-bg)', 
            borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)', marginBottom: '2rem', 
            backgroundImage: project.image ? `url(${project.image})` : 'none',
            backgroundSize: 'cover', backgroundPosition: 'center'
          }}>
          </div>
          
          <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>{project.title}</h1>
          <p style={{ fontSize: '1.25rem', color: 'var(--muted)', marginBottom: '2rem' }}>
            {project.short_description}
          </p>

          <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '3rem', flexWrap: 'wrap' }}>
            {project.technologies.map(tech => (
              <span key={tech} className="badge badge-outline" style={{ padding: '0.5rem 1rem' }}>{tech}</span>
            ))}
          </div>

          <div style={{ borderTop: '1px solid var(--border)', paddingTop: '3rem' }}>
            <h2 style={{ marginBottom: '1.5rem' }}>Documentation & Overview</h2>
            <div style={{ backgroundColor: 'var(--surface)', padding: '2rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', fontFamily: 'monospace', whiteSpace: 'pre-wrap' }}>
               {project.description}
            </div>
          </div>
        </div>

        {/* Right Column: Checkout Card */}
        <div>
          <Card className="card-premium" style={{ position: 'sticky', top: '100px' }}>
            <CardContent style={{ padding: '2rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
                <h2 style={{ fontSize: '2.5rem', margin: 0 }}>
                  ${project.price.toFixed(2)}
                </h2>
              </div>
              
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2rem', color: 'var(--foreground)' }}>
                <Star fill="currentColor" size={20} />
                <span style={{ fontWeight: 600, fontSize: '1.125rem' }}>{project.rating}</span>
                <span style={{ color: 'var(--muted)' }}>({project.reviews_count} reviews)</span>
              </div>

              <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 2rem 0', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <li style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <CheckCircle size={18} color="var(--accent)" />
                  <span>Full Source Code Access</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <Shield size={18} color="var(--accent)" />
                  <span>Secure Payments via Razorpay</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <Zap size={18} color="var(--accent)" />
                  <span>Instant Download</span>
                </li>
              </ul>

              <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
                <Button 
                  variant="primary" 
                  size="lg" 
                  style={{ flex: 1 }}
                  onClick={() => navigate(`/checkout/${project.id}`)}
                >
                  Buy Now
                </Button>
                <WishlistButton 
                  projectId={project.id} 
                  style={{ width: '48px', height: '48px', borderRadius: 'var(--radius-md)' }} 
                />
              </div>
              <p style={{ textAlign: 'center', fontSize: '0.875rem', color: 'var(--muted)', margin: 0 }}>
                Includes perpetual license & future updates.
              </p>

              <div style={{ borderTop: '1px solid var(--border)', margin: '2rem 0', paddingTop: '2rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div style={{ 
                    width: '48px', height: '48px', borderRadius: '50%',
                    backgroundImage: 'url(https://i.pravatar.cc/150?img=11)',
                    backgroundSize: 'cover' 
                  }}></div>
                  <div>
                    <div style={{ fontWeight: 600 }}>{project.publisher.name}</div>
                    <div style={{ fontSize: '0.875rem', color: 'var(--muted)' }}>Publisher</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetails;
