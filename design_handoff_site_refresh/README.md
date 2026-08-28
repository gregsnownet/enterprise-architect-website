# Handoff: gregsnow.net refresh — editorial redesign + Projects section

## Overview

A full visual and structural refresh of **gregsnow.net**, the personal site of Gregory Snow (Solution Architect, San Diego). Two goals drove it:

1. **Stop looking AI-generated.** The previous site used a Material UI dark theme with gradient hero, glass cards, and eight tabs — the default vocabulary of generated portfolio sites. The refresh replaces it with a deliberate editorial/typographic system (see *Design language*).
2. **Foreground the AI-development story.** A new **Projects** section presents six side projects, each framed *idea → what was built → outcome*, showing the arc from ideation to shipped software with AI in the loop.

Eight tabs were consolidated to five: About, Projects, Experience, Skills, Contact. (Accomplishments and Goals folded into About; "About this site" and "Insights" retired.)

Content was subsequently reconciled against Greg's 2026 resume, which corrected several facts the old site had wrong. **Where this README and the old site disagree, this README is right** — see *Content corrections* below.

**Target deployment:** the existing `gregsnownet/enterprise-architect-website` repo (Create React App), continuously deployed to **AWS Amplify Hosting** at gregsnow.net.

## About the Design Files

The files in `design-reference/` are **design references authored in HTML** — a working prototype of the intended look, copy, and behavior. They are **not production code to copy directly.**

`Gregory Snow Site.dc.html` is a component-format HTML file: a markup template plus a JavaScript class holding all content arrays and interaction logic. It runs in a browser for reference but depends on a local runtime (`support.js`) that must **not** ship to production.

**The task is to recreate this design in the target codebase** — the existing Create React App project — using its own patterns. Specifically:

- Rebuild the markup as React components (`src/components/*.jsx` or your existing structure).
- **Lift the content verbatim** from the `<script data-dc-script>` block at the bottom of the design file: the `PROJECTS`, `ACCOMPLISHMENTS`, `GOALS`, `EXPERIENCES`, `SKILL_GROUPS`, `CERTIFICATIONS`, `FACTS`, and `TABS` arrays are final, copy-edited content. Move them into a `src/content/` module as plain data. Do not paraphrase or regenerate this copy.
- The prototype uses inline styles throughout (a constraint of its authoring environment). **In production, prefer CSS Modules, a stylesheet, or styled-components** with the tokens below as CSS custom properties. Do not ship 400 lines of inline style objects.
- **Remove Material UI** from the parts you rebuild. The design intentionally uses no component library — it is hairlines, type, and outlined controls. Leaving MUI's baseline in place will fight the design (its font stack, elevation, and button fills especially).

## Fidelity

**High-fidelity.** Colors, typography, spacing, and interaction states are final and exact. Recreate pixel-faithfully. Every value you need is in *Design Tokens* below; `design-reference/classical-tokens.css` is the token stylesheet the design was built against, and `classical-design-system.md` explains the system's intent.

## Design language

The design follows **Classical**, an editorial design system: Cormorant Garamond display type over Lora body copy, justified prose at a comfortable measure, hairline rules carrying structure, and accent color applied as **stroke — never fill**. Photographs, if ever added, get matted in a `.plate` wrapper.

The distinguishing device is the **colophon band**: each section opens with a full-bleed warm near-black band carrying a gold roman numeral ghosted behind the section title, then drops to paper ground for the content. This produces a dark/light rhythm as you move through the site and is where the site's contrast and personality come from. Preserve it.

Personality details that are deliberate, not decoration — keep all of them:

- A `GS` monogram in a 34px gold-hairline box in the header.
- A huge `GS` ghosted at 38vw behind the hero, gold at 7% opacity.
- Roman numerals I–V per section, ghosted at 15% opacity, bottom-aligned and bleeding below the band's edge (`bottom: -0.28em`).
- A "Chapter one/two/three…" kicker above each section title.
- A hero footer strip: `32.7157° N, 117.1611° W · Twenty years in IT · Ships code on weekends`.
- A **Colophon** footer block: *"Set in Cormorant Garamond and Lora. Written, built, and deployed by me — React on AWS, with an AI pair and no template. San Diego, California."* with `gregsnow.net · MMXXVI` set in tabular caps opposite.
- Figures set tabular (`font-feature-settings: 'tnum'`) on all numerals, kickers, and dates; running prose keeps its default text figures.
- Numbers spelled as words where they read better ("Twenty" for years in IT).

## Screens / Views

The site is a single page with five tab-switched sections. The header and hero are persistent; exactly one section renders at a time beneath them; the footer is persistent.

Shared page frame:

- **Content column:** `max-width: 1120px; margin: 0 auto`.
- **Horizontal gutter (every band, header, and footer):** `padding-left/right: clamp(20px, 5vw, 44px)`. This value is used consistently so the dark bands' numerals align to the same edge as body text.
- **Body background:** `#16130d` (so overscroll shows dark, not white). Content wrapper background `#f3f2f2`.

