import React from 'react';

/**
 * The colophon band that opens every section: a full-bleed near-black strip
 * with a gold roman numeral ghosted behind the title, before the page drops
 * back to paper ground. The dark/light rhythm is the design.
 */
export default function Band({ numeral, chapter, title, standfirst }) {
  return (
    <div className="band">
      <span className="band__numeral" aria-hidden="true">
        {numeral}
      </span>
      <div className="wrap band__inner">
        <p className="band__chapter">{chapter}</p>
        <h2 className="band__title">{title}</h2>
        {standfirst && <p className="band__standfirst">{standfirst}</p>}
      </div>
    </div>
  );
}
