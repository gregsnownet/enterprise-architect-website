# gregsnow.net

The personal site of Gregory Snow — Solution Architect, San Diego. A Create
React App build deployed continuously to AWS Amplify Hosting.

## Design

The site follows **Classical**, an editorial design system: Cormorant Garamond
display type over Lora body copy, justified prose, hairline rules carrying the
structure, and accent color applied as **stroke — never fill**. Each section
opens with a *colophon band* — a full-bleed warm near-black strip with a gold
roman numeral ghosted behind the title — then drops to paper ground. That
dark/light rhythm is the design; don't lighten the bands.

Three rules worth restating, because breaking them is how the look erodes:

- **Color is stroke.** No filled buttons, no tinted cards, no gradients, no
  shadows. The only large fills are paper (`#f3f2f2`) and near-black (`#16130d`).
- **No component library and no sans-serif.** Bold is never used — weight caps
  at Cormorant 600, and emphasis comes from italics and size.
- **Five sections.** About, Projects, Experience, Skills, Contact. An earlier
  version had eight; that was the problem.

The full specification lives in
[`design_handoff_site_refresh/README.md`](design_handoff_site_refresh/README.md),
with the design system's own guide and token sheet beside it in
`design-reference/`. That folder is reference only — `support.js` and
`image-slot.js` are prototype runtime and must never ship (nothing outside
`src/` and `public/` is bundled, so they can't).

## Layout

| Path | What it is |
| --- | --- |
| `src/App.js` | Composition and hash routing |
| `src/components/` | One component per region of the page |
| `src/content/site.js` | All copy, as static data — final and copy-edited |
| `src/content/shots.js` | Project screenshot map (see `src/assets/README.md`) |
| `src/index.css` | Design tokens and global ground |
| `src/styles/site.css` | Every component style |
| `amplify.yml` | Build spec and security/cache headers |

Content is static module data, never state. The only state on the site is the
active tab, the open Experience rows, and the contact form's fields.

## Develop

```bash
npm install
npm start          # http://localhost:3000
npm run build      # production build into build/
```

Sections are hash routes — `/#/projects`, `/#/experience`, and so on — so they
are shareable and deep-linkable without a server-side rewrite.

## Publish

Push to `main`; Amplify builds and deploys. Run the pre-publish checklist in
[DEPLOYMENT.md](DEPLOYMENT.md) first — especially the two items that have
regressed before: all six Experience roles expanded on first paint (39 bullets),
and the résumé PDF actually present in `public/`.