### 1. Header — persistent, sticky

- `background: #16130d`, `color: #f2eee6`, `border-bottom: 1px solid rgba(242,238,230,0.14)`, `position: sticky; top: 0; z-index: 30`.
- Inner: flex row, `flex-wrap: wrap`, `align-items: center`, `justify-content: space-between`, `gap: 8px 32px`, `min-height: 66px`.
- **Left — brand:** flex row, `gap: 14px`, `padding: 10px 0`.
  - Monogram: `34 × 34px`, `display: grid; place-items: center`, `border: 1px solid #b68235`, `radius: 3px`, Cormorant `14px`, `letter-spacing: 0.06em`, `color: #d9a75e`, tabular. Text: `GS`.
  - Name block: column, `line-height: 1.2`. Name — Cormorant `20px`, `letter-spacing: 0.01em`: "Gregory Snow". Below — `10px`, `letter-spacing: 0.18em`, uppercase, `rgba(242,238,230,0.5)`: "Solution Architect · San Diego".
- **Right — nav:** flex row, `gap: 2px`, wraps. Five buttons: About, Projects, Experience, Skills, Contact.
  - Each: transparent, no border, `padding: 22px 13px`, Cormorant `17px`, `letter-spacing: 0.02em`, `cursor: pointer`.
  - Inactive `color: rgba(242,238,230,0.52)`; hover `#f2eee6`; **active** `color: #f2eee6` plus `box-shadow: inset 0 -2px 0 #b68235` (a 2px gold underline — not a background fill).

### 2. Hero — persistent

- `background: #16130d`, `color: #f2eee6`, `position: relative; overflow: hidden`.
- **Ghost monogram:** `position: absolute; right: -2vw; top: -6vw`, Cormorant weight 300, `font-size: 38vw`, `line-height: 0.72`, `color: rgba(217,167,94,0.07)`, `pointer-events: none; user-select: none`, tabular. Text `GS`. Must be `aria-hidden`.
- **Main row:** `padding: clamp(56px,9vw,104px) [gutter] clamp(40px,5vw,60px)`, flex, `flex-wrap: wrap`, `gap: 48px 72px`, `align-items: flex-end`.
  - **Left column** `flex: 3 1 420px; min-width: 0`:
    - Kicker: `margin-bottom: 30px`, `10.5px`, `letter-spacing: 0.2em`, uppercase, `#d9a75e`, tabular — "Enterprise architecture · Navy Enterprise Networks · AI-built software".
    - `h1`: Cormorant **weight 300** (display sizes take the light cut), `font-size: clamp(38px, 7vw, 80px)`, `line-height: 1.02`, `letter-spacing: -0.022em`, `margin-bottom: 30px`, `text-wrap: balance` — "I architect enterprise systems — and lately I build the software myself."
    - Lead paragraph: `max-width: 54ch`, `18.5px`, `rgba(242,238,230,0.76)` — "Twenty years designing IT for defense, healthcare, and legal organizations. Today I lead technical delivery for a 90-person team on Navy Enterprise Networks, and I use AI coding tools daily to take an idea from whiteboard to deployed software in days rather than quarters."
    - Buttons row: flex, `gap: 12px`, wraps, `margin-top: 36px`.
      - Primary (outlined, **never filled**): `border: 1px solid #b68235`, transparent background, `color: #d9a75e`, Cormorant 600 `15px`, `letter-spacing: 0.02em`, `padding: 12px 24px`, `radius: 4px`; hover `background: rgba(217,167,94,0.14)`. Label "Six projects, most built with AI" → switches to the Projects tab.
      - Secondary: `border: 1px solid rgba(242,238,230,0.28)`, `color: #f2eee6`, same metrics; hover `background: rgba(242,238,230,0.08)`. Label "Get in touch" → `mailto:gregoryasnow@gmail.com`.
  - **Right column — facts** `flex: 1 1 250px; min-width: 0`: a `dl`, `border-top: 1px solid rgba(242,238,230,0.2)`; each row `padding: 13px 0` with matching `border-bottom`. Label: `10px`, `letter-spacing: 0.18em`, uppercase, `rgba(242,238,230,0.48)`, `margin-bottom: 3px`. Value: Cormorant `23px`, `line-height: 1.2`, `#f2eee6`, tabular. Rows: Years in IT → "Twenty"; **Clearance → "Top Secret / SCI, active"**; Current focus → "Navy Enterprise Networks"; Based in → "San Diego, California". The clearance line is the highest-value fact on the page for a cleared-work audience — do not drop it or bury it below the fold.
