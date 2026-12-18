import { SKILLS_DATA } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import SectionHeader from './SectionHeader';
import './Skills.css';

export default function Skills() {
  const [ref, isVisible] = useScrollReveal();

  return (
    <section id="skills" className="section" aria-labelledby="skills-heading">
      <div
        ref={ref}
        className={`container reveal ${isVisible ? 'reveal--visible' : ''}`}
      >
        <SectionHeader
          id="skills-heading"
          eyebrow={SKILLS_DATA.eyebrow}
          heading={SKILLS_DATA.heading}
          subtitle={SKILLS_DATA.subtitle}
        />

        <div className="skills__grid">
          {SKILLS_DATA.categories.map((category) => (
            <article key={category.title} className="skills__card">
              <h3 className="skills__category">{category.title}</h3>
              <ul className="skills__tags" aria-label={`${category.title} skills`}>
                {category.items.map((skill) => (
                  <li key={skill} className="skills__tag">
                    {skill}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
