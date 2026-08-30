/**
 * Project screenshots.
 *
 * Keys match the `slot` field on each project in `site.js`. A project renders
 * its plate only when a screenshot is present here — "AI Recipe Book"
 * (In design) has no slot at all, by design.
 *
 * Files live in `src/assets/` so the bundler fingerprints them into /static/
 * and they inherit the one-year immutable cache from amplify.yml; anything in
 * public/ only gets the generic header rule.
 *
 * Alt text lives on the project (`shotAlt` in site.js), not here.
 */

import sdclinic from '../assets/sdclinic.png';
import moderatePopulist from '../assets/moderate-populist.png';
import wineReader from '../assets/wine-reader.png';
import notesReminders from '../assets/notes-reminders.png';
import chessTutor from '../assets/chess-tutor.png';

const SHOTS = {
  'shot-sdclinic': sdclinic,
  'shot-moderate-populist': moderatePopulist,
  'shot-wine-reader': wineReader,
  'shot-notes-reminders': notesReminders,
  'shot-chess-tutor': chessTutor
};

export default SHOTS;
