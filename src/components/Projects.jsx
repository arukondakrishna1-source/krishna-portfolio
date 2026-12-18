import { PROJECTS_DATA } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { ExternalLinkIcon, GitHubIcon } from './Icons';
import SectionHeader from './SectionHeader';
import './Projects.css';

export default function Projects({ onUnavailableLink }) {
  const [ref, isVisible] = useScrollReveal();

  return (
    <section
      id="projects"
      className="section section--alt"
      aria-labelledby="projects-heading"
    >
      <div
        ref={ref}
        className={`container reveal ${isVisible ? 'reveal--visible' : ''}`}
      >
        <SectionHeader
          id="projects-heading"
          eyebrow={PROJECTS_DATA.eyebrow}
          heading={PROJECTS_DATA.heading}
          subtitle={PROJECTS_DATA.subtitle}
        />

        <div className="projects__grid">
          {PROJECTS_DATA.items.map((project) => (
            <article key={project.id} className="project-card">
              <div className="project-card__top">
                <span className="project-card__number">{project.number}</span>
                <h3 className="project-card__title">{project.title}</h3>

                <ul className="project-card__points">
                  {project.points.map((point) => (
                    <li key={point} className="project-card__point">
                      {point}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="project-card__bottom">
                <ul className="project-card__tags" aria-label="Technologies and focus">
                  {project.tags.map((tag) => (
                    <li key={tag} className="project-card__tag">
                      {tag}
                    </li>
                  ))}
                </ul>

                <div className="project-card__actions">
                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-secondary btn-sm project-card__btn"
                    >
                      <GitHubIcon size={16} />
                      <span>GitHub</span>
                    </a>
                  ) : (
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm project-card__btn project-card__btn--pending"
                      onClick={() =>
                        onUnavailableLink(
                          `GitHub link for "${project.title}" has not been added yet.`
                        )
                      }
                    >
                      <GitHubIcon size={16} />
                      <span>GitHub</span>
                    </button>
                  )}

                  {project.demoUrl ? (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary btn-sm project-card__btn"
                    >
                      <ExternalLinkIcon size={15} />
                      <span>Live Demo</span>
                    </a>
                  ) : (
                    <button
                      type="button"
                      className="btn btn-primary btn-sm project-card__btn project-card__btn--pending"
                      onClick={() =>
                        onUnavailableLink(
                          `Live Demo URL for "${project.title}" has not been added yet.`
                        )
                      }
                    >
                      <ExternalLinkIcon size={15} />
                      <span>Live Demo</span>
                    </button>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
