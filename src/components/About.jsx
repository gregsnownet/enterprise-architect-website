import React from 'react';
import { ABOUT_PARAGRAPHS, ACCOMPLISHMENTS, GOALS } from '../content/site';

export default function About() {
  return (
    <section className="section">
      <div className="wrap section__inner">
        <div className="about__prose">
          {ABOUT_PARAGRAPHS.map((paragraph) => (
            <p key={paragraph.slice(0, 40)}>{paragraph}</p>
          ))}
        </div>

        <hr className="rule" />
        <h3 className="label">Selected accomplishments</h3>
        <ol className="accomplishments">
          {ACCOMPLISHMENTS.map((text, i) => (
            <li className="accomplishment" key={text.slice(0, 40)}>
              <span className="accomplishment__n">{String(i + 1).padStart(2, '0')}</span>
              <span className="accomplishment__text">{text}</span>
            </li>
          ))}
        </ol>

        <hr className="rule" />
        <h3 className="label" style={{ marginBottom: 26 }}>
          Where I&rsquo;m headed
        </h3>
        <div className="goals">
          {GOALS.map((goal) => (
            <div className="goal" key={goal.title}>
              <h4 className="goal__title">{goal.title}</h4>
              <p className="goal__text">{goal.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
