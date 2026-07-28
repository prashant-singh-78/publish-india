import React from 'react';
import { Heart } from 'lucide-react';
import { useWishlist } from '../../hooks/useWishlist';

const WishlistButton = ({ projectId, className = '', style = {} }) => {
  const { toggleWishlist, isWishlisted } = useWishlist();
  const wishlisted = isWishlisted(projectId);

  return (
    <button 
      className={`btn btn-ghost ${className}`}
      style={{ 
        padding: '0.5rem', 
        backgroundColor: 'var(--surface)', 
        borderRadius: '50%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
        border: '1px solid var(--border)',
        ...style 
      }}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleWishlist(projectId);
      }}
    >
      <Heart 
        size={18} 
        fill={wishlisted ? 'var(--danger)' : 'none'} 
        color={wishlisted ? 'var(--danger)' : 'currentColor'} 
      />
    </button>
  );
};

export default WishlistButton;