- **Hero footer strip:** `border-top: 1px solid rgba(242,238,230,0.14)`, `padding: 14px [gutter]`, flex wrap, `gap: 6px 28px`, `10.5px`, `letter-spacing: 0.16em`, uppercase, `rgba(242,238,230,0.44)`, tabular. Three spans as listed under *Design language*.

### 3. Colophon band — repeats per section

One per section, identical structure, differing only in numeral, chapter word, title, and standfirst.

- `background: #16130d`, `color: #f2eee6`, `position: relative; overflow: hidden`.
- **Ghost numeral:** absolute, `right: [gutter]`, `bottom: -0.28em`, Cormorant weight 300, `font-size: clamp(96px, 15vw, 190px)`, `line-height: 0.8`, `color: rgba(217,167,94,0.15)`, non-interactive, `aria-hidden`, tabular.
- Inner `padding: clamp(38px,5vw,56px) [gutter]`.
- Chapter kicker: `10.5px`, `letter-spacing: 0.2em`, uppercase, `#d9a75e`, `margin-bottom: 10px`.
- `h2`: Cormorant weight 300, `clamp(32px,5vw,52px)`, `line-height: 1.06`, `letter-spacing: -0.018em`.
- Standfirst (all but About): `max-width: 58ch`, `17.5px`, `rgba(242,238,230,0.7)`, `margin-top: 16px`.

| № | Chapter | Title | Standfirst |
|---|---|---|---|
| I | Chapter one | About | *(none)* |
| II | Chapter two | Projects | "Side projects from the past several months — each one a problem I actually had, built with an AI pair, taken as far as it deserved to go. One of them is deliberately still an idea." |
| III | Chapter three | Experience | "Twenty years, six roles, one long argument with legacy infrastructure. Open any role for the full detail." |
| IV | Chapter four | Skills | "Things I have used in earnest, not things I have read about." |
| V | Chapter five | Contact | "Hiring, speaking, mentorship, or a technical argument — all welcome. I read everything that comes in." |

### 4. About (I)

Paper ground `#f3f2f2`, `padding: clamp(44px,6vw,72px) [gutter]`.

- **Three prose paragraphs** in a `max-width: 74ch` column: `19px`, `text-align: justify`, `hyphens: auto`, `margin-bottom: 20px` (last `0`). Full text in the design file — the third paragraph is the pivot to the Projects story.
- Divider: `1px` `rgba(32,31,29,0.16)`, `margin: clamp(40px,5vw,56px) 0 30px`.
- **Selected accomplishments** — `h3` Cormorant 600 `12px`, `letter-spacing: 0.18em`, uppercase, `rgba(32,31,29,0.6)`. Then an `ol` (`list-style: none`), `max-width: 82ch`; each `li` is a `46px / 1fr` grid with `gap: 18px`, `padding: 17px 0`, `border-top: 1px solid rgba(32,31,29,0.12)`. Numeral: Cormorant `16px`, `#b68235`, tabular, zero-padded (`01`…`06`), `padding-top: 3px`. Text `17px`, `rgba(32,31,29,0.86)`. Six items.
- Second divider, then **"Where I'm headed"** — same `h3` treatment, then a grid `repeat(auto-fit, minmax(min(100%,235px), 1fr))`, `gap: 30px`. Each card: `border-top: 2px solid #b68235`, `padding-top: 15px`, title Cormorant 600 `22px` / `line-height: 1.14`, body `16px` `rgba(32,31,29,0.74)`. Four items. **No card fills, no box shadows.**

### 5. Projects (II) — the section this refresh exists for

Paper ground, `padding: clamp(24px,4vw,44px) [gutter] clamp(44px,6vw,72px)`.

Six `article` rows, each `border-bottom: 1px solid rgba(32,31,29,0.16)`, `padding: clamp(26px,3.5vw,38px) 0`, laid out as flex `wrap` with `gap: 12px 24px`:

