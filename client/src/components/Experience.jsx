import React from 'react';
import { portfolio } from '../data/portfolio.js';
import SectionReveal from './SectionReveal.jsx';

export default function Experience() {
  const { eyebrow, heading, description, items } = portfolio.experience;

  return (
    <section id="experience" className="section" aria-labelledby="experience-heading">
      <div className="container">
        <SectionReveal className="section-header">
          <span className="eyebrow">{eyebrow}</span>
          <h2 id="experience-heading" className="section-heading">
            {heading}
          </h2>
          <p className="section-description">{description}</p>
        </SectionReveal>

        <div className="timeline" role="list">
          {items.map((item, idx) => {
            const isCurrent = item.status === 'Current';
            const isIntern = item.status === 'Internship';

            return (
              <SectionReveal
                key={item.id}
                delay={idx * 0.08}
                className="timeline-item"
              >
                <article role="listitem">
                  <span
                    className={`timeline-node${isCurrent ? ' current' : ''}`}
                    aria-hidden="true"
                  />
                  <div className="glass-card timeline-card">
                    <div className="timeline-card-top">
                      <div>
                        <h3 className="timeline-role">{item.role}</h3>
                        <p className="timeline-company">{item.company}</p>
                      </div>

                      <div className="timeline-meta">
                        {item.status && (
                          <span
                            className={`badge${
                              isCurrent ? ' badge-current' : isIntern ? ' badge-intern' : ''
                            }`}
                          >
                            {item.status}
                          </span>
                        )}
                        <span className="badge">{item.period}</span>
                      </div>
                    </div>

                    <p className="timeline-summary">{item.summary}</p>

                    <ul className="timeline-points">
                      {item.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              </SectionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
