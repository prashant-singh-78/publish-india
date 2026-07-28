import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, Download, ArrowRight } from 'lucide-react';
import Button from '../../components/ui/Button';
import Card, { CardContent } from '../../components/ui/Card';
import SEO from '../../components/ui/SEO';
import confetti from 'canvas-confetti';

const CheckoutSuccess = () => {
  // Trigger confetti on mount
  React.useEffect(() => {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#0070f3', '#000000', '#ffffff']
    });
  }, []);

  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '80vh', padding: '2rem' }}>
      <SEO title="Payment Successful - Publish India" />
      <Card className="card-premium" style={{ maxWidth: '500px', width: '100%', textAlign: 'center' }}>
        <CardContent style={{ padding: '3rem 2rem' }}>
          <CheckCircle size={64} color="#10b981" style={{ margin: '0 auto 1.5rem auto' }} />
          <h1 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Payment Successful!</h1>
          <p style={{ color: 'var(--muted)', marginBottom: '2rem' }}>
            Thank you for your purchase. Your order has been confirmed and the license key has been generated.
          </p>
          
          <div style={{ backgroundColor: 'var(--muted-bg)', padding: '1.5rem', borderRadius: 'var(--radius-md)', marginBottom: '2rem', border: '1px dashed var(--border)' }}>
            <div style={{ fontSize: '0.875rem', color: 'var(--muted)', marginBottom: '0.5rem' }}>Order Reference</div>
            <div style={{ fontWeight: 'monospace', fontSize: '1.125rem', fontWeight: 600 }}>ORD-8X9Y-2026</div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <Link to="/client/orders">
              <Button variant="primary" size="lg" style={{ width: '100%' }}>
                Go to Orders & Downloads <Download size={18} style={{ marginLeft: '0.5rem' }} />
              </Button>
            </Link>
            <Link to="/">
              <Button variant="outline" size="lg" style={{ width: '100%' }}>
                Continue Browsing
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default CheckoutSuccess;