- **Numeral:** `flex: 0 0 46px`, Cormorant `16px`, `#b68235`, tabular, `padding-top: 9px` (`01`…`06`).
- **Body:** `flex: 1 1 340px; min-width: 0`.
  - **Title row:** flex, `align-items: baseline`, `justify-content: space-between`, `gap: 16px`, wraps, `margin-bottom: 12px`. Title `h3` Cormorant 600 `clamp(24px,3vw,30px)`, `line-height: 1.1`, `letter-spacing: -0.012em`.
  - **Status tag:** `10.5px`, `letter-spacing: 0.16em`, uppercase, `white-space: nowrap`, `padding: 4px 11px`, `radius: 4px`. Normal state: `color: #7d5411`, `border: 1px solid #b68235`. The **"In ideation"** status is special-cased: `color: rgba(32,31,29,0.55)` with `border: 1px dashed rgba(32,31,29,0.35)` — the dashed rule signals unbuilt. Keep this distinction.
  - **Idea line** (the framing device): `18px`, *italic*, `rgba(32,31,29,0.74)`, `border-left: 2px solid #b68235`, `padding-left: 16px`, `max-width: 58ch`, `margin-bottom: 16px`.
  - **Description:** `17px`, `rgba(32,31,29,0.84)`, `max-width: 64ch`, justified with hyphens, `margin-bottom: 14px`.
  - **Outcome:** `16px`, `color: #7d5411` (the deep accent step — the accent itself fails contrast at body size), `max-width: 64ch`, `margin-bottom: 18px`.
  - **Stack list:** flex wrap, `gap: 8px 10px`. Each item `11.5px`, `letter-spacing: 0.08em`, uppercase, `rgba(32,31,29,0.6)`, `border-bottom: 1px solid rgba(182,130,53,0.6)`, `padding-bottom: 3px`. Underline only — no chips, no pills, no filled badges.
  - **Live link** (only where the project has a public URL): `margin-top: 18px`, `15.5px`. The anchor carries `letter-spacing: 0.02em` and a `1px solid rgba(182,130,53,0.6)` bottom border with `padding-bottom: 2px`, followed by a `↗` glyph in `rgba(32,31,29,0.45)` at `margin-left: 8px`. Currently one project has one: **Moderate Populist → https://www.moderatepopulist.org** — the canonical host is `www`, per the repo's own SEO docs, so link it exactly and not the apex. Opens in a new tab with `rel="noopener"`.
- **Screenshot plate:** a third flex column after the body, `flex: 0 1 auto; min-width: 0; padding-top: 6px`. Inside it a wrapper carrying the design system's **`.plate`** class (`border: 6px solid var(--color-surface)`, `outline: 1px solid var(--color-divider)`, `filter: sepia(0.22) saturate(0.82) contrast(1.05)`), sized `width: <per-project>; max-width: 100%; aspect-ratio: <per-project>`, with the screenshot filling it `object-fit: cover`.
  - Web projects (sdclinic.ai, Moderate Populist): `300px` wide at `16 / 10`.
  - iOS projects (Wine Reader, Notes & Reminders, Chess Tutor): `190px` wide at `9 / 16`.
  - **AI Recipe Book has no plate.** It is the "In ideation" entry; an empty frame there would contradict the point. Five plates, six projects.
  - In the prototype these are drag-and-drop `<image-slot>` placeholders so Greg can fill them. **In production they are ordinary `<img>` tags** — export the filled images and commit them under `public/` or `src/assets/`. Do not ship `image-slot.js`. Every image needs real alt text naming the app and the screen.
  - The `.plate` sepia grade warms the app UI colors slightly. That is deliberate and on-brand — keep it unless Greg says otherwise. If he wants true color, drop only the `filter` and keep the mat and outline.
- **Closing line** after the list: `margin-top: 26px`, `16px`, `rgba(32,31,29,0.62)` — "More in the workshop. For the technical detail on any of these, [ask me directly](mailto:gregoryasnow@gmail.com)."

The six projects, in order, with status: **sdclinic.ai** (Pre-launch) · **Moderate Populist** (Live) · **Wine Reader** (Working build) · **Notes & Reminders** (In testing) · **Chess Tutor** (Prototype) · **AI Recipe Book** (In ideation). Full `idea` / `description` / `outcome` / `stack` for each is in the `PROJECTS` array — take it verbatim.

### 6. Experience (III)

Paper ground, same padding as Projects. **Six** accordion rows, and **all six are expanded on load** — see the note on defaults below.

Before the accordion, two blocks lifted from the resume:

- **Career summary:** one paragraph, `max-width: 74ch`, `19px`, justified with hyphens, `margin-bottom: 26px`. Text is in the `SUMMARY` constant — take it verbatim.
- **Governance & compliance row:** `padding: 20px 0 24px` between `1px` `rgba(32,31,29,0.16)` rules, `margin-bottom: 8px`, flex wrap `gap: 14px 28px`, `align-items: baseline`. Label `flex: 0 0 auto`, Cormorant 600 `12px`, `letter-spacing: 0.18em`, uppercase, `rgba(32,31,29,0.6)` — "Governance & compliance". Then `flex: 1 1 300px` holding the `FRAMEWORKS` items as gold-underlined caps, identical styling to the project stack items (`11.5px`, `letter-spacing: 0.08em`, uppercase, `rgba(32,31,29,0.62)`, `border-bottom: 1px solid rgba(182,130,53,0.6)`, `padding-bottom: 3px`), `gap: 9px 14px`. Eight items: NIST SP 800-53 · NIST SP 800-171 · RMF · DISA STIG · CMMC readiness · Zero Trust & segmentation · DFARS · HIPAA / PCI.
- **Expand/collapse controls:** a right-aligned flex row (`justify-content: flex-end`, `gap: 14px`, `margin-bottom: 4px`) with two text buttons, "Collapse all" then "Expand all": `10.5px`, `letter-spacing: 0.16em`, uppercase, `rgba(32,31,29,0.5)`, `border-bottom: 1px solid rgba(182,130,53,0.4)`, `padding: 6px 0`, transparent; hover `#7d5411`.

