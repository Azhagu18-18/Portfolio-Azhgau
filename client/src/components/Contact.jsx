import React, { useState } from 'react';
import { FaLinkedin } from 'react-icons/fa';
import {
  FiAlertCircle,
  FiArrowUpRight,
  FiCheckCircle,
  FiLoader,
  FiMail,
  FiSend,
} from 'react-icons/fi';
import { portfolio } from '../data/portfolio.js';
import SectionReveal from './SectionReveal.jsx';

const INITIAL_FORM = {
  name: '',
  email: '',
  message: '',
  website: '', // honeypot field
};

function validateForm(values) {
  const errors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const message = values.message.trim();

  if (!name) {
    errors.name = 'Please enter your name.';
  } else if (name.length < 2) {
    errors.name = 'Name must be at least 2 characters.';
  } else if (name.length > 100) {
    errors.name = 'Name must be 100 characters or fewer.';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email) {
    errors.email = 'Please enter your email address.';
  } else if (!emailRegex.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!message) {
    errors.message = 'Please enter a message.';
  } else if (message.length < 10) {
    errors.message = 'Message must be at least 10 characters.';
  } else if (message.length > 2000) {
    errors.message = 'Message must be 2000 characters or fewer.';
  }

  return errors;
}

export default function Contact() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [fieldErrors, setFieldErrors] = useState({});
  const [status, setStatus] = useState({ state: 'idle', message: '' });

  const apiBase = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));

    if (fieldErrors[name]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
    if (status.state !== 'idle') {
      setStatus({ state: 'idle', message: '' });
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const errors = validateForm(form);
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setStatus({
        state: 'error',
        message: 'Please fix the highlighted fields before sending.',
      });
      return;
    }

    setStatus({ state: 'submitting', message: '' });
    setFieldErrors({});

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 20000);

    try {
      const response = await fetch(`${apiBase}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          message: form.message.trim(),
          website: form.website,
        }),
      });

      clearTimeout(timeoutId);

      let payload = null;
      try {
        payload = await response.json();
      } catch {
        payload = null;
      }

      if (!response.ok || !payload?.success) {
        if (payload?.fields) {
          setFieldErrors(payload.fields);
        }
        setStatus({
          state: 'error',
          message:
            payload?.error ||
            'Could not send your message right now. Please try emailing directly.',
        });
        return;
      }

      setForm(INITIAL_FORM);
      setStatus({
        state: 'success',
        message:
          payload.message || 'Message sent successfully. Thank you for reaching out!',
      });
    } catch (err) {
      clearTimeout(timeoutId);
      setStatus({
        state: 'error',
        message:
          err?.name === 'AbortError'
            ? 'The request timed out. Please try again in a moment or email directly.'
            : 'Unable to reach the server right now. Please try again later or reach out directly via email or LinkedIn.',
      });
    }
  };

  const isSubmitting = status.state === 'submitting';

  return (
    <section id="contact" className="section" aria-labelledby="contact-heading">
      <div className="container">
        <div className="contact-grid">
          <SectionReveal>
            <span className="eyebrow">{portfolio.contact.eyebrow}</span>
            <h2 id="contact-heading" className="section-heading">
              {portfolio.contact.heading}
            </h2>
            <p className="section-description">{portfolio.contact.description}</p>

            <div className="contact-links">
              <a
                href={`mailto:${portfolio.personal.email}`}
                className="glass-card contact-channel"
              >
                <div className="contact-channel-left">
                  <span className="contact-channel-icon" aria-hidden="true">
                    <FiMail aria-hidden="true" />
                  </span>
                  <div>
                    <p className="contact-channel-label">Email</p>
                    <p className="contact-channel-value">{portfolio.personal.email}</p>
                  </div>
                </div>
                <FiArrowUpRight className="contact-channel-arrow" aria-hidden="true" />
              </a>

              <a
                href={portfolio.personal.linkedin}
                target="_blank"
                rel="noreferrer noopener"
                className="glass-card contact-channel"
              >
                <div className="contact-channel-left">
                  <span className="contact-channel-icon teal" aria-hidden="true">
                    <FaLinkedin aria-hidden="true" />
                  </span>
                  <div>
                    <p className="contact-channel-label">LinkedIn</p>
                    <p className="contact-channel-value">
                      {portfolio.personal.name}
                    </p>
                  </div>
                </div>
                <FiArrowUpRight className="contact-channel-arrow" aria-hidden="true" />
              </a>
            </div>
          </SectionReveal>

          <SectionReveal delay={0.1} className="glass-card contact-form-card">
            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              {/* Honeypot field to deter spam bots */}
              <div className="honeypot-field" aria-hidden="true">
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  value={form.website}
                  onChange={handleChange}
                  tabIndex={-1}
                  autoComplete="off"
                />
              </div>

              <div className="field-group">
                <label htmlFor="contact-name" className="field-label">
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  autoComplete="name"
                  required
                  aria-invalid={Boolean(fieldErrors.name)}
                  aria-describedby={fieldErrors.name ? 'contact-name-error' : undefined}
                  className={`field-input${fieldErrors.name ? ' error' : ''}`}
                />
                {fieldErrors.name && (
                  <p id="contact-name-error" className="field-error" role="alert">
                    {fieldErrors.name}
                  </p>
                )}
              </div>

              <div className="field-group">
                <label htmlFor="contact-email" className="field-label">
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  autoComplete="email"
                  required
                  aria-invalid={Boolean(fieldErrors.email)}
                  aria-describedby={fieldErrors.email ? 'contact-email-error' : undefined}
                  className={`field-input${fieldErrors.email ? ' error' : ''}`}
                />
                {fieldErrors.email && (
                  <p id="contact-email-error" className="field-error" role="alert">
                    {fieldErrors.email}
                  </p>
                )}
              </div>

              <div className="field-group">
                <label htmlFor="contact-message" className="field-label">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project or opportunity..."
                  rows={5}
                  required
                  aria-invalid={Boolean(fieldErrors.message)}
                  aria-describedby={
                    fieldErrors.message ? 'contact-message-error' : undefined
                  }
                  className={`field-textarea${fieldErrors.message ? ' error' : ''}`}
                />
                {fieldErrors.message && (
                  <p id="contact-message-error" className="field-error" role="alert">
                    {fieldErrors.message}
                  </p>
                )}
              </div>

              {status.state === 'success' && (
                <div className="form-status success" role="status" aria-live="polite">
                  <FiCheckCircle aria-hidden="true" />
                  <span>{status.message}</span>
                </div>
              )}

              {status.state === 'error' && (
                <div className="form-status error" role="alert" aria-live="assertive">
                  <FiAlertCircle aria-hidden="true" />
                  <span>{status.message}</span>
                </div>
              )}

              <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
                {isSubmitting ? (
                  <>
                    <FiLoader className="spin" aria-hidden="true" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <FiSend aria-hidden="true" />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}
