import React from 'react';
import { FaCode } from 'react-icons/fa';
import TechIcon from './TechIcon.jsx';
import { portfolio } from '../data/portfolio.js';

const FALLBACK_POSITIONS = [
  { top: '12%', left: '50%', transform: 'translate(-50%, 0)' },
  { top: '28%', right: '8%' },
  { bottom: '28%', right: '8%' },
  { bottom: '12%', left: '50%', transform: 'translate(-50%, 0)' },
  { bottom: '28%', left: '8%' },
  { top: '28%', left: '8%' },
];

export default function HeroFallback({ compact = false }) {
  const items = compact
    ? portfolio.heroOrbitIcons.slice(0, 4)
    : portfolio.heroOrbitIcons;

  return (
    <div
      className="hero-fallback"
      role="img"
      aria-label="Geometric core surrounded by full stack technology logos"
    >
      <div className="fallback-ring fallback-ring-1" aria-hidden="true" />
      <div className="fallback-ring fallback-ring-2" aria-hidden="true" />

      <div className="fallback-core" aria-hidden="true">
        <span className="fallback-core-inner">
          <FaCode aria-hidden="true" />
        </span>
      </div>

      {items.map((item, idx) => (
        <span
          key={item.iconKey}
          className="orbit-chip fallback-chip"
          style={FALLBACK_POSITIONS[idx % FALLBACK_POSITIONS.length]}
          aria-hidden="true"
        >
          <TechIcon iconKey={item.iconKey} style={{ color: item.color }} />
        </span>
      ))}
    </div>
  );
}
