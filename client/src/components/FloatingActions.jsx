import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FaWhatsapp } from 'react-icons/fa';
import { FiArrowUp } from 'react-icons/fi';
import { portfolio } from '../data/portfolio.js';

export default function FloatingActions() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 280);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const whatsappHref = portfolio.personal.whatsappUrl
    ? `${portfolio.personal.whatsappUrl}?text=${encodeURIComponent(
        portfolio.personal.whatsappMessage || ''
      )}`
    : null;

  return (
    <div className="floating-actions" aria-label="Quick actions">
      <AnimatePresence>
        {showTop && (
          <motion.button
            key="back-to-top"
            type="button"
            className="floating-btn floating-top-btn"
            onClick={handleBackToTop}
            aria-label="Back to top"
            title="Back to top"
            initial={{ opacity: 0, y: 12, scale: 0.85 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.85 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          >
            <FiArrowUp aria-hidden="true" />
          </motion.button>
        )}
      </AnimatePresence>

      {whatsappHref && (
        <a
          href={whatsappHref}
          target="_blank"
          rel="noreferrer noopener"
          className="floating-btn floating-whatsapp-btn"
          aria-label="Chat on WhatsApp"
          title="Chat on WhatsApp"
        >
          <FaWhatsapp aria-hidden="true" />
        </a>
      )}
    </div>
  );
}
