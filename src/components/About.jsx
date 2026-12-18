import { ABOUT_DATA } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import SectionHeader from './SectionHeader';
import './About.css';

export default function About() {
  const [ref, isVisible] = useScrollReveal();

  return (
    <section
      id="about"
      className="section section--alt"
      aria-labelledby="about-heading"
    >
      <div
        ref={ref}
        className={`container reveal ${isVisible ? 'reveal--visible' : ''}`}
      >
        <SectionHeader
          id="about-heading"
          eyebrow={ABOUT_DATA.eyebrow}
          heading={ABOUT_DATA.heading}
        />

        <div className="about__grid">
          <div className="about__bio-card">
            <p className="about__bio">{ABOUT_DATA.description}</p>
            <div className="about__motto">
              <span className="about__motto-label">Mindset</span>
              <span className="about__motto-value">Build. Grow. Learn.</span>
            </div>
          </div>

          <div className="about__pillars">
            {ABOUT_DATA.focusAreas.map((area, index) => (
              <article
                key={area.title}
                className="about__pillar"
                style={{ transitionDelay: `${index * 70}ms` }}
              >
                <span className="about__pillar-index" aria-hidden="true">
                  0{index + 1}
                </span>
                <div>
                  <h3 className="about__pillar-title">{area.title}</h3>
                  <p className="about__pillar-detail">{area.detail}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