- Row: `border-bottom: 1px solid rgba(32,31,29,0.16)`, `padding: 26px 0`.
- **Trigger** is a full-width transparent `button` (keyboard-accessible by construction — do not rebuild as a `div`): flex wrap, `gap: 6px 24px`, `align-items: baseline`, `text-align: left`, `cursor: pointer`.
  - Dates: `flex: 0 0 auto; min-width: 140px`, `11.5px`, `letter-spacing: 0.14em`, uppercase, `rgba(32,31,29,0.52)`, tabular.
  - Title block `flex: 1 1 220px; min-width: 0`: title Cormorant 600 `clamp(22px,2.6vw,26px)` / `line-height: 1.14` / `letter-spacing: -0.01em`; company `15.5px` `rgba(32,31,29,0.62)`, `margin-top: 4px`.
  - Marker: `flex: 0 0 26px; margin-left: auto`, a `26 × 26px` box — `display: grid; place-items: center`, `border: 1px solid rgba(182,130,53,0.45)`, `radius: 3px`, Cormorant `17px`, `line-height: 1`, `#b68235`. `+` closed, `−` (U+2212) open. The boxed marker replaced a bare glyph because the bare one did not read as interactive.
  - Trigger uses `align-items: center` (not `baseline`) so the marker box centers against the two-line title block, and takes a `:hover` color of `#7d5411` across the whole row.
- **Panel** (when open): `margin-top: 20px`, `padding-left: clamp(0px, 3.5vw, 164px)` — indents under the title column on desktop, flush at mobile. Description `17px`, `max-width: 66ch`, justified with hyphens. Achievements `ul` (`list-style: none`), `gap: 8px`, each an `18px / 1fr` grid with `gap: 10px`: an em-dash in `#b68235`, then `16px` `rgba(32,31,29,0.72)` text.
- **Rows open independently and all start open.** This matters: an earlier build opened only the first role and collapsed the rest behind a small `+`, and the result was that five roles' worth of detail — 29 of 39 bullets — was invisible to anyone who did not think to click. Recruiters skim; do not reintroduce a single-open accordion or a collapsed default. Clicking a row toggles only that row.
- Bullet counts per role, top to bottom: 10, 5, 5, 7, 6, 6 — **39 total**. Use these as a smoke test after wiring the data.
- **Below the accordion**, `padding-top: 38px`, a grid `repeat(auto-fit, minmax(min(100%,255px), 1fr))`, `gap: 40px`:
  - *Education* — Wentworth Institute of Technology, Cormorant `24px`; "B.S., Computer Networks and Information Systems" `16px`; "Boston, Massachusetts · 2007" `13px` tabular.
  - *Certifications* — five `li`, each `16px` `rgba(32,31,29,0.78)` with `border-left: 2px solid rgba(182,130,53,0.55)`, `padding-left: 14px`.

### 7. Skills (IV)

Paper ground, `padding: clamp(30px,4vw,48px) [gutter] clamp(44px,6vw,72px)`. Grid `repeat(auto-fit, minmax(min(100%,240px), 1fr))`, `gap: 38px 48px`. Six groups; each: `h3` Cormorant 600 `12px`, `letter-spacing: 0.18em`, uppercase, `rgba(32,31,29,0.78)`, `padding-bottom: 9px`, `border-bottom: 1px solid #b68235`; then a `ul` (`list-style: none`), `gap: 7px`, items `16px` `rgba(32,31,29,0.76)`.

Groups: AI & Development · Cloud & Infrastructure · Identity & Security · Messaging & Endpoints · Networking & Continuity · Leadership. (AI & Development leads deliberately.)

### 8. Contact (V)

Paper ground, same padding as Skills. Grid `repeat(auto-fit, minmax(min(100%,280px), 1fr))`, `gap: 44px 56px`.

- **Left — form** (`max-width: 470px`, grid `gap: 24px`, `align-content: start`):
  - Each field a `label` grid with `gap: 8px`. Field label: `10.5px`, `letter-spacing: 0.18em`, uppercase, `rgba(32,31,29,0.55)`.
  - Text inputs: transparent, **no box** — `border: 0; border-bottom: 1px solid rgba(32,31,29,0.3)`, `border-radius: 0`, `padding: 9px 0`, `17px`, Lora.
  - Textarea (`rows="5"`): `border: 1px solid rgba(32,31,29,0.22)`, `radius: 4px`, `padding: 13px`, `resize: vertical`.
  - Fields: Name (required), Email (`type="email"`, required), Subject (optional), Message (required).
  - Submit: outlined gold, `justify-self: start`, Cormorant 600 `15px`, `color: #7d5411`, `border: 1px solid #b68235`, `padding: 12px 26px`, `radius: 4px`; hover `background: rgba(182,130,53,0.12)`. Label "Send message".
