import React from 'react';

/**
 * Opens every section: a mono accent numeral beside the title, over a
 * hairline rule, with the section's address set right in mono.
 */
export default function SectionHead({ numeral, title, path, domain, standfirst }) {
  return (
    <header className="section__head-wrap">
      <div className="section__head">
        <span className="section__numeral">{numeral}</span>
        <h2 className="section__title">{title}</h2>
        {path && (
          <span className="section__path">
            {domain}/{path}
          </span>
        )}
      </div>
      {standfirst && <p className="section__standfirst">{standfirst}</p>}
    </header>
  );
}
