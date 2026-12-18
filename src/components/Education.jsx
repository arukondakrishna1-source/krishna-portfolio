import { EDUCATION_DATA } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { GraduationCapIcon } from './Icons';
import SectionHeader from './SectionHeader';
import './Education.css';

export default function Education() {
  const [ref, isVisible] = useScrollReveal();

  return (
    <section
      id="education"
      className="section section--alt"
      aria-labelledby="education-heading"
    >
      <div
        ref={ref}
        className={`container reveal ${isVisible ? 'reveal--visible' : ''}`}
      >
        <SectionHeader
          id="education-heading"
          eyebrow={EDUCATION_DATA.eyebrow}
          heading={EDUCATION_DATA.heading}
        />

        <ol className="timeline" aria-label="Academic timeline">
          {EDUCATION_DATA.items.map((item) => (
            <li key={item.degree} className="timeline__item">
              <div
                className={`timeline__marker ${
                  item.current ? 'timeline__marker--current' : ''
                }`}
                aria-hidden="true"
              >
                <GraduationCapIcon size={16} />
              </div>

              <article className="timeline__card">
                <div className="timeline__meta">
                  <h3 className="timeline__degree">{item.degree}</h3>
                  <span
                    className={`timeline__status ${
                      item.current ? 'timeline__status--current' : ''
                    }`}
                  >
                    {item.status}
                  </span>
                </div>
                <p className="timeline__institution">{item.institution}</p>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
