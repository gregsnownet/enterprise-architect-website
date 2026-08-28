/**
 * Project screenshots.
 *
 * Keys match the `slot` field on each project in `site.js`. A project renders
 * its `.plate` only when a screenshot is present here, so the Projects section
 * degrades cleanly while the remaining images are still being captured — and
 * "AI Recipe Book" (In ideation) has no slot at all, by design.
 *
 * To add a screenshot:
 *   1. Drop the file in `src/assets/` (bundled and fingerprinted into
 *      /static/, so it picks up the one-year immutable cache from amplify.yml —
 *      unlike anything in public/).
 *   2. Uncomment the matching import and map entry below.
 *
 * Alt text lives on the project (`shotAlt` in site.js), not here.
 */

// import sdclinic from '../assets/sdclinic.png';
// import moderatePopulist from '../assets/moderate-populist.png';
import wineReader from '../assets/wine-reader.png';
import notesReminders from '../assets/notes-reminders.png';
import chessTutor from '../assets/chess-tutor.png';

const SHOTS = {
  // 'shot-sdclinic': sdclinic,
  // 'shot-moderate-populist': moderatePopulist,
  'shot-wine-reader': wineReader,
  'shot-notes-reminders': notesReminders,
  'shot-chess-tutor': chessTutor
};

export default SHOTS;
