import React from 'react';
import { portfolio } from '../data/portfolio.js';
import SectionReveal from './SectionReveal.jsx';
import TechIcon from './TechIcon.jsx';

export default function Skills() {
  const { eyebrow, heading, description, groups } = portfolio.skills;

  return (
    <section id="skills" className="section" aria-labelledby="skills-heading">
      <div className="container">
        <SectionReveal className="section-header">
          <span className="eyebrow">{eyebrow}</span>
          <h2 id="skills-heading" className="section-heading">
            {heading}
          </h2>
          <p className="section-description">{description}</p>
        </SectionReveal>

        <div className="skills-grid">
          {groups.map((group, idx) => (
            <SectionReveal
              key={group.id}
              delay={idx * 0.06}
              className={`glass-card skill-group skill-group--${group.id}`}
            >
              <div className="skill-group-header">
                <h3 className="skill-group-title">{group.title}</h3>
                <span className="skill-group-subtitle">{group.subtitle}</span>
              </div>

              <div className="skill-items">
                {group.items.map((skill) => (
                  <div key={skill.name} className="skill-chip">
                    <span className="skill-chip-icon" aria-hidden="true">
                      <TechIcon
                        iconKey={skill.iconKey}
                        style={{ color: skill.color }}
                      />
                    </span>
                    <span className="skill-chip-name">{skill.name}</span>
                  </div>
                ))}
              </div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
