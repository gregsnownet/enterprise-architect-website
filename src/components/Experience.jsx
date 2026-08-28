import React, { useState } from 'react';
import { CERTIFICATIONS, EDUCATION, EXPERIENCES, FRAMEWORKS, SUMMARY } from '../content/site';

const allIndices = () => EXPERIENCES.map((_, i) => i);

export default function Experience() {
  /* Every role starts open. An earlier build opened only the first and hid
     29 of 39 bullets behind a small "+" — recruiters skim, so do not
     reintroduce a single-open accordion or a collapsed default. */
  const [openRoles, setOpenRoles] = useState(allIndices);

  const toggle = (i) =>
    setOpenRoles((open) => (open.includes(i) ? open.filter((x) => x !== i) : open.concat(i)));

  return (
    <section className="section">
      <div className="wrap section__inner section__inner--tight-top">
        <p className="experience__summary">{SUMMARY}</p>

        <div className="frameworks">
          <span className="frameworks__label">Governance &amp; compliance</span>
          <div className="frameworks__list">
            {FRAMEWORKS.map((framework) => (
              <span className="stroke-tag" key={framework}>
                {framework}
              </span>
            ))}
          </div>
        </div>

        <div className="roles__controls">
          <button type="button" className="roles__control" onClick={() => setOpenRoles([])}>
            Collapse all
          </button>
          <button
            type="button"
            className="roles__control"
            onClick={() => setOpenRoles(allIndices())}
          >
            Expand all
          </button>
        </div>

        <div className="roles">
          {EXPERIENCES.map((role, i) => {
            const open = openRoles.includes(i);
            const panelId = `role-panel-${i}`;

            return (
              <article className="role" key={`${role.company}-${role.years}`}>
                <button
                  type="button"
                  className="role__trigger"
                  onClick={() => toggle(i)}
                  aria-expanded={open}
                  aria-controls={panelId}
                >
                  <span className="role__years">{role.years}</span>
                  <span className="role__identity">
                    <span className="role__title">{role.title}</span>
                    <span className="role__company">{role.company}</span>
                  </span>
                  <span className="role__marker" aria-hidden="true">
                    {open ? '−' : '+'}
                  </span>
                </button>

                {open && (
                  <div className="role__panel" id={panelId}>
                    <p className="role__description">{role.description}</p>
                    <ul className="role__achievements">
                      {role.achievements.map((achievement) => (
                        <li className="role__achievement" key={achievement.slice(0, 40)}>
                          <span className="role__dash" aria-hidden="true">
                            &mdash;
                          </span>
                          <span>{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </article>
            );
          })}
        </div>

        <div className="credentials">
          <div>
            <h3 className="label">Education</h3>
            <p className="credentials__school">{EDUCATION.school}</p>
            <p className="credentials__degree">{EDUCATION.degree}</p>
            <p className="credentials__where">{EDUCATION.where}</p>
          </div>
          <div>
            <h3 className="label">Certifications</h3>
            <ul className="certifications">
              {CERTIFICATIONS.map((certification) => (
                <li key={certification}>{certification}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
