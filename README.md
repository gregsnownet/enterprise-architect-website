# gregsnow.net

The personal site of Gregory Snow — Enterprise IT Solutions Architect, San
Diego. A Create React App build deployed continuously to AWS Amplify Hosting.

## Design

Engineered, not decorative. Three type roles do the work:

- **Archivo** (500/600/700) — headlines, card titles, fact values. Set tight:
  negative tracking from `-0.02em` to `-0.035em`.
- **IBM Plex Sans** (400/500/600) — all body copy and buttons.
- **IBM Plex Mono** (400/500) — every label, kicker, status tag, date, stack
  chip, and number. **This is the signal that carries "technical" — never
  substitute the sans for it.**

Structural rules worth restating, because breaking them is how the look erodes:

- **One accent, cobalt `#1b4dd8`.** Fill on primary buttons and the monogram,
  text on outcomes and links, 1px rules elsewhere. No second accent.
- **Dark chrome, light content.** Header, hero, the contact panel, and the
  footer are near-black `#0f1319`; everything else is white cards on a cool
  `#f6f7f9` ground.
- **Cards are bordered, not shadowed.** There are no box-shadows in this design.
- **Numbered sections.** Each section header is a mono accent numeral (`01`–`05`)
  beside the title, over a hairline rule.
- **Five sections.** About, Projects, Experience, Capabilities, Contact.

Two content removals to respect, so nobody restores them from the resume:
**no clearance information anywhere**, and **no cheeky taglines**. Copy is
direct and forward-looking.

> An earlier iteration of this refresh used a serif editorial style
> ("Classical" — Cormorant Garamond and Lora, gold `#b68235`, dark colophon
> bands with roman numerals). **That direction was rejected** for reading slow
> and considered rather than fast and technical. If you find notes describing
> it, they are obsolete.

The full specification is in
[`design_handoff_site_refresh/README.md`](design_handoff_site_refresh/README.md).
That folder is reference only — `support.js` and `image-slot.js` are prototype
runtime and must never ship (nothing outside `src/` and `public/` is bundled,
so they can't).

## Layout

| Path | What it is |
| --- | --- |
| `src/App.js` | Composition and hash routing |
| `src/components/` | One component per region of the page |
| `src/content/site.js` | All copy, as static data — final and copy-edited |
| `src/content/shots.js` | Project screenshot map (see `src/assets/README.md`) |
| `src/index.css` | Design tokens and global ground |
| `src/styles/site.css` | Every component style |
| `amplify.yml` | Build spec (note: the Amplify Console's stored buildSpec currently overrides this — see DEPLOYMENT.md) |

Content is static module data, never state. The only state is the active tab,
the open Experience rows, and the contact form's fields.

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
regressed before: all six Experience roles expanded on first paint (39
bullets), and the résumé PDF actually reachable in production.
