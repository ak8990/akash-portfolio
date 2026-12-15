import { MapPin, Mail, Phone, Github, Linkedin, Code2, ArrowRight, Download } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Hero() {
  const { personal } = portfolioData;

  return (
    <section className="hero" id="about">
      <div className="container">
        <div className="status-pill">
          <span className="status-pulse" />
          <span>{personal.availability}</span>
        </div>

        <div className="hero-grid">
          <div>
            <h1>
              Hi, I&apos;m <span className="gradient-text">{personal.name}</span>
            </h1>
            <p className="hero-role">{personal.role}</p>
            <p className="hero-desc">{personal.summary}</p>

            <div className="hero-cta">
              <a href="#projects" className="btn btn-primary">
                <span>Explore My Projects</span>
                <ArrowRight size={17} />
              </a>
              <a href="#contact" className="btn btn-secondary">
                <Mail size={17} />
                <span>Hire / Contact Me</span>
              </a>
              <button onClick={() => window.print()} className="btn btn-secondary">
                <Download size={17} />
                <span>Save PDF</span>
              </button>
            </div>

            <div className="social-row">
              <a href={personal.github} target="_blank" rel="noreferrer" className="social-chip">
                <Github size={16} />
                <span>github.com/ak8990</span>
              </a>
              <a href={personal.linkedin} target="_blank" rel="noreferrer" className="social-chip">
                <Linkedin size={16} />
                <span>LinkedIn</span>
              </a>
              <a href={personal.hackerrank} target="_blank" rel="noreferrer" className="social-chip">
                <Code2 size={16} />
                <span>HackerRank</span>
              </a>
              <span className="social-chip">
                <MapPin size={16} />
                <span>{personal.location}</span>
              </span>
            </div>
          </div>

          <div className="profile-card">
            <div className="avatar-header">
              <div className="avatar-circle">AP</div>
              <div>
                <h3 style={{ fontSize: '1.12rem', fontWeight: 700 }}>{personal.name}</h3>
                <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)' }}>
                  B.C.S. Computer Science Graduate
                </p>
                <p style={{ fontSize: '0.82rem', color: 'var(--accent)', marginTop: '0.15rem' }}>
                  {personal.email}
                </p>
              </div>
            </div>

            <div className="highlight-grid">
              {personal.highlights.map((item) => (
                <div className="highlight-item" key={item.label}>
                  <div className="highlight-label">{item.label}</div>
                  <div className="highlight-value">{item.value}</div>
                </div>
              ))}
            </div>

            <div style={{ marginTop: '1.15rem', fontSize: '0.85rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Phone size={15} style={{ color: 'var(--accent)' }} />
              <span>{personal.phone}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
