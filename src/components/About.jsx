import React from 'react';
import { ABOUT_PARAGRAPHS, ACCOMPLISHMENTS, CERT_CALLOUT, GOALS, MISSION } from '../content/site';

export default function About() {
  return (
    <div>
      <div className="about__intro">
        <div className="about__prose">
          {ABOUT_PARAGRAPHS.map((paragraph) => (
            <p key={paragraph.slice(0, 40)}>{paragraph}</p>
          ))}
        </div>

        <aside className="card cert-callout">
          <p className="cert-callout__kicker">{CERT_CALLOUT.kicker}</p>
          <h3 className="cert-callout__title">{CERT_CALLOUT.title}</h3>
          <p className="cert-callout__body">{CERT_CALLOUT.body}</p>
        </aside>
      </div>

      <section className="mission">
        <h3 className="label">Navy enterprise cloud — what I deliver</h3>
        <div className="mission__grid">
          {MISSION.map((item, i) => (
            <div className="card card--hover mission__card" key={item.title}>
              <p className="mission__n">{String(i + 1).padStart(2, '0')}</p>
              <h4 className="goal__title">{item.title}</h4>
              <p className="goal__text">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="impact">
        <h3 className="label">Selected impact</h3>
        <ol className="impact__list">
          {ACCOMPLISHMENTS.map((text, i) => (
            <li className="impact__item" key={text.slice(0, 40)}>
              <span className="impact__n">{String(i + 1).padStart(2, '0')}</span>
              <span className="impact__text">{text}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="goals">
        <h3 className="label">Where I am headed</h3>
        <div className="goals__grid">
          {GOALS.map((goal) => (
            <div className="card card--hover goal" key={goal.title}>
              <h4 className="goal__title">{goal.title}</h4>
              <p className="goal__text">{goal.description}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
