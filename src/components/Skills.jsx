import React from 'react';
import { SKILL_GROUPS } from '../content/site';

export default function Skills() {
  return (
    <section className="section">
      <div className="wrap section__inner section__inner--medium-top skills">
        {SKILL_GROUPS.map((group) => (
          <div key={group.category}>
            <h3 className="skills__heading">{group.category}</h3>
            <ul>
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
