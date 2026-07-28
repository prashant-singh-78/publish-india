import React from 'react';
import SEO from '../../components/ui/SEO';

const FAQ = () => (
  <div className="section" style={{ maxWidth: '800px', margin: '0 auto', paddingTop: '10rem' }}>
    <SEO title="Frequently Asked Questions - Publish India" />
    <h1 style={{ marginBottom: '2rem' }}>Frequently Asked Questions</h1>
    
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div className="card">
        <h3>How do I buy a project?</h3>
        <p>Simply create a Client account, browse our marketplace, add the desired item to your cart, and checkout using our secure payment gateway.</p>
      </div>
      <div className="card">
        <h3>How do I sell my code?</h3>
        <p>Register as a Publisher. Once your account is active, go to your Publisher Dashboard, click "Upload Project", fill in the details, and submit it for review. Once approved, it will be live on the marketplace.</p>
      </div>
      <div className="card">
        <h3>What is the platform commission?</h3>
        <p>Publish India charges an industry-low 10% commission on all successful sales. You keep 90% of the revenue.</p>
      </div>
      <div className="card">
        <h3>Are payments secure?</h3>
        <p>Yes, all payments are processed securely through industry-leading payment gateways like Razorpay. We do not store your credit card information on our servers.</p>
      </div>
      <div className="card">
        <h3>Do I get updates for purchased code?</h3>
        <p>Yes, you receive a perpetual license for the version you bought, plus access to any future updates the publisher releases for that specific major version.</p>
      </div>
    </div>
  </div>
);

export default FAQ;
