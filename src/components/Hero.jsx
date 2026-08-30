import React from 'react';
import { FACTS, HERO, SITE } from '../content/site';

/** Persistent. The blueprint grid and cobalt glow are decoration only. */
export default function Hero({ onNavigate }) {
  return (
    <section className="hero">
      <span className="hero__glow" aria-hidden="true" />

      <div className="wrap hero__main">
        <div className="hero__lede">
          <p className="hero__kicker">{HERO.kicker}</p>
          <h1 className="hero__headline">{HERO.headline}</h1>
          <p className="hero__text">{HERO.lead}</p>
          <div className="hero__actions">
            <a className="btn btn--primary" href="#/projects" onClick={onNavigate}>
              {HERO.primaryCta}
            </a>
            <a className="btn btn--ghost-on-dark" href={`mailto:${SITE.email}`}>
              {HERO.secondaryCta}
            </a>
          </div>
        </div>

        <dl className="hero__facts">
          {FACTS.map((fact) => (
            <div className="fact" key={fact.label}>
              <dt className="fact__label">{fact.label}</dt>
              <dd className="fact__value">{fact.value}</dd>
            </div>
          ))}
        </dl>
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
