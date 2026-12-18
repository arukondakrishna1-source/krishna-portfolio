import { useEffect, useState } from 'react';
import './SignatureIntro.css';

export default function SignatureIntro({ onComplete }) {
  const [fadingOut, setFadingOut] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) {
      const quickTimer = window.setTimeout(onComplete, 120);
      return () => window.clearTimeout(quickTimer);
    }

    // Write for ~1.65s, fade out cleanly by 2.0s so the photo reveals right after
    const fadeTimer = window.setTimeout(() => setFadingOut(true), 1680);
    const doneTimer = window.setTimeout(onComplete, 2000);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(doneTimer);
    };
  }, [onComplete]);

  return (
    <div
      className={`signature-intro ${fadingOut ? 'signature-intro--exit' : ''}`}
      role="status"
      aria-label="Loading Arukonda Krishna portfolio"
    >
      <div className="signature-intro__stage">
        <div className="signature-intro__lockup">
          <div className="signature-intro__text-wrap">
            <span className="signature-intro__text">Arukonda Krishna</span>
          </div>

          <svg
            className="signature-intro__flourish"
            viewBox="0 0 600 72"
            fill="none"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              className="signature-intro__stroke"
              d="M18 52 C 155 44, 345 30, 582 10"
              stroke="#FFFFFF"
              strokeWidth="4.2"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>

      <button
        type="button"
        className="signature-intro__skip"
        onClick={onComplete}
        aria-label="Skip signature intro"
      >
        Skip
      </button>
    </div>
  );
}
