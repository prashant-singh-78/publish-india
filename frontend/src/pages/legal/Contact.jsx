import React, { useState } from 'react';
import SEO from '../../components/ui/SEO';
import { Mail, Clock, MapPin, Send, User, MessageSquare, Sparkles, CheckCircle } from 'lucide-react';

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', message: '' });
    }, 4000);
  };

  return (
    <div className="section" style={{ maxWidth: '1000px', margin: '0 auto', paddingTop: '8rem', paddingBottom: '6rem' }}>
      <SEO title="Contact Us - Publish India" />
      
      {/* Header Section */}
      <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
        <div className="badge badge-outline" style={{ marginBottom: '1rem', background: 'rgba(0, 112, 243, 0.1)', color: 'var(--accent)', borderColor: 'rgba(0, 112, 243, 0.3)' }}>
          <Sparkles size={14} style={{ marginRight: '0.4rem' }} /> Support & Enquiries
        </div>
        <h1 className="gradient-text" style={{ fontSize: 'clamp(2.5rem, 5vw, 3.8rem)', marginBottom: '0.75rem' }}>
          Contact Us
        </h1>
        <p style={{ maxWidth: '550px', margin: '0 auto', fontSize: '1.1rem', color: 'var(--muted)' }}>
          Have questions about a purchase, want to become a publisher, or need technical support? We'd love to hear from you.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '2.5rem', alignItems: 'start' }}>
        
        {/* Info Box / Contact Cards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          <div className="card glass" style={{ padding: '2rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)', boxShadow: 'var(--shadow-lg)' }}>
            <h3 style={{ fontSize: '1.4rem', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              Get in Touch
            </h3>
            
            {/* Email */}
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
              <div style={{
                width: '42px', height: '42px', borderRadius: '12px',
                background: 'linear-gradient(135deg, rgba(0, 112, 243, 0.15), rgba(0, 210, 255, 0.15))',
                display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent)', flexShrink: 0
              }}>
                <Mail size={20} />
              </div>
              <div>
                <strong style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--muted)' }}>Email Us</strong>
                <div style={{ marginTop: '0.2rem' }}>
                  <a 
                    href="mailto:prashantbachhamadi@gmail.com" 
                    style={{ 
                      color: 'var(--foreground)', 
                      fontWeight: 600, 
                      fontSize: '1.05rem', 
                      textDecoration: 'none',
                      transition: 'color 0.2s ease'
                    }}
                    onMouseEnter={e => e.target.style.color = 'var(--accent)'}
                    onMouseLeave={e => e.target.style.color = 'var(--foreground)'}
                  >
                    prashantbachhamadi@gmail.com
                  </a>
                </div>
              </div>
            </div>

            {/* Business Hours */}
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
              <div style={{
                width: '42px', height: '42px', borderRadius: '12px',
                background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.15), rgba(52, 211, 153, 0.15))',
                display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#10b981', flexShrink: 0
              }}>
                <Clock size={20} />
              </div>
              <div>
                <strong style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--muted)' }}>Business Hours</strong>
                <div style={{ marginTop: '0.2rem', color: 'var(--foreground)', fontWeight: 500 }}>
                  Monday - Friday: 9:00 AM - 6:00 PM (IST)
                </div>
              </div>
            </div>

            {/* Address */}
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
              <div style={{
                width: '42px', height: '42px', borderRadius: '12px',
                background: 'linear-gradient(135deg, rgba(168, 85, 247, 0.15), rgba(217, 70, 239, 0.15))',
                display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#a855f7', flexShrink: 0
              }}>
                <MapPin size={20} />
              </div>
              <div>
                <strong style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--muted)' }}>Registered Address</strong>
                <div style={{ marginTop: '0.2rem', color: 'var(--foreground)', fontWeight: 500, lineHeight: 1.5 }}>
                  Publish India Technologies Pvt. Ltd.<br />
                  Bengaluru, Karnataka, India
                </div>
              </div>
            </div>

          </div>

          <div style={{
            padding: '1.5rem', borderRadius: 'var(--radius-lg)',
            background: 'linear-gradient(135deg, rgba(0, 112, 243, 0.05) 0%, rgba(0, 210, 255, 0.05) 100%)',
            border: '1px dashed var(--accent)', display: 'flex', alignItems: 'center', gap: '1rem'
          }}>
            <Sparkles size={24} style={{ color: 'var(--accent)', flexShrink: 0 }} />
            <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--foreground)' }}>
              Looking for publisher partnership or enterprise API licensing? Reach out directly via email!
            </p>
          </div>

        </div>

        {/* Stylish Contact Form Card */}
        <div className="card glass" style={{
          padding: '2.5rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)',
          boxShadow: '0 20px 40px rgba(0,0,0,0.1)', position: 'relative', overflow: 'hidden'
        }}>
          <div style={{
            position: 'absolute', top: 0, left: 0, right: 0, height: '4px',
            background: 'linear-gradient(90deg, #0070f3, #00d2ff, #a855f7)'
          }}></div>

          <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', fontWeight: 700 }}>Send Us a Message</h3>

          {submitted ? (
            <div style={{
              padding: '2.5rem 1.5rem', textAlign: 'center',
              background: 'rgba(16, 185, 129, 0.1)', borderRadius: 'var(--radius-md)',
              border: '1px solid rgba(16, 185, 129, 0.3)'
            }}>
              <CheckCircle size={48} style={{ color: '#10b981', marginBottom: '1rem' }} />
              <h4 style={{ color: '#10b981', marginBottom: '0.5rem', fontSize: '1.25rem' }}>Message Sent Successfully!</h4>
              <p style={{ fontSize: '0.95rem', margin: 0, color: 'var(--foreground)' }}>
                Thank you for reaching out. We will get back to you shortly at <strong>{formData.email || 'your email'}</strong>.
              </p>
            </div>
          ) : (
            <form style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }} onSubmit={handleSubmit}>
              
              {/* Name Field */}
              <div className="form-group">
                <label className="form-label">Your Name</label>
                <div className="input-icon-wrapper">
                  <User size={18} className="input-icon" />
                  <input
                    type="text"
                    className="stylish-input"
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                </div>
              </div>

              {/* Email Field */}
              <div className="form-group">
                <label className="form-label">Email Address</label>
                <div className="input-icon-wrapper">
                  <Mail size={18} className="input-icon" />
                  <input
                    type="email"
                    className="stylish-input"
                    placeholder="prashantbachhamadi@gmail.com"
                    value={formData.email}
                    onChange={e => setFormData({ ...formData, email: e.target.value })}
                    required
                  />
                </div>
              </div>

              {/* Message Field */}
              <div className="form-group">
                <label className="form-label">Message</label>
                <div className="input-icon-wrapper" style={{ alignItems: 'flex-start' }}>
                  <MessageSquare size={18} className="input-icon" style={{ marginTop: '0.85rem' }} />
                  <textarea
                    className="stylish-input stylish-textarea"
                    rows="5"
                    placeholder="Write your message or inquiry here..."
                    value={formData.message}
                    onChange={e => setFormData({ ...formData, message: e.target.value })}
                    required
                  ></textarea>
                </div>
              </div>

              {/* Submit Button */}
              <button type="submit" className="stylish-submit-btn">
                <span>Send Message</span>
                <Send size={18} />
              </button>

            </form>
          )}

        </div>

      </div>
    </div>
  );
};

export default Contact;
