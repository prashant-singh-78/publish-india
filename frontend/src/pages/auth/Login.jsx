import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import Input from '../../components/ui/Input';
import SEO from '../../components/ui/SEO';
import { useAuth } from '../../context/AuthContext';
import { post } from '../../utils/apiClient';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // Call the real backend login endpoint
      const response = await post('/auth/login/', { email, password }, { requireAuth: false });
      
      // The backend returns access_token, refresh_token, and user info
      const { access, refresh, user } = response;
      
      // Store tokens and user state
      login(user, access, refresh);
      
      // Redirect based on user role/status
      if (user?.is_superuser || user?.is_staff) {
        navigate('/admin');
      } else if (user?.role?.name === 'Publisher' || user?.role === 'Publisher') {
        navigate('/publisher');
      } else {
        navigate('/client');
      }
      
    } catch (err) {
      console.error(err);
      if (err.data && err.data.non_field_errors) {
        setError(err.data.non_field_errors[0]);
      } else {
        setError('Invalid email or password. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', padding: '2rem', backgroundColor: 'var(--muted-bg)' }}>
      <SEO title="Login - Publish India" />
      
      <Link to="/" style={{ fontSize: '1.5rem', fontWeight: 800, textDecoration: 'none', color: 'var(--foreground)', marginBottom: '2rem' }}>
        Publish<span style={{ color: 'var(--accent)' }}>India</span>
      </Link>

      <Card className="card-premium" style={{ maxWidth: '400px', width: '100%', padding: '2rem' }}>
        <h1 style={{ fontSize: '1.5rem', textAlign: 'center', marginBottom: '0.5rem' }}>Welcome back</h1>
        <p style={{ textAlign: 'center', color: 'var(--muted)', fontSize: '0.875rem', marginBottom: '2rem' }}>Enter your credentials to access your account</p>

        {error && (
          <div style={{ padding: '0.75rem', backgroundColor: 'rgba(255, 61, 113, 0.1)', color: '#ff3d71', borderRadius: 'var(--radius-sm)', marginBottom: '1.5rem', fontSize: '0.875rem', textAlign: 'center' }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, marginBottom: '0.5rem' }}>Email</label>
            <Input 
              type="email" 
              placeholder="you@example.com" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
              <label style={{ fontSize: '0.875rem', fontWeight: 500 }}>Password</label>
              <Link to="/forgot-password" style={{ color: 'var(--accent)', textDecoration: 'none', fontSize: '0.875rem' }}>
                Forgot password?
              </Link>
            </div>
            <Input 
              type="password" 
              placeholder="••••••••" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <Button type="submit" variant="primary" size="lg" style={{ width: '100%', marginTop: '0.5rem' }} disabled={loading}>
            {loading ? 'Signing in...' : <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>Sign In <ArrowRight size={16} /></span>}
          </Button>
        </form>

      </Card>
      
      <p style={{ marginTop: '2rem', fontSize: '0.875rem', color: 'var(--muted)' }}>
        Don't have an account? <Link to="/register" style={{ color: 'var(--foreground)', fontWeight: 600 }}>Sign up</Link>
      </p>
    </div>
  );
};

export default Login;
