import React, { Component, Suspense, lazy, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FaLinkedin } from 'react-icons/fa';
import { FiArrowDown, FiDownload, FiMail } from 'react-icons/fi';
import { portfolio } from '../data/portfolio.js';
import { useIsMobile, usePrefersReducedMotion } from '../hooks/useMediaPreferences.js';
import HeroFallback from './HeroFallback.jsx';

const HeroScene = lazy(() => import('./HeroScene.jsx'));

function detectWebGL() {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') ||
          canvas.getContext('webgl') ||
          canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

class SceneErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch() {
    // Gracefully fall back to static visual if WebGL throws at runtime
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

export default function Hero() {
  const isMobile = useIsMobile(768);
  const reducedMotion = usePrefersReducedMotion();
  const [webglReady, setWebglReady] = useState(false);
  const [contextLost, setContextLost] = useState(false);

  useEffect(() => {
    setWebglReady(detectWebGL());
  }, []);

  const fallback = <HeroFallback compact={isMobile} />;

  return (
    <section id="top" className="hero" aria-label="Introduction">
      <div className="container">
        <div className="hero-grid">
          <div className="hero-content">
            <motion.div
              className="hero-kicker"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="hero-kicker-dot" aria-hidden="true" />
              <span>Portfolio</span>
            </motion.div>

            <motion.h1
              className="hero-name"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.62, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              {portfolio.personal.name}
            </motion.h1>

            <motion.p
              className="hero-role"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.62, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            >
              {portfolio.personal.role}
            </motion.p>

            <motion.p
              className="hero-tagline"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.62, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            >
              {portfolio.personal.tagline}
            </motion.p>

            <motion.div
              className="hero-actions"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.62, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
            >
              <a href="#projects" className="btn btn-primary">
                <span>View Projects</span>
                <FiArrowDown aria-hidden="true" />
              </a>
              <a
                href={portfolio.personal.resumeUrl}
                download={portfolio.personal.resumeFileName}
                className="btn btn-secondary"
              >
                <FiDownload aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </motion.div>

            <motion.div
              className="hero-meta-row"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.44 }}
            >
              <a
                href={`mailto:${portfolio.personal.email}`}
                className="hero-meta-item"
              >
                <FiMail aria-hidden="true" />
                <span>{portfolio.personal.email}</span>
              </a>
              <a
                href={portfolio.personal.linkedin}
                target="_blank"
                rel="noreferrer noopener"
                className="hero-meta-item"
              >
                <FaLinkedin aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
            </motion.div>
          </div>

          <motion.div
            className="hero-visual"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="hero-visual-glow" aria-hidden="true" />
            {webglReady && !contextLost ? (
              <SceneErrorBoundary fallback={fallback}>
                <Suspense fallback={fallback}>
                  <HeroScene
                    isMobile={isMobile}
                    reducedMotion={reducedMotion}
                    onContextLost={() => setContextLost(true)}
                  />
                </Suspense>
              </SceneErrorBoundary>
            ) : (
              fallback
            )}
          </motion.div>
        </div>
      </div>

      <a href="#about" className="hero-scroll-hint" aria-label="Scroll to About section">
        <span>Scroll</span>
        <span className="hero-scroll-line" aria-hidden="true" />
      </a>
    </section>
  );
}