- **Right:** intro `17px` `rgba(32,31,29,0.8)` `max-width: 42ch` — "The form opens your own mail client — no tracking, no CRM, no autoresponder. Direct routes below if you prefer." Then a `dl` with `border-top`, rows `padding: 15px 0` + `border-bottom` (`rgba(32,31,29,0.16)`): **Email** gregoryasnow@gmail.com · **LinkedIn** linkedin.com/in/grsnow · **GitHub** github.com/gregsnownet · **Résumé** `/Gregory_Snow_Resume.pdf` (`download`). Labels `10.5px` uppercase `letter-spacing: 0.18em`; values `17px` links.

### 9. Footer — persistent

`background: #16130d`, `color: #f2eee6`, `padding: clamp(32px,4vw,44px) [gutter]`. Flex wrap, `justify-content: space-between`, `align-items: flex-end`, `gap: 20px 40px`. Left: "Colophon" in Cormorant `22px`, then the colophon sentence `15px` `rgba(242,238,230,0.6)` `max-width: 52ch`. Right: `gregsnow.net · MMXXVI` at `10.5px`, `letter-spacing: 0.18em`, uppercase, `rgba(242,238,230,0.44)`, tabular.

## Interactions & Behavior

- **Tab switching:** clicking a nav item sets the active section and calls `window.scrollTo({ top: 0, behavior: 'smooth' })`. Only the active section mounts. The hero button "Six projects, most built with AI" jumps to Projects.
- **Consider adding routing in production.** The prototype holds the tab in component state, so sections aren't linkable. In the real site, use hash or path routes (`/projects`, `/experience`, …) so tabs are shareable, deep-linkable, and crawlable — worthwhile given recruiters are a target audience. If you use paths, Amplify needs a SPA rewrite (below).
- **Experience accordion:** one row open at a time; first open on load; clicking the open row collapses it. Animate the panel if you like — `max-height`/opacity over ~200ms — but the prototype does not, and abruptness is acceptable here.
- **Contact form:** no backend. `onSubmit` prevents default and builds a `mailto:` — subject falls back to "Message from gregsnow.net", body is `Name: … / Email: … / message`. Values are URL-encoded. Native HTML5 `required` / `type="email"` validation only; no custom error UI.
  - *Optional upgrade:* Greg has an API Gateway + Lambda intake pattern working on sdclinic.ai. If you'd rather post the form than open a mail client, reuse that shape (API Gateway → Lambda → SES) and add a success/error state — but the "no tracking, no CRM" copy on that page must change if you do.
- **Hover states:** every interactive element has one (values per component above). Buttons tint, never swap fill.
- **Focus:** `:focus-visible { outline: 2px solid #b68235; outline-offset: 2px }` globally, and `:focus { outline: none }` so mouse clicks don't ring. Never leave the browser default blue.
- **Selection:** `::selection { background: rgba(182,130,53,0.3) }`.
- **Responsive:** no media queries. Everything is `clamp()` for type and gutters plus `flex-wrap` with `flex-basis` on the label/content splits, and grids use `minmax(min(100%, N), 1fr)` so tracks never overflow narrow screens. Verify at 320px, 768px, 1440px. The one place that changes character is the Experience panel indent, which collapses to `0` at mobile.
- **Reduced motion:** the only motion is smooth scroll; gate it behind `prefers-reduced-motion` if you want to be thorough.

## State Management

Local component state only — no store, no data fetching.

| State | Type | Initial | Transitions |
|---|---|---|---|
| `tab` | `'about' \| 'projects' \| 'experience' \| 'skills' \| 'contact'` | `'about'` | nav click, hero CTA (replace with router state if you add routes) |
| `openRoles` | `number[]` (open row indices) | `[0,1,2,3,4,5]` — all open | a row trigger adds/removes its own index; "Expand all" sets all six, "Collapse all" sets `[]` |
| `form` | `{ name, email, subject, message }` | all `''` | controlled inputs; consumed by the `mailto:` handler |

Content arrays are static module constants — not state.

## Design Tokens

Warm near-black + paper + a single gold. **No second accent, no gradients, no filled accent surfaces.**

| Token | Value | Use |
|---|---|---|
| `--paper` | `#f3f2f2` | content ground |
| `--ink` | `#201f1d` | body text on paper |
| `--dark` | `#16130d` | colophon bands, header, hero, footer, `body` background |
| `--paper-on-dark` | `#f2eee6` | text on dark |
| `--gold` | `#b68235` | rules, borders, numerals, underlines (stroke only) |
| `--gold-deep` | `#7d5411` | accent-colored **text** on paper (contrast-safe at body size) |
| `--gold-light` | `#d9a75e` | accent text and kickers on dark |
| `--divider` | `rgba(32,31,29,0.16)` | hairlines on paper |
| `--divider-light` | `rgba(32,31,29,0.12)` | inner list rules |
| `--divider-on-dark` | `rgba(242,238,230,0.14)` | hairlines on dark |

