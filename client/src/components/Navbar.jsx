import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FaBars, FaLinkedin, FaTimes } from 'react-icons/fa';
import { FiArrowUpRight, FiMail } from 'react-icons/fi';
import { portfolio } from '../data/portfolio.js';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = [...portfolio.navLinks.map((l) => l.href.slice(1)), 'contact'];
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!sections.length || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(`#${visible[0].target.id}`);
        }
      },
      {
        rootMargin: '-30% 0px -55% 0px',
        threshold: [0.05, 0.25, 0.5],
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <header className={`navbar${scrolled ? ' scrolled' : ''}`}>
        <div className="container navbar-inner">
          <a href="#top" className="brand" aria-label={`${portfolio.personal.name} home`}>
            <span className="brand-mark" aria-hidden="true">
              {portfolio.personal.initials}
            </span>
            <span className="brand-text">{portfolio.personal.name}</span>
          </a>

          <nav aria-label="Primary navigation">
            <ul className="nav-links">
              {portfolio.navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={`nav-link${activeSection === link.href ? ' active' : ''}`}
                    aria-current={activeSection === link.href ? 'location' : undefined}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="nav-actions">
            <a href="#contact" className="btn btn-primary btn-sm">
              Contact
            </a>
            <button
              type="button"
              className="menu-toggle"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen ? <FaTimes aria-hidden="true" /> : <FaBars aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              className="mobile-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={() => setMenuOpen(false)}
              aria-hidden="true"
            />
            <motion.aside
              id="mobile-navigation"
              className="mobile-menu"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              <div>
                <div className="mobile-menu-header">
                  <span className="brand">
                    <span className="brand-mark" aria-hidden="true">
                      {portfolio.personal.initials}
                    </span>
                    <span className="brand-text">{portfolio.personal.shortName}</span>
                  </span>
                  <button
                    type="button"
                    className="menu-toggle"
                    aria-label="Close navigation menu"
                    onClick={() => setMenuOpen(false)}
                  >
                    <FaTimes aria-hidden="true" />
                  </button>
                </div>

                <ul className="mobile-nav-list">
                  {portfolio.navLinks.map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        className={`mobile-nav-link${
                          activeSection === link.href ? ' active' : ''
                        }`}
                        onClick={() => setMenuOpen(false)}
                      >
                        <span>{link.label}</span>
                        <FiArrowUpRight aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mobile-menu-footer">
                <a
                  href="#contact"
                  className="btn btn-primary"
                  onClick={() => setMenuOpen(false)}
                >
                  Contact
                </a>
                <div className="footer-actions">
                  <a
                    href={`mailto:${portfolio.personal.email}`}
                    className="icon-btn"
                    aria-label="Send email"
                  >
                    <FiMail aria-hidden="true" />
                  </a>
                  <a
                    href={portfolio.personal.linkedin}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="icon-btn"
                    aria-label="LinkedIn profile"
                  >
                    <FaLinkedin aria-hidden="true" />
                  </a>
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
