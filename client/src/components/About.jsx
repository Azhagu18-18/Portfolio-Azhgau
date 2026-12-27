import React from 'react';
import { FiCheck } from 'react-icons/fi';
import { portfolio } from '../data/portfolio.js';
import SectionReveal from './SectionReveal.jsx';

export default function About() {
  const { eyebrow, heading, paragraphs, highlights, capabilities } = portfolio.about;

  return (
    <section id="about" className="section" aria-labelledby="about-heading">
      <div className="container">
        <div className="about-grid">
          <SectionReveal className="about-copy">
            <span className="eyebrow">{eyebrow}</span>
            <h2 id="about-heading" className="section-heading">
              {heading}
            </h2>
            {paragraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </SectionReveal>

          <SectionReveal delay={0.1} className="glass-card about-panel">
            <div className="about-stats">
              {highlights.map((item) => (
                <div key={item.label}>
                  <p className="about-stat-label">{item.label}</p>
                  <p className="about-stat-value">{item.value}</p>
                  <p className="about-stat-detail">{item.detail}</p>
                </div>
              ))}
            </div>

            <div>
              <h3 className="about-cap-title">What I Work On</h3>
              <ul className="about-cap-list">
                {capabilities.map((cap) => (
                  <li key={cap} className="about-cap-item">
                    <FiCheck className="about-cap-icon" aria-hidden="true" />
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>
            </div>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}
