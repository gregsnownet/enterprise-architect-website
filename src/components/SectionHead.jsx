import React from 'react';

/**
 * Opens every section: a mono accent numeral beside the title, over a
 * hairline rule. This replaced the dark colophon band of the rejected
 * editorial direction — chrome stays dark, content stays light.
 */
export default function SectionHead({ numeral, title, standfirst }) {
  return (
    <header className="section__head-wrap">
      <div className="section__head">
        <span className="section__numeral">{numeral}</span>
        <h2 className="section__title">{title}</h2>
      </div>
      {standfirst && <p className="section__standfirst">{standfirst}</p>}
    </header>
  );
}
