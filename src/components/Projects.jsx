import React from 'react';
import { PROJECTS, SITE } from '../content/site';
import SHOTS from '../content/shots';

export default function Projects() {
  return (
    <section className="section">
      <div className="wrap section__inner section__inner--tight-top">
        <div className="projects">
          {PROJECTS.map((project, i) => {
            const shot = project.slot ? SHOTS[project.slot] : null;
            const ideation = project.status === 'In ideation';

            return (
              <article className="project" key={project.title}>
                <span className="project__n">{String(i + 1).padStart(2, '0')}</span>

                <div className="project__body">
                  <div className="project__head">
                    <h3 className="project__title">{project.title}</h3>
                    <span
                      className={`project__status${ideation ? ' project__status--ideation' : ''}`}
                    >
                      {project.status}
                    </span>
                  </div>

                  <p className="project__idea">{project.idea}</p>
                  <p className="project__description">{project.description}</p>
                  <p className="project__outcome">{project.outcome}</p>

                  <div className="project__stack">
                    {project.stack.map((tech) => (
                      <span className="stroke-tag" key={tech}>
                        {tech}
                      </span>
                    ))}
                  </div>

                  {project.url && (
                    <p className="project__link">
                      <a href={project.url} target="_blank" rel="noopener noreferrer">
                        {project.urlLabel}
                      </a>
                      <span className="project__link-mark" aria-hidden="true">
                        &#8599;
                      </span>
                    </p>
                  )}
                </div>

                {shot && (
                  <div className="project__shot">
                    <div
                      className="plate project__plate"
                      style={{ width: project.shotWidth, aspectRatio: project.shotAspect }}
                    >
                      <img src={shot} alt={project.shotAlt} loading="lazy" />
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>

        <p className="projects__closing">
          More in the workshop. For the technical detail on any of these,{' '}
          <a href={`mailto:${SITE.email}`}>ask me directly</a>.
        </p>
      </div>
    </section>
  );
}
