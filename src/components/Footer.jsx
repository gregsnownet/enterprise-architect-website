import React from 'react';
import { FOOTER_TEXT, SITE } from '../content/site';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <p className="footer__text">{FOOTER_TEXT}</p>
        <span className="footer__mark">
          {SITE.domain} · {SITE.year}
        </span>
      </div>
    </footer>
  );
}