Ink tints on paper: `0.86` primary body · `0.84` project body · `0.78`/`0.76`/`0.74` secondary · `0.62` company/meta · `0.6`/`0.55` labels · `0.52`/`0.5` dates.
Paper tints on dark: `0.76` lead · `0.7` standfirst · `0.6` colophon · `0.52` inactive nav · `0.48`/`0.44` labels and strip.

**Typography** — Cormorant Garamond (300, 600) and Lora (400, 500), plus italics. Loaded from Google Fonts with `preconnect`; consider self-hosting for performance and privacy.

| Role | Font | Size | Other |
|---|---|---|---|
| Hero `h1` | Cormorant 300 | `clamp(38px,7vw,80px)` | `lh 1.02`, `ls -0.022em`, `text-wrap: balance` |
| Section `h2` | Cormorant 300 | `clamp(32px,5vw,52px)` | `lh 1.06`, `ls -0.018em` |
| Ghost numeral | Cormorant 300 | `clamp(96px,15vw,190px)` | `lh 0.8`, 15% gold, tabular |
| Ghost monogram | Cormorant 300 | `38vw` | `lh 0.72`, 7% gold |
| Project title | Cormorant 600 | `clamp(24px,3vw,30px)` | `lh 1.1`, `ls -0.012em` |
| Role title | Cormorant 600 | `clamp(22px,2.6vw,26px)` | `lh 1.14` |
| Fact value | Cormorant 600 | `23px` | tabular |
| `h3` label | Cormorant 600 | `12px` | `ls 0.18em`, uppercase |
| Body prose | Lora 400 | `19px` (About) / `17px` | `lh 1.7`, justified + `hyphens: auto` |
| Idea line | Lora 400 italic | `18px` | gold `2px` left rule |
| Kicker / strip / tag | Lora 400 | `10.5px` | `ls 0.16–0.2em`, uppercase, tabular |
| Stack item | Lora 400 | `11.5px` | `ls 0.08em`, uppercase, gold underline |

Bold is never used — weight caps at Cormorant 600, and emphasis comes from italics and size. Do not substitute a sans-serif anywhere.

**Spacing** — section padding `clamp(44px,6vw,72px)` (bands `clamp(38px,5vw,56px)`, hero `clamp(56px,9vw,104px)`); gutter `clamp(20px,5vw,44px)`; grid gaps `30–56px`; list row padding `17px`/`26px`. **Radius** `4px` (monogram `3px`); inputs `0`. **Shadows: none** — elevation in this system is a hairline, not a shadow. Measures: `42ch` intro · `52ch` colophon · `54ch` hero lead · `58ch` standfirst/idea · `64ch` project body · `66ch` role body · `74ch` About prose · `82ch` accomplishments.

## Assets

**Five app screenshots**, one per built project, and nothing else — no icons, no illustrations.

- **Greg supplies the screenshots.** In the design reference they are `<image-slot>` frames; whatever he has dropped in is stored beside the reference file, not inside it. Ask him for the five images before you build the section. Slot ids map to projects: `shot-sdclinic`, `shot-moderate-populist`, `shot-wine-reader`, `shot-notes-reminders`, `shot-chess-tutor`.
- Every screenshot goes through the `.plate` wrapper — that treatment is what keeps them from reading as marketing banners. No rounded corners, no drop shadows, no device frames.
- The Lucide icon set the design system nominates is not used; don't add icons to fill space.
- `/Gregory_Snow_Resume.pdf` is linked from Contact and **must exist in `public/`**. The source of truth is *Gregory Snow Resume - 2026.docx*; export a current PDF rather than reusing whatever is deployed. This is the one broken-link risk in the build.

## Content corrections

The old site carried several facts the 2026 resume contradicts. These are already correct in the design reference; they are listed so you do not "fix" them back.

| Was | Now |
|---|---|
| Two Booz Allen roles (Lead Engineer 2019–2024, Solution Architect 2024–present) | **One role:** Senior Lead Systems Engineer \| Solution Architect, **Sep 2019 — Present** |
| "Senior Systems Server Engineer", Boston Medical Center | **Senior Systems Engineer** |
| "SMMA, Inc." | **Symmes Maini & McKee Associates** (both roles) |
| Cert: Microsoft Certified Server Administrator, Windows Server 2019 | **MCITP — Windows Server 2008, 2012, 2016** |
| Education "2003 – 2007" | **Boston, Massachusetts · 2007** |
| No clearance shown | **Top Secret / SCI, active** in the hero facts |

