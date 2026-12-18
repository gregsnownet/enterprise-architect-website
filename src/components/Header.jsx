import React from 'react';
import { SITE, TABS } from '../content/site';

/** Persistent, sticky. Mono, numbered nav; active tab is a tinted pill with an accent underline. */
export default function Header({ tab, onNavigate }) {
  return (
    <header className="header">
      <div className="wrap header__inner">
        <div className="brand">
          <span className="brand__monogram" aria-hidden="true">
            {SITE.monogram}
          </span>
          <span className="brand__text">
            <span className="brand__name">{SITE.name}</span>
            <span className="brand__role">{SITE.role}</span>
          </span>
        </div>
        <nav className="nav" aria-label="Sections">
          {TABS.map((t) => (
            <a
              key={t.key}
              className="nav__link"
              href={`#/${t.key}`}
              aria-current={tab === t.key ? 'page' : undefined}
              onClick={onNavigate}
            >
              <span className="nav__n">{t.numeral}</span>
              {t.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
