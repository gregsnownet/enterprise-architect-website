import React from 'react';
import { PROJECTS } from '../content/site';
import SHOTS from '../content/shots';

export default function Projects({ onGoToContact }) {
  return (
    <div>
      <div className="projects">
        {PROJECTS.map((project, i) => {
          const shot = project.slot ? SHOTS[project.slot] : null;
          const inDesign = project.status === 'In design';

          return (
            <article className="card card--hover project" key={project.title}>
              <div className="project__body">
                <div className="project__head">
                  <div className="project__ident">
                    <span className="project__n">{String(i + 1).padStart(2, '0')}</span>
                    <h3 className="project__title">{project.title}</h3>
                  </div>
                  <span
                    className={`project__status${inDesign ? ' project__status--design' : ''}`}
                  >
                    {project.status}
                  </span>
                </div>

                <p className="project__idea">{project.idea}</p>
                <p className="project__description">{project.description}</p>
                <p className="project__outcome">{project.outcome}</p>

                <div className="project__stack">
                  {project.stack.map((tech) => (
                    <span className="chip" key={tech}>
                      {tech}
                    </span>
                  ))}
                </div>

                {project.url && (
                  <p className="project__link">
                    <a href={project.url} target="_blank" rel="noopener noreferrer">
                      {project.urlLabel} &#8599;
                    </a>
                  </p>
                )}
              </div>

              {shot && (
                <div className="project__shot">
                  <div
                    className="plate"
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
        For the technical detail on any of these,{' '}
        <button type="button" className="linklike" onClick={onGoToContact}>
          ask me directly
        </button>
        .
      </p>
    </div>
  );
}
