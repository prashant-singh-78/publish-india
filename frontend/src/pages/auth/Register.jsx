import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowRight, Code, ShoppingBag } from 'lucide-react';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import Input from '../../components/ui/Input';
import SEO from '../../components/ui/SEO';
import { post } from '../../utils/apiClient';

const Register = () => {
  const [searchParams] = useSearchParams();
  const [role, setRole] = useState('Client'); // Client or Publisher
  
  useEffect(() => {
    const urlRole = searchParams.get('role');
    if (urlRole && urlRole.toLowerCase() === 'publisher') {
      setRole('Publisher');
    }
  }, [searchParams]);

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const payload = {
      full_name: `${formData.firstName} ${formData.lastName}`.trim(),
      email: formData.email,
      password: formData.password,
      confirm_password: formData.password, // Backend requires this
      role: role // In case the backend is updated to accept it
    };

    try {
      // Call the real backend register endpoint
      await post('/auth/register/', payload, { requireAuth: false });
      
      // Show success message
      setSuccess(true);
      
      // Navigate to login after 2 seconds
      setTimeout(() => {
        navigate('/login');
      }, 2000);
      
    } catch (err) {
      console.error(err);
      if (err.data) {
        // Try to extract the first error message from the response data
        const firstErrorKey = Object.keys(err.data)[0];
        if (firstErrorKey && Array.isArray(err.data[firstErrorKey])) {
          setError(`${firstErrorKey}: ${err.data[firstErrorKey][0]}`);
        } else if (err.data.non_field_errors) {
          setError(err.data.non_field_errors[0]);
        } else {
          setError(err.message || 'Registration failed. Please try again.');
        }
      } else {
        setError('An unexpected error occurred. Please try again later.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', padding: '2rem', backgroundColor: 'var(--muted-bg)' }}>
      <SEO title="Create Account - Publish India" />
      
      <Link to="/" style={{ fontSize: '1.5rem', fontWeight: 800, textDecoration: 'none', color: 'var(--foreground)', marginBottom: '2rem' }}>
        Publish<span style={{ color: 'var(--accent)' }}>India</span>
      </Link>

      <Card className="card-premium" style={{ maxWidth: '500px', width: '100%', padding: '2rem' }}>
        <h1 style={{ fontSize: '1.5rem', textAlign: 'center', marginBottom: '0.5rem' }}>Create an account</h1>
        <p style={{ textAlign: 'center', color: 'var(--muted)', fontSize: '0.875rem', marginBottom: '2rem' }}>Join the fastest growing digital marketplace</p>

        {error && (
          <div style={{ padding: '0.75rem', backgroundColor: 'rgba(255, 61, 113, 0.1)', color: '#ff3d71', borderRadius: 'var(--radius-sm)', marginBottom: '1.5rem', fontSize: '0.875rem', textAlign: 'center' }}>
            {error}
          </div>
        )}

        {success && (
          <div style={{ padding: '0.75rem', backgroundColor: 'rgba(0, 200, 83, 0.1)', color: '#00c853', borderRadius: 'var(--radius-sm)', marginBottom: '1.5rem', fontSize: '0.875rem', textAlign: 'center' }}>
            Registration successful! Redirecting to login...
          </div>
        )}

        {/* Role Selector */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '2rem' }}>
          <div 
            onClick={() => setRole('Client')}
            style={{ 
              border: `2px solid ${role === 'Client' ? 'var(--foreground)' : 'var(--border)'}`,
              borderRadius: 'var(--radius-md)', padding: '1rem', cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem',
              backgroundColor: role === 'Client' ? 'var(--surface-hover)' : 'transparent', transition: 'all 0.2s'
            }}>
            <ShoppingBag size={24} color={role === 'Client' ? 'var(--foreground)' : 'var(--muted)'} />
            <div style={{ fontWeight: 600, color: role === 'Client' ? 'var(--foreground)' : 'var(--muted)' }}>Buyer</div>
          </div>
          
          <div 
            onClick={() => setRole('Publisher')}
            style={{ 
              border: `2px solid ${role === 'Publisher' ? 'var(--foreground)' : 'var(--border)'}`,
              borderRadius: 'var(--radius-md)', padding: '1rem', cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem',
              backgroundColor: role === 'Publisher' ? 'var(--surface-hover)' : 'transparent', transition: 'all 0.2s'
            }}>
            <Code size={24} color={role === 'Publisher' ? 'var(--foreground)' : 'var(--muted)'} />
            <div style={{ fontWeight: 600, color: role === 'Publisher' ? 'var(--foreground)' : 'var(--muted)' }}>Publisher</div>
          </div>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, marginBottom: '0.5rem' }}>First Name</label>
              <Input type="text" name="firstName" placeholder="John" value={formData.firstName} onChange={handleChange} required />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, marginBottom: '0.5rem' }}>Last Name</label>
              <Input type="text" name="lastName" placeholder="Doe" value={formData.lastName} onChange={handleChange} required />
            </div>
          </div>
          
          <div>
            <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, marginBottom: '0.5rem' }}>Email</label>
            <Input type="email" name="email" placeholder="you@example.com" value={formData.email} onChange={handleChange} required />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, marginBottom: '0.5rem' }}>Password</label>
            <Input type="password" name="password" placeholder="••••••••" value={formData.password} onChange={handleChange} required />
          </div>

          <Button type="submit" variant="primary" size="lg" style={{ width: '100%', marginTop: '0.5rem' }} disabled={loading || success}>
            {loading ? 'Creating account...' : <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>Sign Up <ArrowRight size={16} /></span>}
          </Button>
        </form>

      </Card>
      
      <p style={{ marginTop: '2rem', fontSize: '0.875rem', color: 'var(--muted)' }}>
        Already have an account? <Link to="/login" style={{ color: 'var(--foreground)', fontWeight: 600 }}>Sign in</Link>
      </p>
    </div>
  );
};

export default Register;
