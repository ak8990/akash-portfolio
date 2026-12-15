import { ExternalLink, Github, Layers } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Projects() {
  return (
    <section id="projects">
      <div className="container">
        <div className="section-header">
          <div className="section-kicker">// Featured Engineering Work</div>
          <h2 className="section-title">Full-Stack &amp; Automation Projects</h2>
        </div>

        <div className="projects-grid">
          {portfolioData.projects.map((project) => (
            <div className="card project-card" key={project.title}>
              <div>
                <div className="project-cat">
                  <Layers size={13} style={{ display: 'inline', marginRight: '6px', verticalAlign: '-2px' }} />
                  {project.category}
                </div>
                <h3 className="project-title">{project.title}</h3>
                <p className="project-desc">{project.description}</p>

                <ul className="bullet-list">
                  {project.highlights.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>

              <div>
                <div className="tag-row" style={{ marginBottom: '1.15rem' }}>
                  {project.tech.map((t) => (
                    <span className="tag" key={t}>{t}</span>
                  ))}
                </div>

                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-secondary"
                  style={{ width: '100%', justifyContent: 'center' }}
                >
                  <Github size={16} />
                  <span>View Source on GitHub</span>
                  <ExternalLink size={14} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
