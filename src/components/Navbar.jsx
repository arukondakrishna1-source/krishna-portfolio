import { useEffect, useState } from 'react';
import { NAV_LINKS } from '../data/portfolioData';
import { scrollToSection } from '../utils/scroll';
import { CloseIcon, DownloadIcon, MenuIcon } from './Icons';
import './Navbar.css';

export default function Navbar({ activeSection, onDownloadResume }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    const handleResize = () => {
      if (window.innerWidth > 900) {
        setMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [menuOpen]);

  const handleLinkClick = (event, sectionId) => {
    setMenuOpen(false);
    scrollToSection(event, sectionId);
  };

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        <a
          href="#home"
          className="navbar__logo"
          aria-label="Arukonda Krishna - Home"
          onClick={(event) => handleLinkClick(event, 'home')}
        >
          <span className="navbar__logo-mark" aria-hidden="true">
            AK
          </span>
        </a>

        <nav className="navbar__nav" aria-label="Primary navigation">
          <ul className="navbar__list">
            {NAV_LINKS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={`navbar__link ${isActive ? 'navbar__link--active' : ''}`}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={(event) => handleLinkClick(event, item.id)}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="navbar__actions">
          <button
            type="button"
            className="btn btn-primary btn-sm navbar__resume-btn"
            onClick={onDownloadResume}
          >
            <DownloadIcon size={15} />
            <span>Download Resume</span>
          </button>

          <button
            type="button"
            className="navbar__toggle"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <CloseIcon size={22} /> : <MenuIcon size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <div
        id="mobile-navigation"
        className={`navbar__mobile ${menuOpen ? 'navbar__mobile--open' : ''}`}
        aria-hidden={!menuOpen}
      >
        <nav className="container navbar__mobile-nav" aria-label="Mobile navigation">
          <ul className="navbar__mobile-list">
            {NAV_LINKS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    tabIndex={menuOpen ? 0 : -1}
                    className={`navbar__mobile-link ${
                      isActive ? 'navbar__mobile-link--active' : ''
                    }`}
                    onClick={(event) => handleLinkClick(event, item.id)}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <button
            type="button"
            tabIndex={menuOpen ? 0 : -1}
            className="btn btn-primary navbar__mobile-resume"
            onClick={() => {
              setMenuOpen(false);
              onDownloadResume();
            }}
          >
            <DownloadIcon size={16} />
            <span>Download Resume</span>
          </button>
        </nav>
      </div>
    </header>
  );
}
