import React from 'react';
import SEO from '../../components/ui/SEO';

const Terms = () => (
  <div className="section" style={{ maxWidth: '800px', margin: '0 auto', paddingTop: '10rem' }}>
    <SEO title="Terms & Conditions - Publish India" />
    <h1 style={{ marginBottom: '2rem' }}>Terms & Conditions</h1>
    <p>Last updated: {new Date().toLocaleDateString()}</p>
    
    <h3>1. Acceptance of Terms</h3>
    <p>By accessing and using Publish India, you accept and agree to be bound by the terms and provision of this agreement.</p>
    
    <h3>2. User Accounts</h3>
    <p>To access certain features of the platform, you must register for an account. You agree to provide accurate and complete information and to keep this information up to date.</p>
    
    <h3>3. Intellectual Property</h3>
    <p>The platform and its original content, features, and functionality are owned by Publish India and are protected by international copyright, trademark, patent, trade secret, and other intellectual property or proprietary rights laws.</p>
    
    <h3>4. Purchases & Sales</h3>
    <p>When purchasing digital assets, you are granted a non-exclusive license to use the asset. When selling, you confirm you own the rights to the code and grant buyers the specified license.</p>

    <h3>5. Termination</h3>
    <p>We may terminate or suspend your account immediately, without prior notice or liability, for any reason whatsoever, including without limitation if you breach the Terms.</p>
  </div>
);

export default Terms;
