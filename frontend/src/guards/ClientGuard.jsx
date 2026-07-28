import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ClientGuard = ({ children }) => {
  const { isAuthenticated, user, isLoading } = useAuth();

  if (isLoading) return null;

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (user?.role?.name !== 'Client' && user?.role?.name !== 'Admin') {
    return <Navigate to="/403" replace />;
  }
  
  return children;
};

export default ClientGuard;
