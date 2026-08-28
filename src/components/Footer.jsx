import React from 'react';
import { COLOPHON, SITE } from '../content/site';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div>
          <p className="footer__title">Colophon</p>
          <p className="footer__colophon">{COLOPHON}</p>
        </div>
        <span className="footer__mark">
          {SITE.domain} · {SITE.year}
        </span>
      </div>
    </footer>
  );
}
