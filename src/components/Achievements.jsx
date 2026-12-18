import { ACHIEVEMENTS_DATA } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { AwardIcon } from './Icons';
import SectionHeader from './SectionHeader';
import './Achievements.css';

export default function Achievements() {
  const [ref, isVisible] = useScrollReveal();

  return (
    <section
      id="achievements"
      className="section"
      aria-labelledby="achievements-heading"
    >
      <div
        ref={ref}
        className={`container reveal ${isVisible ? 'reveal--visible' : ''}`}
      >
        <SectionHeader
          id="achievements-heading"
          eyebrow={ACHIEVEMENTS_DATA.eyebrow}
          heading={ACHIEVEMENTS_DATA.heading}
          subtitle={ACHIEVEMENTS_DATA.subtitle}
        />

        <div className="achievements__grid">
          {ACHIEVEMENTS_DATA.items.map((item) => (
            <article key={item.title} className="achievement-card">
              <div className="achievement-card__header">
                <span className="achievement-card__icon" aria-hidden="true">
                  <AwardIcon size={18} />
                </span>
                <span className="achievement-card__category">{item.category}</span>
              </div>

              <h3 className="achievement-card__title">{item.title}</h3>
              <p className="achievement-card__description">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
