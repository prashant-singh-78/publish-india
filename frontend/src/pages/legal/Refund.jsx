import React from 'react';
import SEO from '../../components/ui/SEO';

const Refund = () => (
  <div className="section" style={{ maxWidth: '800px', margin: '0 auto', paddingTop: '10rem' }}>
    <SEO title="Refund Policy - Publish India" />
    <h1 style={{ marginBottom: '2rem' }}>Refund & Cancellation Policy</h1>
    <p>Last updated: {new Date().toLocaleDateString()}</p>
    
    <h3>Digital Products</h3>
    <p>Due to the nature of digital goods (source code, APIs, templates), all sales are generally considered final. However, we want you to be satisfied with your purchase.</p>
    
    <h3>Eligibility for Refund</h3>
    <p>You may be eligible for a refund within 14 days of purchase if:</p>
    <ul>
      <li>The item is completely non-functional and the author cannot provide a fix.</li>
      <li>The item description is materially misleading.</li>
      <li>You have not downloaded the item (we check our download logs).</li>
    </ul>

    <h3>How to Request a Refund</h3>
    <p>Please contact our support team at <a href="mailto:prashantbachhamadi@gmail.com" style={{ color: 'var(--accent)' }}>prashantbachhamadi@gmail.com</a> with your Order ID and the reason for the refund request. We will mediate the dispute between you and the publisher.</p>
    
    <h3>Exceptions</h3>
    <p>Refunds will not be granted if you simply change your mind, lack the technical skills to use the item, or purchased the item by mistake and have already downloaded it.</p>
  </div>
);

export default Refund;
