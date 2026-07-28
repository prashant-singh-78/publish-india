import React, { useState } from 'react';
import { LifeBuoy, MessageCircle, FileText, PlusCircle, Search, ChevronRight } from 'lucide-react';
import Card, { CardContent } from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import SEO from '../../components/ui/SEO';

const Support = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const mockTickets = [
    { id: '#TIC-8472', subject: 'Payout delayed by 2 days', status: 'Open', date: 'Oct 12, 2023', lastUpdate: '2 hours ago' },
    { id: '#TIC-8210', subject: 'How to update project license', status: 'Resolved', date: 'Sep 28, 2023', lastUpdate: '1 week ago' },
  ];

  const faqs = [
    { q: 'How do payouts work?', a: 'Payouts are processed on the 1st and 15th of every month automatically to your connected bank account.' },
    { q: 'What is the review process?', a: 'Every project goes through automated linting and manual QA. It usually takes 24-48 hours.' },
    { q: 'Can I change my publisher name?', a: 'Yes, you can change your publisher name from the Settings page once every 90 days.' },
  ];

  return (
    <div>
      <SEO title="Support Center - Dashboard" />
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h1 style={{ fontSize: '1.75rem', margin: 0 }}>Support Center</h1>
          <p style={{ color: 'var(--muted)', margin: '0.25rem 0 0 0' }}>Get help, read documentation, and manage your tickets.</p>
        </div>
        <Button variant="primary">
          <PlusCircle size={16} style={{ marginRight: '0.5rem' }} /> Open New Ticket
        </Button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem', marginBottom: '3rem' }}>
        <Card className="card-hover">
          <CardContent style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
            <div style={{ padding: '1rem', backgroundColor: 'rgba(0, 149, 255, 0.1)', borderRadius: '50%', marginBottom: '1rem' }}>
              <FileText size={24} color="#0095ff" />
            </div>
            <h3 style={{ fontSize: '1.125rem', marginBottom: '0.5rem' }}>Documentation</h3>
            <p style={{ fontSize: '0.875rem', color: 'var(--muted)', marginBottom: '1.5rem' }}>Read our comprehensive guides on selling, formatting, and publishing.</p>
            <Button variant="outline" style={{ width: '100%' }}>Browse Docs</Button>
          </CardContent>
        </Card>

        <Card className="card-hover">
          <CardContent style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
            <div style={{ padding: '1rem', backgroundColor: 'rgba(0, 224, 150, 0.1)', borderRadius: '50%', marginBottom: '1rem' }}>
              <LifeBuoy size={24} color="#00e096" />
            </div>
            <h3 style={{ fontSize: '1.125rem', marginBottom: '0.5rem' }}>Help Desk</h3>
            <p style={{ fontSize: '0.875rem', color: 'var(--muted)', marginBottom: '1.5rem' }}>Submit a ticket to our support team and get a response within 24 hours.</p>
            <Button variant="outline" style={{ width: '100%' }}>Contact Support</Button>
          </CardContent>
        </Card>

        <Card className="card-hover">
          <CardContent style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
            <div style={{ padding: '1rem', backgroundColor: 'rgba(143, 0, 255, 0.1)', borderRadius: '50%', marginBottom: '1rem' }}>
              <MessageCircle size={24} color="#8f00ff" />
            </div>
            <h3 style={{ fontSize: '1.125rem', marginBottom: '0.5rem' }}>Community</h3>
            <p style={{ fontSize: '0.875rem', color: 'var(--muted)', marginBottom: '1.5rem' }}>Join our Discord server to connect with other top-tier publishers.</p>
            <Button variant="outline" style={{ width: '100%' }}>Join Discord</Button>
          </CardContent>
        </Card>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
        <div>
          <h2 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>Your Support Tickets</h2>
          <Card>
            <CardContent style={{ padding: 0 }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--border)', color: 'var(--muted)', fontSize: '0.75rem', textTransform: 'uppercase' }}>
                    <th style={{ padding: '1rem 1.5rem', fontWeight: 600 }}>Ticket ID</th>
                    <th style={{ padding: '1rem 1.5rem', fontWeight: 600 }}>Subject</th>
                    <th style={{ padding: '1rem 1.5rem', fontWeight: 600 }}>Status</th>
                    <th style={{ padding: '1rem 1.5rem', fontWeight: 600 }}>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {mockTickets.map((ticket, i) => (
                    <tr key={i} style={{ borderBottom: '1px solid var(--border)', cursor: 'pointer' }} className="hover-bg">
                      <td style={{ padding: '1rem 1.5rem', fontSize: '0.875rem', fontWeight: 500, color: 'var(--foreground)' }}>{ticket.id}</td>
                      <td style={{ padding: '1rem 1.5rem', fontSize: '0.875rem', color: 'var(--foreground)' }}>{ticket.subject}</td>
                      <td style={{ padding: '1rem 1.5rem' }}>
                        <span className={ticket.status === 'Open' ? 'badge badge-warning' : 'badge badge-success'}>
                          {ticket.status}
                        </span>
                      </td>
                      <td style={{ padding: '1rem 1.5rem', fontSize: '0.875rem', color: 'var(--muted)' }}>{ticket.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </CardContent>
          </Card>
        </div>

        <div>
          <h2 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>Frequently Asked</h2>
          <Card>
            <CardContent style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {faqs.map((faq, index) => (
                <div key={index}>
                  <h4 style={{ margin: '0 0 0.5rem 0', fontSize: '0.875rem', color: 'var(--foreground)', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                    <ChevronRight size={14} color="var(--accent)" /> {faq.q}
                  </h4>
                  <p style={{ margin: '0 0 0 1.25rem', fontSize: '0.875rem', color: 'var(--muted)', lineHeight: 1.5 }}>
                    {faq.a}
                  </p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>

    </div>
  );
};

export default Support;
