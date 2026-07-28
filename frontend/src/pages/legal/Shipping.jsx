import React from 'react';
import SEO from '../../components/ui/SEO';

const Shipping = () => (
  <div className="section" style={{ maxWidth: '800px', margin: '0 auto', paddingTop: '10rem' }}>
    <SEO title="Shipping & Delivery Policy - Publish India" />
    <h1 style={{ marginBottom: '2rem' }}>Shipping & Delivery Policy</h1>
    <p>Last updated: {new Date().toLocaleDateString()}</p>
    
    <h3>Digital Delivery</h3>
    <p>Publish India is a digital marketplace for software assets. We do not sell or ship physical goods.</p>
    
    <h3>Instant Access</h3>
    <p>Upon successful payment confirmation via our payment gateway (e.g., Razorpay), you will instantly receive access to your purchased digital assets.</p>
    
    <h3>Downloading Your Assets</h3>
    <p>You can download your purchased files immediately from the Order Confirmation page, or at any time by logging into your account and navigating to the "Orders" or "Purchases" section of your Client Dashboard.</p>

    <h3>Delivery Issues</h3>
    <p>If you experience any issues accessing your digital download after purchase, please ensure your payment was successful. If the issue persists, contact our support team immediately at <a href="mailto:prashantbachhamadi@gmail.com" style={{ color: 'var(--accent)' }}>prashantbachhamadi@gmail.com</a> with your Order ID.</p>
  </div>
);

export default Shipping;
