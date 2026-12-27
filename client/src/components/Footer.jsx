import React from 'react';
import { FaLinkedin } from 'react-icons/fa';
import { FiMail } from 'react-icons/fi';
import { portfolio } from '../data/portfolio.js';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <p className="footer-name">{portfolio.personal.name}</p>
          <p className="footer-copy">
            &copy; {year} {portfolio.personal.name}. Built with React, Three.js and
            Express.
          </p>
        </div>

        <div className="footer-actions">
          <a
            href={`mailto:${portfolio.personal.email}`}
            className="icon-btn"
            aria-label="Email Azhagumalai Krishnan"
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
    </footer>
  );
}
