import React from 'react';
import { Star, MessageSquare } from 'lucide-react';

const Reviews = () => {
  const reviews = [
    { id: 1, project: 'React Admin Template', client: 'johndoe', rating: 5, date: '2 days ago', comment: 'Absolutely brilliant code structure. Saved me weeks of work.' },
    { id: 2, project: 'SaaS Boilerplate', client: 'techstartup', rating: 4, date: '1 week ago', comment: 'Great starting point, but documentation could be a bit more detailed regarding the Docker setup.' },
    { id: 3, project: 'E-commerce API', client: 'dev_alex', rating: 5, date: '2 weeks ago', comment: 'Very clean API endpoints. Easy to integrate with my frontend.' }
  ];

  const renderStars = (rating) => {
    return (
      <div style={{ display: 'flex', gap: '2px', color: '#ffab00' }}>
        {[1, 2, 3, 4, 5].map(star => (
          <Star key={star} size={14} fill={star <= rating ? '#ffab00' : 'none'} opacity={star <= rating ? 1 : 0.3} />
        ))}
      </div>
    );
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <div>
        <h1>Customer Reviews</h1>
        <p>Monitor customer feedback and ratings across your published projects.</p>
      </div>

      <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '2rem', padding: '2rem' }}>
        <div style={{ textAlign: 'center', paddingRight: '2rem', borderRight: '1px solid var(--border)' }}>
          <div style={{ fontSize: '3rem', fontWeight: '700' }}>4.8</div>
          {renderStars(5)}
          <div style={{ fontSize: '0.75rem', color: 'var(--muted)', marginTop: '0.5rem' }}>Average Rating</div>
        </div>
        <div style={{ flex: 1 }}>
          <h3 style={{ fontSize: '1rem', marginBottom: '0.5rem' }}>Keep up the great work!</h3>
          <p style={{ margin: 0, fontSize: '0.875rem' }}>Your projects rank in the top 10% of all publishers on the platform for code quality and support.</p>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {reviews.map(review => (
          <div key={review.id} className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <div style={{ fontWeight: '600' }}>@{review.client}</div>
                  <span style={{ color: 'var(--muted)', fontSize: '0.75rem' }}>• {review.date}</span>
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--muted)', marginTop: '0.25rem' }}>on {review.project}</div>
              </div>
              <div>{renderStars(review.rating)}</div>
            </div>
            
            <div style={{ backgroundColor: 'var(--background)', padding: '1rem', borderRadius: 'var(--radius-sm)', fontSize: '0.875rem', display: 'flex', gap: '1rem' }}>
              <MessageSquare size={16} color="var(--muted)" style={{ flexShrink: 0, marginTop: '2px' }} />
              <div>"{review.comment}"</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Reviews;
