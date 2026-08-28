# Project screenshots

One app screenshot per built project. Nothing else: no icons, no illustrations.

| File | Project | Frame | Status |
| --- | --- | --- | --- |
| `sdclinic.png` | sdclinic.ai | 300px wide, 16 / 10 | **needed** |
| `moderate-populist.png` | Moderate Populist | 300px wide, 16 / 10 | **needed** |
| `wine-reader.png` | Wine Reader | 190px wide, 9 / 16 | present |
| `notes-reminders.png` | Notes & Reminders | 190px wide, 9 / 16 | present |
| `chess-tutor.png` | Chess Tutor | 190px wide, 9 / 16 | present |

"AI Recipe Book" is the *In ideation* entry and deliberately has no screenshot.

The three iOS shots were downscaled from 1320×2868 iPhone captures to 400px
wide — roughly 2× the rendered plate width, which keeps them sharp on retina
without shipping a megabyte per thumbnail. Do the same for anything you add:
capture at 2× the frame width or better, then downscale.

Note the frames are `9 / 16` while modern iPhone captures are ~`9 / 19.5`, so
`object-fit: cover` trims roughly 9% from the top and bottom of each. That
takes the status bar off the top; check that it isn't cutting anything that
matters at the bottom.

Each image is drawn inside a `.plate` — a 6px surface-colored mat, a hairline
outline, and a warm archival grade (`sepia(0.22) saturate(0.82) contrast(1.05)`).
No rounded corners, no drop shadows, no device frames.

After adding a file, uncomment its import and map entry in
[`src/content/shots.js`](../content/shots.js), and write its alt text as
`shotAlt` on the project in [`src/content/site.js`](../content/site.js) —
name the app and the screen, describing what is actually visible.
