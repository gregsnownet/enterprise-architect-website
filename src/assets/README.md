# Project screenshots

One screenshot per built project. Nothing else: no icons, no illustrations.

| File | Project | Frame |
| --- | --- | --- |
| `sdclinic.png` | sdclinic.ai | 380px wide, 3158 / 1520 |
| `moderate-populist.png` | Moderate Populist | 380px wide, 2504 / 1568 |
| `wine-reader.png` | Wine Reader | 200px wide, 9 / 16 |
| `notes-reminders.png` | Notes & Reminders | 200px wide, 9 / 16 |
| `chess-tutor.png` | Chess Tutor | 200px wide, 9 / 16 |

"AI Recipe Book" is the *In design* entry and deliberately has no screenshot —
an empty frame there would contradict the point.

All five are downscaled to roughly 2x their rendered plate width, which keeps
them sharp on retina without shipping a megabyte per thumbnail: the two web
captures to 760px, the three iOS captures to 400px. Do the same for anything
you add.

The iOS frames are `9 / 16` while modern iPhone captures are ~`9 / 19.5`, so
`object-fit: cover` trims roughly 9% from the top and bottom of each. That
takes the status bar off the top; check it isn't cutting anything that matters
at the bottom.

Each image sits in a `.plate` — a 1px border at `rgba(15,19,25,0.12)` and a
10px radius, clipped with `overflow: hidden`. **True colour: no filter, no
device frame, no drop shadow.** Do not hotlink external screenshots; that was
tried with `https://sdclinic.ai/og.png` and failed cross-origin, rendering a
dead grey box.

After adding a file, add its import and map entry in
[`src/content/shots.js`](../content/shots.js), and write its alt text as
`shotAlt` on the project in [`src/content/site.js`](../content/site.js) —
name the app and the screen, describing what is actually visible.
