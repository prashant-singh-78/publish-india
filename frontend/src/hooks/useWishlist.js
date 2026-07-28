import { useState, useEffect } from 'react';
import { get, post } from '../utils/apiClient';
import { useAuth } from '../context/AuthContext';

export const useWishlist = () => {
  const { isAuthenticated } = useAuth();
  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isAuthenticated) {
      fetchWishlist();
    } else {
      setWishlist([]);
    }
  }, [isAuthenticated]);

  const fetchWishlist = async () => {
    try {
      setLoading(true);
      const data = await get('/marketplace/wishlist/');
      setWishlist(Array.isArray(data) ? data : (data.results || []));
    } catch (err) {
      console.error("Failed to fetch wishlist", err);
    } finally {
      setLoading(false);
    }
  };

  const toggleWishlist = async (projectId) => {
    if (!isAuthenticated) return false;
    
    try {
      const response = await post('/marketplace/wishlist/toggle/', { project_id: projectId });
      
      if (response.status === 'added') {
        // We could just refetch, but let's just add a dummy item for fast UI
        setWishlist([...wishlist, { project: projectId }]);
        return true;
      } else if (response.status === 'removed') {
        setWishlist(wishlist.filter(item => item.project !== projectId));
        return false;
      }
    } catch (err) {
      console.error("Failed to toggle wishlist", err);
    }
  };

  const isWishlisted = (projectId) => {
    return wishlist.some(item => item.project === projectId);
  };

  return { wishlist, loading, toggleWishlist, isWishlisted, fetchWishlist };
};
