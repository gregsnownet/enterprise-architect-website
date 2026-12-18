import React from 'react';
import { SKILL_GROUPS } from '../content/site';

/** Rendered under the "Capabilities" tab label. */
export default function Skills() {
  return (
    <div className="capabilities">
      {SKILL_GROUPS.map((group) => (
        <div className="card capability" key={group.category}>
          <h3 className="capability__heading">{group.category}</h3>
          <ul className="capability__chips">
            {group.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
