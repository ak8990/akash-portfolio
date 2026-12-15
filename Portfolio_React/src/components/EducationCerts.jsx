import { GraduationCap, Award, Globe, Heart } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function EducationCerts() {
  return (
    <section id="education">
      <div className="container">
        <div className="section-header">
          <div className="section-kicker">// Credentials &amp; Background</div>
          <h2 className="section-title">Education &amp; Certifications</h2>
        </div>

        <div className="edu-cert-grid">
          <div className="card">
            <h3 className="skill-cat-title">
              <GraduationCap size={20} style={{ color: 'var(--accent)' }} />
              <span>Academic Qualifications</span>
            </h3>
            <div className="stack-list">
              {portfolioData.education.map((edu) => (
                <div className="mini-card" key={edu.degree}>
                  <h4>{edu.degree}</h4>
                  <p>{edu.institution}</p>
                  <p style={{ fontSize: '0.82rem', marginTop: '0.2rem' }}>{edu.year}</p>
                  <span className="score-pill">{edu.score}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="card">
            <h3 className="skill-cat-title">
              <Award size={20} style={{ color: 'var(--accent)' }} />
              <span>Certifications &amp; Achievements</span>
            </h3>
            <div className="stack-list">
              {portfolioData.certifications.map((cert) => (
                <div className="mini-card" key={cert.title}>
                  <h4>{cert.title}</h4>
                  <p style={{ color: 'var(--accent)', fontWeight: 600, fontSize: '0.83rem' }}>
                    {cert.issuer}
                  </p>
                  <p style={{ marginTop: '0.25rem' }}>{cert.detail}</p>
                </div>
              ))}
            </div>

            <div style={{ marginTop: '1.35rem', paddingTop: '1.1rem', borderTop: '1px solid var(--border)' }}>
              <p style={{ fontSize: '0.86rem', marginBottom: '0.5rem' }}>
                <Globe size={15} style={{ display: 'inline', marginRight: '6px', color: 'var(--accent)', verticalAlign: '-2px' }} />
                <strong>Languages:</strong> {portfolioData.languages.join(' • ')}
              </p>
              <p style={{ fontSize: '0.86rem' }}>
                <Heart size={15} style={{ display: 'inline', marginRight: '6px', color: 'var(--accent)', verticalAlign: '-2px' }} />
                <strong>Interests:</strong> {portfolioData.interests.join(' • ')}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
