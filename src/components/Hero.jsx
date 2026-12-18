import { useState } from 'react';
import profileImage from '../assets/profile.jpg';
import { HERO_DATA, SOCIAL_LINKS } from '../data/portfolioData';
import { scrollToSection } from '../utils/scroll';
import {
  ArrowRightIcon,
  CodeIcon,
  DownloadIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
} from './Icons';
import './Hero.css';

export default function Hero({ onDownloadResume, isReady = true }) {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="home"
      className={`hero ${isReady ? 'hero--ready' : 'hero--pending'}`}
      aria-labelledby="hero-heading"
    >
      {/* Subtle architectural background grid */}
      <div className="hero__backdrop" aria-hidden="true" />

      <div className="container hero__container">
        <div className="hero__content">
          <div className="hero__eyebrow hero-animate hero-animate--1">
            <span className="hero__status-dot" aria-hidden="true" />
            <span>{HERO_DATA.tagline}</span>
          </div>

          <h1 id="hero-heading" className="hero__heading">
            <span className="hero__reveal-line">
              <span className="hero__reveal-text">{HERO_DATA.name}</span>
            </span>
          </h1>

          <p className="hero__title hero-animate hero-animate--2">
            {HERO_DATA.title}
          </p>

          <p className="hero__intro hero-animate hero-animate--3">
            {HERO_DATA.introduction}
          </p>

          <div className="hero__cta-group hero-animate hero-animate--4">
            <a
              href="#projects"
              className="btn btn-primary"
              onClick={(event) => scrollToSection(event, 'projects')}
            >
              <span>Explore My Projects</span>
              <ArrowRightIcon size={17} />
            </a>

            <button
              type="button"
              className="btn btn-secondary"
              onClick={onDownloadResume}
            >
              <DownloadIcon size={17} />
              <span>Download Resume</span>
            </button>
          </div>

          <div className="hero__socials hero-animate hero-animate--5">
            <span className="hero__socials-label">Connect</span>
            <div className="hero__social-links">
              <a
                href={SOCIAL_LINKS.linkedin.url}
                target="_blank"
                rel="noopener noreferrer"
                className="hero__social-link"
                aria-label="Arukonda Krishna on LinkedIn"
              >
                <LinkedInIcon size={18} />
                <span>LinkedIn</span>
              </a>

              <a
                href={SOCIAL_LINKS.github.url}
                target="_blank"
                rel="noopener noreferrer"
                className="hero__social-link"
                aria-label="Arukonda Krishna on GitHub"
              >
                <GitHubIcon size={18} />
                <span>GitHub</span>
              </a>

              <a
                href={SOCIAL_LINKS.email.url}
                className="hero__social-link"
                aria-label={`Email ${SOCIAL_LINKS.email.address}`}
              >
                <MailIcon size={18} />
                <span>Email</span>
              </a>
            </div>
          </div>
        </div>

        {/* Right visual showcase with real portrait & subtle floating tech elements */}
        <div className="hero__visual hero-photo-reveal">
          <div className="hero__frame">
            {!imgError ? (
              <img
                src={profileImage}
                alt="Arukonda Krishna"
                className="hero__portrait"
                loading="eager"
                decoding="async"
                onError={() => setImgError(true)}
              />
            ) : (
              <div className="hero__portrait-fallback" aria-label="Arukonda Krishna">
                <span>AK</span>
              </div>
            )}
          </div>

          {/* Subtle floating decorative technology elements */}
          <div className="hero__tech-badges" aria-hidden="true">
            {HERO_DATA.floatingTechs.map((tech, idx) => (
              <div
                key={tech.label}
                className={`hero__tech-chip hero__tech-chip--${tech.position}`}
                style={{ animationDelay: `${idx * 0.8}s` }}
              >
                <CodeIcon size={14} />
                <span>{tech.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
