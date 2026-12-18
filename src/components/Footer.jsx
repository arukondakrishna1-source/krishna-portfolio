import { CONTACT_DATA, HERO_DATA, SOCIAL_LINKS } from '../data/portfolioData';
import { scrollToSection } from '../utils/scroll';
import { GitHubIcon, LinkedInIcon, MailIcon } from './Icons';
import './Footer.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <a
            href="#home"
            className="footer__name"
            onClick={(event) => scrollToSection(event, 'home')}
          >
            {HERO_DATA.name}
          </a>
          <p className="footer__tagline">
            {HERO_DATA.title} • {CONTACT_DATA.tagline}
          </p>
        </div>

        <div className="footer__links">
          <a
            href={SOCIAL_LINKS.linkedin.url}
            target="_blank"
            rel="noopener noreferrer"
            className="footer__social"
            aria-label="LinkedIn"
          >
            <LinkedInIcon size={17} />
            <span>LinkedIn</span>
          </a>

          <a
            href={SOCIAL_LINKS.github.url}
            target="_blank"
            rel="noopener noreferrer"
            className="footer__social"
            aria-label="GitHub"
          >
            <GitHubIcon size={17} />
            <span>GitHub</span>
          </a>

          <a
            href={SOCIAL_LINKS.email.url}
            className="footer__social"
            aria-label="Email"
          >
            <MailIcon size={17} />
            <span>Email</span>
          </a>
        </div>
      </div>

      <div className="container footer__bottom">
        <p className="footer__copyright">
          © {currentYear} {HERO_DATA.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