Certifications, in order: CASP+ · Microsoft Certified: Azure Administrator Associate · AWS Certified Solutions Architect – Associate · MCITP Windows Server 2008/2012/2016 · VMware Certified Professional.

Also added from the resume: Azure Government / GCC High under Cloud & Infrastructure, and Zero Trust & segmentation, NIST 800-53 / 800-171 & RMF, and DISA STIG & CMMC readiness under Identity & Security.

## Not yet designed

Greg has asked for a **Personal** section (interests, travel, outdoors) as Chapter six. It is deliberately not in this handoff — the content had not been supplied when the package was written. If it arrives it follows the established pattern exactly: colophon band with numeral **VI**, "Chapter six", a standfirst, then paper-ground content, and "Personal" added to the nav after Skills. Build nothing speculative.

## Files

In `design-reference/`:

| File | What it is |
|---|---|
| `Gregory Snow Site.dc.html` | **The design reference.** Template + logic + all final content arrays. Open in a browser to see the intended result. |
| `support.js` | Runtime the reference file needs to render locally. **Do not ship.** |
| `image-slot.js` | Drag-and-drop screenshot placeholder used by the prototype only. **Do not ship** — production uses plain `<img>`. |
| `classical-tokens.css` | The Classical token stylesheet the design was built against — authoritative source for `var(--color-*)`, `--font-*`, `--space-*`, `--radius-*`. |
| `classical-design-system.md` | The design system's guide: intent, do's and don'ts, component conventions. |
| `../amplify.yml` | Build spec for Amplify Hosting (see below). |

## Publishing to AWS Amplify

The repo is already wired to Amplify; this refresh needs no new infrastructure. Sequence:

1. **Branch:** `git checkout -b refresh/editorial-projects` off `main`. Amplify will give it a preview URL if branch previews are on — review there before promoting.
2. **Implement** per this README. Remove MUI from the rebuilt surface; drop the dependency entirely if nothing else uses it (`npm uninstall @mui/material @emotion/react @emotion/styled`) and delete the leftover theme file. Verify no stale gradient/glass CSS survives in `src/index.css` or `src/App.css`.
3. **Verify before pushing:**
   - `npm run build` clean (no warnings-as-errors surprises).
   - Fonts load; nothing falls back to a system serif.
   - **39 experience bullets across 6 roles, all expanded on first paint** (10 / 5 / 5 / 7 / 6 / 6). This is the regression that already bit once.
   - Five screenshot plates present; AI Recipe Book has none; every image has alt text.
   - Moderate Populist link resolves to `https://www.moderatepopulist.org` and opens in a new tab.
   - `Gregory_Snow_Resume.pdf` present in `public/` and exported from the 2026 docx.
   - 320 / 768 / 1440 widths — no horizontal scroll, plates shrink rather than overflow.
   - Keyboard tab order: nav → hero buttons → expand/collapse → accordion triggers → form, gold focus ring visible throughout.
   - The `mailto:` opens with encoded subject and body.
4. **Build spec:** copy `amplify.yml` to the repo root (or paste it into Amplify Console → App settings → Build settings). It runs `npm ci` / `npm run build`, publishes `build/`, caches `node_modules`, and sets HSTS, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, plus a one-year immutable cache on `/static/**`. Adjust `baseDirectory` if you migrate off CRA (Vite → `dist`).
   If you add the screenshots under `public/`, they are served by the `**/*` header rule and get no long cache. Move them into `src/assets/` so the bundler fingerprints them into `/static/` and picks up the one-year immutable cache instead.
5. **SPA rewrite** — required only if you add path routing in step *Interactions*: Amplify Console → Rewrites and redirects → source `/<*>`, target `/index.html`, type **404-200**. Hash routing needs nothing.
6. **Merge to `main`** → Amplify builds and deploys automatically. Confirm the custom domain still resolves (gregsnow.net + `www`), SSL is valid, and the deploy log shows the artifact from `build/`.
7. **Post-deploy:** hard-refresh past CDN cache (or invalidate in the Console), then re-check the Résumé link and the `mailto:` on a real device.

Rollback is Amplify Console → the previous successful build → **Redeploy this version**.

## Notes for the implementer

- **The dark/light band rhythm is the design.** If it starts feeling heavy and you're tempted to lighten the bands to a mid-grey, don't — the contrast is the point, and it is what distinguishes this from the generated-looking site it replaces.
- **Color is stroke, never fill.** No filled buttons, no tinted cards, no gradient anything. The only large fills on the page are paper and near-black.
- **Don't add sections to fill space.** Five sections is the decision; the earlier site's eight were the problem.
- The `In ideation` project (AI Recipe Book) is intentionally unfinished, dashed-bordered, and described as "Deliberately unbuilt." It is a credibility signal, not an oversight — keep it.
