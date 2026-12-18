import React from 'react';
import { FACTS, HERO, SITE } from '../content/site';

/** Persistent. The blueprint grid, cobalt glow and caret are decoration only. */
export default function Hero({ onNavigate }) {
  return (
    <section className="hero">
      <span className="hero__glow" aria-hidden="true" />

      <div className="wrap hero__main">
        <div className="hero__lede">
          <p className="hero__kicker">{HERO.kicker}</p>
          <h1 className="hero__headline">
            {HERO.headline} <span className="hero__accent">{HERO.headlineAccent}</span>
            <span className="hero__caret" aria-hidden="true" />
          </h1>
          <p className="hero__text">{HERO.lead}</p>
          <div className="hero__actions">
            <a className="btn btn--primary" href="#/projects" onClick={onNavigate}>
              {HERO.primaryCta}
            </a>
            <a className="btn btn--ghost" href={`mailto:${SITE.email}`}>
              {HERO.secondaryCta}
            </a>
          </div>
        </div>

        {/* A terminal-style profile card: keys are the fact labels in
            snake_case, values set in Archivo. */}
        <div className="terminal">
          <div className="terminal__bar">
            <span>~/gregsnow</span>
            <span>profile</span>
          </div>
          <div className="terminal__body">
            <p className="terminal__prompt">$ whoami --verbose</p>
            <dl className="terminal__facts">
              {FACTS.map((fact) => (
                <div className="fact" key={fact.label}>
                  <dt className="fact__key">{fact.label.toLowerCase().replace(/ /g, '_')}:</dt>
                  <dd className="fact__value">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      <div className="hero__proof">
        <div className="wrap">
          {HERO.proof.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
