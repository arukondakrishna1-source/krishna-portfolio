import { useState } from 'react';
import { CONTACT_DATA, SOCIAL_LINKS } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import {
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  MapPinIcon,
  SendIcon,
} from './Icons';
import SectionHeader from './SectionHeader';
import './Contact.css';

export default function Contact() {
  const [ref, isVisible] = useScrollReveal();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [status, setStatus] = useState({ type: '', text: '' });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (status.text) {
      setStatus({ type: '', text: '' });
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const name = formData.name.trim();
    const email = formData.email.trim();
    const message = formData.message.trim();

    if (!name || !email || !message) {
      setStatus({
        type: 'error',
        text: 'Please fill in your name, email address, and message.',
      });
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      setStatus({
        type: 'error',
        text: 'Please enter a valid email address.',
      });
      return;
    }

    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    );

    window.location.href = `mailto:${SOCIAL_LINKS.email.address}?subject=${subject}&body=${body}`;

    setStatus({
      type: 'success',
      text: `Opening your email client to send your message to ${SOCIAL_LINKS.email.address}.`,
    });
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section
      id="contact"
      className="section"
      aria-labelledby="contact-heading"
    >
      <div
        ref={ref}
        className={`container reveal ${isVisible ? 'reveal--visible' : ''}`}
      >
        <SectionHeader
          id="contact-heading"
          eyebrow={CONTACT_DATA.eyebrow}
          heading={CONTACT_DATA.heading}
          subtitle={CONTACT_DATA.message}
        />

        <div className="contact__grid">
          <div className="contact__info">
            <div className="contact__card">
              <div className="contact__item">
                <span className="contact__icon" aria-hidden="true">
                  <MapPinIcon size={18} />
                </span>
                <div>
                  <span className="contact__label">Location</span>
                  <p className="contact__value">{CONTACT_DATA.location}</p>
                </div>
              </div>

              <div className="contact__item">
                <span className="contact__icon" aria-hidden="true">
                  <MailIcon size={18} />
                </span>
                <div>
                  <span className="contact__label">Email</span>
                  <a
                    href={SOCIAL_LINKS.email.url}
                    className="contact__value contact__link"
                  >
                    {SOCIAL_LINKS.email.address}
                  </a>
                </div>
              </div>

              <div className="contact__item">
                <span className="contact__icon" aria-hidden="true">
                  <LinkedInIcon size={18} />
                </span>
                <div>
                  <span className="contact__label">LinkedIn</span>
                  <a
                    href={SOCIAL_LINKS.linkedin.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact__value contact__link"
                  >
                    {SOCIAL_LINKS.linkedin.display}
                  </a>
                </div>
              </div>

              <div className="contact__item">
                <span className="contact__icon" aria-hidden="true">
                  <GitHubIcon size={18} />
                </span>
                <div>
                  <span className="contact__label">GitHub</span>
                  <a
                    href={SOCIAL_LINKS.github.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact__value contact__link"
                  >
                    {SOCIAL_LINKS.github.display}
                  </a>
                </div>
              </div>

              <div className="contact__tagline-box">
                <span>{CONTACT_DATA.tagline}</span>
              </div>
            </div>
          </div>

          <form
            className="contact__form"
            onSubmit={handleSubmit}
            noValidate
            aria-label="Send a message to Arukonda Krishna"
          >
            <div className="contact__field">
              <label htmlFor="contact-name" className="contact__field-label">
                Name
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                placeholder="Your full name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="contact__field">
              <label htmlFor="contact-email" className="contact__field-label">
                Email
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="contact__field">
              <label htmlFor="contact-message" className="contact__field-label">
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                placeholder="Tell me about an internship opportunity, project, or collaboration..."
                value={formData.message}
                onChange={handleChange}
                required
              />
            </div>

            {status.text && (
              <p
                className={`contact__status contact__status--${status.type}`}
                role="status"
                aria-live="polite"
              >
                {status.text}
              </p>
            )}

            <button type="submit" className="btn btn-primary contact__submit">
              <SendIcon size={16} />
              <span>Send Message</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
