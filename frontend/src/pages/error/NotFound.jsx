import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../../components/ui/Button';
import SEO from '../../components/ui/SEO';

const NotFound = () => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100vh', textAlign: 'center', padding: '2rem' }}>
      <SEO title="404 - Page Not Found" />
      <h1 style={{ fontSize: '8rem', fontWeight: 900, margin: 0, background: 'linear-gradient(to right, var(--foreground), var(--muted))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
        404
      </h1>
      <h2 style={{ fontSize: '2rem', marginBottom: '1rem', marginTop: 0 }}>Page not found</h2>
      <p style={{ color: 'var(--muted)', maxWidth: '400px', marginBottom: '2rem' }}>
        The page you are looking for doesn't exist or has been moved.
      </p>
      <Link to="/" style={{ textDecoration: 'none' }}>
        <Button size="lg">Go back home</Button>
      </Link>
    </div>
  );
};

export default NotFound;
