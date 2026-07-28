import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Shield, Lock, CreditCard, CheckCircle } from 'lucide-react';
import Button from '../../components/ui/Button';
import Card, { CardTitle, CardContent } from '../../components/ui/Card';
import SEO from '../../components/ui/SEO';
import { get, post } from '../../utils/apiClient';

// Custom hook to dynamically load Razorpay script
const useRazorpayScript = () => {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    script.onload = () => setLoaded(true);
    document.body.appendChild(script);
    return () => { document.body.removeChild(script); };
  }, []);
  return loaded;
};

const Checkout = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isRazorpayLoaded = useRazorpayScript();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [project, setProject] = useState(null);

  useEffect(() => {
    const fetchProject = async () => {
      try {
        const data = await get(`/marketplace/public/projects/${id}/`, { requireAuth: false });
        // Format the publisher correctly depending on the serializer response
        setProject({
          id: data.id,
          title: data.title,
          price: parseFloat(data.price),
          publisher: data.publisher_details ? data.publisher_details.name : 'Unknown Publisher',
        });
      } catch (err) {
        setError('Failed to load project details.');
      }
    };
    fetchProject();
  }, [id]);

  const handlePayment = async () => {
    if (!isRazorpayLoaded) {
      setError('Payment gateway is still loading. Please wait.');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      // 1. Create the internal order and Razorpay intent via API
      const orderData = await post(`/business/client/checkout/${id}/`, {});
      
      // 2. Initialize Razorpay Options
      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID || 'rzp_test_mock_key',
        amount: orderData.amount * 100, // Razorpay expects paise/cents
        currency: orderData.currency,
        name: 'Publish India',
        description: `Purchase: ${project.title}`,
        order_id: orderData.gateway_order_id, // Pass actual order_id from backend
        handler: function (response) {
          // 3. Payment Success Callback
          // The backend webhook should handle the settlement.
          // But we could also verify signature on frontend or just trust it for now and redirect.
          navigate('/checkout/success');
        },
        prefill: {
          name: 'Demo User',
          email: 'demo@example.com',
        },
        theme: {
          color: '#0070f3' // Brand Accent
        }
      };

      // 4. Open the Razorpay Modal
      const rzp = new window.Razorpay(options);
      rzp.on('payment.failed', function (response){
        setError(`Payment Failed: ${response.error.description}`);
      });
      rzp.open();

    } catch (err) {
      setError('Failed to initiate checkout. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (!project && !error) {
    return <div style={{ textAlign: 'center', padding: '10rem 2rem' }}>Loading checkout...</div>;
  }

  return (
    <div style={{ padding: '4rem 2rem', maxWidth: '1000px', margin: '0 auto', minHeight: '80vh' }}>
      <SEO title="Secure Checkout - Publish India" />
      
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '2.5rem' }}>Secure Checkout</h1>
        <p style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', color: 'var(--muted)' }}>
          <Lock size={16} /> All transactions are secured and encrypted.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem' }}>
        {/* Order Summary */}
        <div>
          <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>Order Summary</h2>
          <Card>
            <CardContent style={{ padding: '2rem' }}>
              {project && (
                <>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', paddingBottom: '1rem', borderBottom: '1px solid var(--border)' }}>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: '1.125rem' }}>{project.title}</div>
                      <div style={{ color: 'var(--muted)', fontSize: '0.875rem' }}>by {project.publisher}</div>
                    </div>
                    <div style={{ fontWeight: 600 }}>${project.price.toFixed(2)}</div>
                  </div>
                  
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', color: 'var(--muted)' }}>
                    <span>Subtotal</span>
                    <span>${project.price.toFixed(2)}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', color: 'var(--muted)' }}>
                    <span>Tax (0%)</span>
                    <span>$0.00</span>
                  </div>
                  
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid var(--border)', fontWeight: 700, fontSize: '1.25rem' }}>
                    <span>Total</span>
                    <span>${project.price.toFixed(2)}</span>
                  </div>
                </>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Payment Form Area */}
        <div>
           <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>Payment Method</h2>
           <Card className="card-premium">
             <CardContent style={{ padding: '2rem' }}>
               
               {error && (
                 <div style={{ padding: '1rem', backgroundColor: 'rgba(255, 61, 113, 0.1)', color: '#ff3d71', borderRadius: 'var(--radius-md)', marginBottom: '1.5rem', fontSize: '0.875rem' }}>
                   {error}
                 </div>
               )}

               <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
                 <div style={{ flex: 1, padding: '1rem', border: '1px solid var(--accent)', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', backgroundColor: 'var(--accent-glow)' }}>
                   <CreditCard size={20} color="var(--accent)" />
                   <span style={{ fontWeight: 600, color: 'var(--foreground)' }}>Razorpay</span>
                 </div>
               </div>
               
               <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 2rem 0', display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.875rem', color: 'var(--muted)' }}>
                  <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><CheckCircle size={14} color="var(--accent)" /> Instant access after payment</li>
                  <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><CheckCircle size={14} color="var(--accent)" /> Encrypted 256-bit connection</li>
               </ul>

               <Button 
                 variant="primary" 
                 size="lg" 
                 style={{ width: '100%' }}
                 onClick={handlePayment}
                 disabled={loading || !isRazorpayLoaded || !project}
               >
                 {loading ? 'Processing...' : `Pay $${project?.price.toFixed(2) || '0.00'}`}
               </Button>
               
               {!isRazorpayLoaded && (
                 <p style={{ textAlign: 'center', fontSize: '0.75rem', color: 'var(--muted)', marginTop: '1rem' }}>Loading secure payment gateway...</p>
               )}
             </CardContent>
           </Card>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
