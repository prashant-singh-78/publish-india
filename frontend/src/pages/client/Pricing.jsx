import React from 'react';
import { CheckCircle } from 'lucide-react';
import SEO from '../../components/ui/SEO';
import Button from '../../components/ui/Button';
import Card, { CardContent } from '../../components/ui/Card';
import { useNavigate } from 'react-router-dom';

const Pricing = () => {
  const navigate = useNavigate();

  return (
    <div style={{ padding: '4rem 2rem', maxWidth: '1200px', margin: '0 auto', minHeight: '80vh' }}>
      <SEO title="Pricing - Publish India" />
      
      <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>Simple, transparent pricing.</h1>
        <p style={{ fontSize: '1.25rem', color: 'var(--muted)' }}>Start buying for free. Sell with industry-low commission rates.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', maxWidth: '800px', margin: '0 auto', gap: '3rem' }}>
        <Card>
          <CardContent style={{ padding: '2.5rem 2rem', display: 'flex', flexDirection: 'column', height: '100%' }}>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Client / Buyer</h3>
            <div style={{ fontSize: '2.5rem', fontWeight: 800, margin: '1rem 0 2rem' }}>$0<span style={{ fontSize: '1rem', color: 'var(--muted)', fontWeight: 400 }}>/mo</span></div>
            <p style={{ marginBottom: '2rem', color: 'var(--muted)', fontSize: '0.9rem' }}>Perfect for developers looking to buy assets and source code.</p>
            
            <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 2rem 0', display: 'flex', flexDirection: 'column', gap: '1rem', fontSize: '0.9rem' }}>
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}><CheckCircle size={18} color="var(--accent)" /> Access to all public assets</li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}><CheckCircle size={18} color="var(--accent)" /> Secure Checkout via Razorpay</li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}><CheckCircle size={18} color="var(--accent)" /> Lifetime License Management</li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}><CheckCircle size={18} color="var(--accent)" /> Community Support</li>
            </ul>
            
            <Button variant="outline" size="lg" style={{ width: '100%', marginTop: 'auto' }} onClick={() => navigate('/register?role=client')}>Create Free Account</Button>
          </CardContent>
        </Card>
        
        <Card className="card-premium" style={{ borderColor: 'var(--accent)' }}>
          <CardContent style={{ padding: '2.5rem 2rem', display: 'flex', flexDirection: 'column', height: '100%', position: 'relative' }}>
            <div className="badge badge-success" style={{ position: 'absolute', top: '1.5rem', right: '1.5rem', fontSize: '0.65rem' }}>Most Popular</div>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Publisher</h3>
            <div style={{ fontSize: '2.5rem', fontWeight: 800, margin: '1rem 0 2rem' }}>20%<span style={{ fontSize: '1rem', color: 'var(--muted)', fontWeight: 400 }}> flat fee</span></div>
            <p style={{ marginBottom: '2rem', color: 'var(--muted)', fontSize: '0.9rem' }}>For creators looking to sell their work to a global audience.</p>
            
            <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 2rem 0', display: 'flex', flexDirection: 'column', gap: '1rem', fontSize: '0.9rem' }}>
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}><CheckCircle size={18} color="var(--accent)" /> Unlimited Project Uploads</li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}><CheckCircle size={18} color="var(--accent)" /> Advanced Sales Analytics</li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}><CheckCircle size={18} color="var(--accent)" /> Automated Payouts</li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}><CheckCircle size={18} color="var(--accent)" /> Priority Support</li>
            </ul>
            
            <Button variant="primary" size="lg" style={{ width: '100%', marginTop: 'auto' }} onClick={() => navigate('/register?role=publisher')}>Start Selling Today</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Pricing;
