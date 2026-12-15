import { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2 } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Contact() {
  const { personal } = portfolioData;
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${form.name}`);
    const body = encodeURIComponent(
      `Name: ${form.name}
Email: ${form.email}

Message:
${form.message}`
    );
    window.location.href = `mailto:${personal.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <section id="contact">
      <div className="container">
        <div className="section-header">
          <div className="section-kicker">// Let&apos;s Connect</div>
          <h2 className="section-title">Get In Touch</h2>
        </div>

        <div className="contact-grid">
          <div className="card">
            <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '0.6rem' }}>
              Open for Software Engineering Opportunities
            </h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.94rem', marginBottom: '1.35rem' }}>
              Looking for a Java Full Stack Developer, Spring Boot Backend Engineer, or Workflow Automation specialist? Reach out directly via email, phone, or the message form.
            </p>

            <a href={`mailto:${personal.email}`} className="contact-item">
              <Mail size={20} style={{ color: 'var(--accent)' }} />
              <div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Email</div>
                <div style={{ fontWeight: 600 }}>{personal.email}</div>
              </div>
            </a>

            <a href={`tel:${personal.phone}`} className="contact-item">
              <Phone size={20} style={{ color: 'var(--accent)' }} />
              <div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Phone</div>
                <div style={{ fontWeight: 600 }}>{personal.phone}</div>
              </div>
            </a>

            <div className="contact-item">
              <MapPin size={20} style={{ color: 'var(--accent)' }} />
              <div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Current Location</div>
                <div style={{ fontWeight: 600 }}>{personal.location}</div>
              </div>
            </div>
          </div>

          <div className="card contact-form-card">
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Your Name</label>
                <input
                  id="name"
                  type="text"
                  required
                  placeholder="Enter your name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Your Email</label>
                <input
                  id="email"
                  type="email"
                  required
                  placeholder="name@company.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  rows="4"
                  required
                  placeholder="Hi Akash, we would like to discuss a Full Stack Developer role..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                />
              </div>

              <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                <Send size={16} />
                <span>Send Message</span>
              </button>

              {sent && (
                <p style={{ marginTop: '0.85rem', fontSize: '0.86rem', color: '#22c55e', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <CheckCircle2 size={16} />
                  <span>Opening your email client to send message to {personal.email}...</span>
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
