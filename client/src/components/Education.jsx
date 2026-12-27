import React from 'react';
import { FaGraduationCap } from 'react-icons/fa';
import { portfolio } from '../data/portfolio.js';
import SectionReveal from './SectionReveal.jsx';

export default function Education() {
  const { eyebrow, heading, items } = portfolio.education;

  return (
    <section id="education" className="section" aria-labelledby="education-heading">
      <div className="container">
        <SectionReveal className="section-header">
          <span className="eyebrow">{eyebrow}</span>
          <h2 id="education-heading" className="section-heading">
            {heading}
          </h2>
        </SectionReveal>

        {items.map((edu, idx) => (
          <SectionReveal key={edu.degree} delay={idx * 0.08}>
            <article className="glass-card education-card">
              <div className="education-icon-wrap" aria-hidden="true">
                <FaGraduationCap aria-hidden="true" />
              </div>

              <div>
                <h3 className="education-degree">{edu.degree}</h3>
                <p className="education-institution">{edu.institution}</p>
                <p className="education-university">{edu.university}</p>
              </div>

              <div>
                <span className="badge badge-current">{edu.period}</span>
              </div>
            </article>
          </SectionReveal>
        ))}
      </div>
    </section>
  );
}
