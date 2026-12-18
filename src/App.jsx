import { useCallback, useEffect, useState } from 'react';
import About from './components/About';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import Education from './components/Education';
import Footer from './components/Footer';
import Hero from './components/Hero';
import { CloseIcon } from './components/Icons';
import Navbar from './components/Navbar';
import Projects from './components/Projects';
import SignatureIntro from './components/SignatureIntro';
import Skills from './components/Skills';
import { NAV_LINKS } from './data/portfolioData';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [introComplete, setIntroComplete] = useState(false);
  const [introKey, setIntroKey] = useState(0);
  const [toastMessage, setToastMessage] = useState('');

  const handleIntroComplete = useCallback(() => {
    setIntroComplete(true);
  }, []);

  // Always start at the top and replay signature on reopen or browser back navigation
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }

    const resetToStart = () => {
      if (window.location.hash) {
        window.history.replaceState(
          null,
          '',
          window.location.pathname + window.location.search
        );
      }
      window.scrollTo({ top: 0, behavior: 'auto' });
      setActiveSection('home');
    };

    resetToStart();

    const handlePageShow = (event) => {
      if (event.persisted) {
        resetToStart();
        setIntroComplete(false);
        setIntroKey((prev) => prev + 1);
      }
    };

    window.addEventListener('pageshow', handlePageShow);
    return () => window.removeEventListener('pageshow', handlePageShow);
  }, []);

  // Track active navigation section on scroll
  useEffect(() => {
    const sectionIds = NAV_LINKS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-20% 0px -60% 0px',
        threshold: [0.1, 0.35, 0.65],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Auto-dismiss toast notice
  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(''), 4500);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const handleDownloadResume = async () => {
    try {
      const response = await fetch('/resume.pdf', { method: 'HEAD' });
      const contentType = response.headers.get('content-type') || '';

      if (response.ok && !contentType.includes('text/html')) {
        const link = document.createElement('a');
        link.href = '/resume.pdf';
        link.download = 'Arukonda_Krishna_Resume.pdf';
        document.body.appendChild(link);
        link.click();
        link.remove();
        return;
      }
    } catch {
      // Fall through to graceful message
    }

    setToastMessage(
      'Resume PDF is not attached yet. Place your resume at public/resume.pdf to enable instant download.'
    );
  };

  return (
    <>
      {!introComplete && (
        <SignatureIntro key={introKey} onComplete={handleIntroComplete} />
      )}

      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Navbar
        activeSection={activeSection}
        onDownloadResume={handleDownloadResume}
      />

      <main id="main-content">
        <Hero
          onDownloadResume={handleDownloadResume}
          isReady={introComplete}
        />
        <About />
        <Skills />
        <Projects onUnavailableLink={setToastMessage} />
        <Achievements />
        <Education />
        <Contact />
      </main>

      <Footer />

      {toastMessage && (
        <div className="toast-banner" role="status" aria-live="polite">
          <span>{toastMessage}</span>
          <button
            type="button"
            className="toast-banner__close"
            onClick={() => setToastMessage('')}
            aria-label="Dismiss notification"
          >
            <CloseIcon size={16} />
          </button>
        </div>
      )}
    </>
  );
}
