import { Briefcase, Calendar, MapPin } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Experience() {
  return (
    <section id="experience">
      <div className="container">
        <div className="section-header">
          <div className="section-kicker">// Career Journey</div>
          <h2 className="section-title">Work Experience</h2>
        </div>

        <div className="timeline">
          {portfolioData.experience.map((exp) => (
            <div className="card" key={`${exp.company}-${exp.role}`}>
              <div className="exp-top">
                <div>
                  <h3 className="exp-role">{exp.role}</h3>
                  <div className="exp-company">
                    <Briefcase size={15} style={{ display: 'inline', marginRight: '6px', verticalAlign: '-2px' }} />
                    {exp.company}
                  </div>
                </div>
                <div className="exp-meta">
                  <div>
                    <Calendar size={14} style={{ display: 'inline', marginRight: '5px', verticalAlign: '-2px' }} />
                    {exp.period}
                  </div>
                  <div>
                    <MapPin size={14} style={{ display: 'inline', marginRight: '5px', verticalAlign: '-2px' }} />
                    {exp.location}
                  </div>
                </div>
              </div>

              <ul className="bullet-list">
                {exp.points.map((pt, idx) => (
                  <li key={idx}>{pt}</li>
                ))}
              </ul>

              <div className="tag-row">
                {exp.tags.map((tag) => (
                  <span className="tag" key={tag}>{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
