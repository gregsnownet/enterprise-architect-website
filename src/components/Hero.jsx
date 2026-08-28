import React from 'react';
import { FACTS, HERO, SITE } from '../content/site';

/** Persistent. The ghost monogram is decoration and stays out of the a11y tree. */
export default function Hero({ onNavigate }) {
  return (
    <section className="hero">
      <span className="hero__ghost" aria-hidden="true">
        {SITE.monogram}
      </span>

      <div className="wrap hero__main">
        <div className="hero__lede">
          <p className="hero__kicker">{HERO.kicker}</p>
          <h1 className="hero__headline">{HERO.headline}</h1>
          <p className="hero__text">{HERO.lead}</p>
          <div className="hero__actions">
            <a className="btn btn--gold-on-dark" href="#/projects" onClick={onNavigate}>
              {HERO.primaryCta}
            </a>
            <a className="btn btn--paper-on-dark" href={`mailto:${SITE.email}`}>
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

      <div className="hero__strip">
        <div className="wrap">
          {HERO.strip.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
