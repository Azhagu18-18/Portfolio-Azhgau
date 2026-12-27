import React, { useRef } from 'react';
import { portfolio } from '../data/portfolio.js';
import { usePrefersReducedMotion } from '../hooks/useMediaPreferences.js';
import SectionReveal from './SectionReveal.jsx';

function TiltProjectCard({ project, index, reducedMotion }) {
  const cardRef = useRef(null);

  const handleMouseMove = (event) => {
    if (reducedMotion || !cardRef.current) return;
    if (window.matchMedia && !window.matchMedia('(hover: hover)').matches) return;

    const rect = cardRef.current.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateY = ((x - centerX) / centerX) * 5.2;
    const rotateX = -((y - centerY) / centerY) * 5.2;

    cardRef.current.style.transform = `rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-4px)`;
    cardRef.current.style.setProperty('--glare-x', `${((x / rect.width) * 100).toFixed(1)}%`);
    cardRef.current.style.setProperty('--glare-y', `${((y / rect.height) * 100).toFixed(1)}%`);
  };

  const handleMouseLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.transform = 'rotateX(0deg) rotateY(0deg) translateY(0px)';
  };

  const orderLabel = String(index + 1).padStart(2, '0');

  return (
    <SectionReveal delay={index * 0.06} className="project-card-wrapper">
      <article
        ref={cardRef}
        className="glass-card project-card"
        data-accent={project.accent}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <div>
          <div className="project-card-top">
            <span className="project-index">{orderLabel}</span>
            <span className="project-category">{project.category}</span>
          </div>

          <h3 className="project-title">{project.title}</h3>
          <p className="project-description">{project.description}</p>
        </div>

        <ul className="project-tags" aria-label={`Technologies used in ${project.title}`}>
          {project.tech.map((tech) => (
            <li key={tech} className="project-tag">
              {tech}
            </li>
          ))}
        </ul>
      </article>
    </SectionReveal>
  );
}

export default function Projects() {
  const reducedMotion = usePrefersReducedMotion();
  const { eyebrow, heading, description, items } = portfolio.projects;

  return (
    <section id="projects" className="section" aria-labelledby="projects-heading">
      <div className="container">
        <SectionReveal className="section-header">
          <span className="eyebrow">{eyebrow}</span>
          <h2 id="projects-heading" className="section-heading">
            {heading}
          </h2>
          <p className="section-description">{description}</p>
        </SectionReveal>

        <div className="projects-grid">
          {items.map((project, idx) => (
            <TiltProjectCard
              key={project.id}
              project={project}
              index={idx}
              reducedMotion={reducedMotion}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
