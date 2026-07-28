import React from 'react';
import SEO from '../../components/ui/SEO';

const Privacy = () => (
  <div className="section" style={{ maxWidth: '800px', margin: '0 auto', paddingTop: '10rem' }}>
    <SEO title="Privacy Policy - Publish India" />
    <h1 style={{ marginBottom: '2rem' }}>Privacy Policy</h1>
    <p>Last updated: {new Date().toLocaleDateString()}</p>
    
    <h3>1. Information We Collect</h3>
    <p>We collect information you provide directly to us, such as when you create or modify your account, request on-demand services, contact customer support, or otherwise communicate with us.</p>
    
    <h3>2. How We Use Information</h3>
    <p>We use the information we collect about you to provide, maintain, and improve our services, including to process transactions, send related information (including confirmations and receipts), and authenticate users.</p>
    
    <h3>3. Information Sharing</h3>
    <p>We may share your information with third-party vendors, consultants, and other service providers who need access to such information to carry out work on our behalf (e.g., payment processing via Razorpay).</p>
    
    <h3>4. Data Security</h3>
    <p>We use reasonable measures to help protect information about you from loss, theft, misuse, and unauthorized access, disclosure, alteration, and destruction. We use industry-standard encryption for data at rest and in transit.</p>

    <h3>5. Contact Us</h3>
    <p>If you have any questions about this Privacy Policy, please contact us at <a href="mailto:prashantbachhamadi@gmail.com" style={{ color: 'var(--accent)' }}>prashantbachhamadi@gmail.com</a>.</p>
  </div>
);

export default Privacy;
