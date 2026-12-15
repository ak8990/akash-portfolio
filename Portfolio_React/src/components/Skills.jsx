import { Code, Database, Layout, Wrench } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const icons = [Code, Layout, Database, Wrench];

export default function Skills() {
  return (
    <section id="skills">
      <div className="container">
        <div className="section-header">
          <div className="section-kicker">// Technical Arsenal</div>
          <h2 className="section-title">Skills &amp; Technologies</h2>
        </div>

        <div className="skills-grid">
          {portfolioData.skillCategories.map((cat, idx) => {
            const Icon = icons[idx % icons.length];
            return (
              <div className="card" key={cat.title}>
                <h3 className="skill-cat-title">
                  <Icon size={18} style={{ color: 'var(--accent)' }} />
                  <span>{cat.title}</span>
                </h3>
                <div className="tag-row">
                  {cat.skills.map((skill) => (
                    <span className="tag" key={skill}>{skill}</span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
