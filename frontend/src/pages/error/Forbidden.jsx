import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../../components/ui/Button';
import SEO from '../../components/ui/SEO';

const Forbidden = () => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100vh', textAlign: 'center', padding: '2rem' }}>
      <SEO title="403 - Forbidden" />
      <h1 style={{ fontSize: '8rem', fontWeight: 900, margin: 0, color: '#ffab00' }}>
        403
      </h1>
      <h2 style={{ fontSize: '2rem', marginBottom: '1rem', marginTop: 0 }}>Access Denied</h2>
      <p style={{ color: 'var(--muted)', maxWidth: '400px', marginBottom: '2rem' }}>
        You don't have permission to access this resource. Please log in with an appropriate account.
      </p>
      <Link to="/login" style={{ textDecoration: 'none' }}>
        <Button size="lg">Go to Login</Button>
      </Link>
    </div>
  );
};

export default Forbidden;
