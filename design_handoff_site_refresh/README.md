# Handoff: gregsnow.net — modern refresh

## Overview

> **Update, 2026-12-17 — light chrome.** The header, hero, contact panel and footer moved from near-black to white; the hero facts became a terminal-style `whoami` card; nav is mono, uppercase and numbered; each section header carries its `gregsnow.net/<section>` address; About gained a six-card *Navy enterprise cloud — what I deliver* block; Capabilities items are chips; card radii are 6px / 8px with an accent border on hover. Where this README still describes dark chrome or the old radii, `design-reference/Gregory Snow Site.dc.html` and the code in `src/` are authoritative.


A full visual and content refresh of **gregsnow.net**, the personal site of **Gregory Snow, Enterprise IT Solutions Architect** (San Diego). Three goals:

1. **Stop looking AI-generated.** The deployed site uses a Material UI dark theme with a gradient hero, glass cards, and eight tabs — the default vocabulary of generated portfolio sites.
2. **Convey technical speed, agility, and leadership.** The design is deliberately engineered rather than decorative: tight sans headlines, monospace metadata, a blueprint-grid hero, precise 1px card edges, one decisive accent.
3. **Foreground the AI-development story.** A **Projects** section presents six applications and platforms, each framed *idea → what was built → outcome*, ranging from live products to one still in design.

Eight tabs consolidated to five: About, Projects, Experience, **Capabilities**, Contact.

**Target deployment:** the existing `gregsnownet/enterprise-architect-website` repo (Create React App), continuously deployed to **AWS Amplify Hosting** at gregsnow.net.

> **Note on history:** an earlier iteration of this refresh used a serif editorial style ("Classical", with dark colophon bands and gold rules). **That direction was rejected** — it read as slow and considered rather than fast and technical. If you find an older handoff describing Cormorant Garamond, Lora, gold `#b68235`, or roman-numeral chapter bands, it is obsolete. This README is authoritative.

## About the Design Files

The files in `design-reference/` are **design references authored in HTML** — a working prototype of the intended look, copy, and behavior. They are **not production code to copy directly.**

`Gregory Snow Site.dc.html` is a component-format HTML file: a markup template plus a JavaScript class holding all content arrays and interaction logic. It runs in a browser for reference but depends on a local runtime (`support.js`) that must **not** ship to production.

**The task is to recreate this design in the target codebase** using its own patterns:

- Rebuild the markup as React components (`src/components/*.jsx`, or your existing structure).
- **Lift the content verbatim** from the `<script data-dc-script>` block at the bottom of the design file. The `PROJECTS`, `ACCOMPLISHMENTS`, `GOALS`, `EXPERIENCES`, `SKILL_GROUPS`, `CERTIFICATIONS`, `FACTS`, `SUMMARY`, `FRAMEWORKS`, and `TABS` constants are final, copy-edited content. Move them into `src/content/` as plain data. Do not paraphrase or regenerate this copy.
- The prototype uses inline styles throughout (a constraint of its authoring environment). **In production use CSS Modules or a stylesheet** with the tokens below as CSS custom properties. Do not ship hundreds of inline style objects.
- **Remove Material UI** from the surfaces you rebuild. This design uses no component library. MUI's font stack, elevation, and filled buttons will fight it. If nothing else uses it: `npm uninstall @mui/material @emotion/react @emotion/styled` and delete the leftover theme file. Check `src/index.css` and `src/App.css` for stale gradient/glass rules.
- The design file loads a `_ds/classical-…` stylesheet in its `<helmet>`. **That is a leftover binding from the authoring environment and is fully overridden by inline styles — do not carry it into production.** Every value the design actually uses is a literal, and all of them are in *Design Tokens* below.

## Fidelity

**High-fidelity.** Colors, typography, spacing, and interaction states are final and exact. Recreate faithfully.

## Design language

Engineered, not decorative. Three type roles do the work:

- **Archivo** (500/600/700) — headlines, card titles, fact values. Set tight: negative tracking from `-0.02em` to `-0.035em`, line-height 1.02–1.25.
- **IBM Plex Sans** (400/500/600) — all body copy and buttons.
- **IBM Plex Mono** (400/500) — every label, kicker, status tag, date, stack chip, and number. This is the signal that carries "technical" — do not substitute the sans for it.

Structural rules:

- **One accent, cobalt `#1b4dd8`.** Used as fill on primary buttons and the monogram, as text on outcomes and links, and as 1px rules. No second accent, no gradients on content surfaces.
- **Dark chrome, light content.** Header, hero, one contact panel, and the footer are near-black `#0f1319`. Everything else is white cards on a cool `#f6f7f9` ground.
- **Cards are bordered, not shadowed.** `1px solid rgba(15,19,25,0.11)`, radius 10–12px. No box-shadows anywhere in this design.
- **Numbered sections.** Each section header is a mono accent numeral (`01`–`05`) beside the title, over a hairline rule.
- Bold is used sparingly; hierarchy comes from size, tracking, and the mono/sans contrast.

## Screens / Views

Single page, five tab-switched sections. Header and hero are persistent; exactly one section renders beneath them; footer is persistent.

Shared frame:

- **Content column:** `max-width: 1240px; margin: 0 auto`.
- **Gutter (every band, header, footer):** `padding-left/right: clamp(20px, 4vw, 48px)`.
- **`body` background `#0f1319`** so overscroll shows dark. Content wrapper `#f6f7f9`.
- Section vertical padding: `clamp(48px, 6vw, 84px)`.

### 1. Header — persistent, sticky

`background: #0f1319`, `color: #f4f6f8`, `border-bottom: 1px solid rgba(244,246,248,0.1)`, `position: sticky; top: 0; z-index: 40`. Inner flex row, wraps, `justify-content: space-between`, `gap: 8px 32px`, `min-height: 64px`.

- **Brand:** flex, `gap: 13px`, `padding: 10px 0`.
  - Monogram: `32 × 32px`, `background: #1b4dd8`, `radius: 6px`, `display: grid; place-items: center`, IBM Plex Mono `12.5px/500`, `color: #fff`. Text `GS`. (This is the one place accent is a fill at small size.)
  - Name: Archivo 600 `16px`, `letter-spacing: -0.02em` — "Gregory Snow". Under it: Mono `10px`, `letter-spacing: 0.12em`, uppercase, `rgba(244,246,248,0.52)` — "Enterprise IT Solutions Architect".
- **Nav:** flex, `gap: 4px`, wraps. Five buttons: About, Projects, Experience, Capabilities, Contact.
  - Each: transparent, no border, `padding: 9px 14px`, `radius: 7px`, IBM Plex Sans `14.5px/500`, `cursor: pointer`.
  - Inactive `color: rgba(244,246,248,0.58)`; hover `#ffffff`.
  - **Active:** `color: #ffffff`, `background: rgba(244,246,248,0.1)`, plus `box-shadow: inset 0 -2px 0 #1b4dd8`.

### 2. Hero — persistent

`background: #0f1319`, `color: #f4f6f8`, `position: relative; overflow: hidden`, plus two layers:

- **Blueprint grid** on the section itself — two `repeating-linear-gradient`s, one to right and one to bottom, `rgba(244,246,248,0.045) 0 1px, transparent 1px 88px`. An 88px engineering grid.
- **Cobalt glow** in an absolutely-positioned `inset: 0` child: `radial-gradient(120% 80% at 12% 0%, rgba(27,77,216,0.22), transparent 62%)`, `pointer-events: none`.

Main row: `padding: clamp(56px,8vw,108px) [gutter] clamp(44px,5vw,68px)`, flex wrap, `gap: 48px 72px`, `align-items: flex-end`.

- **Left** `flex: 3 1 460px; min-width: 0`:
  - Kicker: Mono `11.5px`, `letter-spacing: 0.16em`, uppercase, `color: #7fa2f5`, `margin-bottom: 26px` — "Enterprise architecture · Cloud · AI-accelerated delivery".
  - `h1`: Archivo 600, `clamp(38px, 6.4vw, 76px)`, `line-height: 1.02`, `letter-spacing: -0.035em`, `text-wrap: balance` — **"Enterprise systems that move at mission speed."**
  - Lead: `max-width: 58ch`, `19px`, `line-height: 1.6`, `rgba(244,246,248,0.74)`. Full text in the design file — it opens "I am an Enterprise IT Solutions Architect with twenty years…".
  - Buttons, `gap: 12px`, `margin-top: 36px`:
    - Primary **filled**: `background: #1b4dd8`, `border: 1px solid #1b4dd8`, `color: #fff`, `500 15px`, `padding: 13px 24px`, `radius: 7px`; hover `#1740b8` (both bg and border). Label "View the work" → Projects tab.
    - Secondary outlined: `border: 1px solid rgba(244,246,248,0.26)`, `color: #f4f6f8`; hover `background: rgba(244,246,248,0.08)`, `color: #fff`. Label "Start a conversation" → `mailto:`.
- **Right — facts** `flex: 1 1 280px`: a `dl`, `border-top: 1px solid rgba(244,246,248,0.16)`, rows `padding: 15px 0` + matching `border-bottom`. Label Mono `10px`, `letter-spacing: 0.14em`, uppercase, `rgba(244,246,248,0.5)`. Value Archivo 500 `20px`, `letter-spacing: -0.02em`, `#f4f6f8`.
  - Discipline → "Enterprise architecture"
  - **Certification → "Azure Solutions Architect Expert"**
  - Current focus → "Navy Enterprise Networks"
  - Based in → "San Diego, California"
- **Proof strip:** `border-top: 1px solid rgba(244,246,248,0.1)`, `padding: 15px [gutter]`, flex wrap `gap: 8px 36px`, Mono `10.5px`, `letter-spacing: 0.13em`, uppercase, `rgba(244,246,248,0.46)`: "Twenty years enterprise IT" · "90+ person delivery team" · "Azure Solutions Architect Expert".

### 3. Section header — repeats per section

```
[flex, align-items: baseline, gap: 16px, padding-bottom: 18px,
 border-bottom: 1px solid rgba(15,19,25,0.12)]
  <span>  Mono 11.5px, letter-spacing 0.14em, color #1b4dd8   → 01
  <h2>    Archivo 600, clamp(28px,3.6vw,42px), ls -0.032em, lh 1.08
```

| № | Title | Standfirst (18px, `rgba(15,19,25,0.72)`, max 62–66ch) |
|---|---|---|
| 01 | About | *(none — About uses a two-column intro instead)* |
| 02 | Projects | "Applications and platforms I designed, built, and deployed over the past several months — each one AI-accelerated from concept to working software. The last is still in design, on purpose." |
| 03 | Experience | *(uses the `SUMMARY` paragraph, 18px, max 78ch)* |
| 04 | Capabilities | "Technologies I have delivered in production, not surveyed from a distance." |
| 05 | Contact | "Hiring, speaking, mentorship, or a technical problem worth solving — I read everything that comes in." |

### 4. About (01)

- **Two-column intro**, flex wrap `gap: 40px 64px`:
  - **Prose** `flex: 3 1 440px`: three paragraphs, `19px`, `line-height: 1.68`, `margin-bottom: 22px` (last `0`). **Not justified** — this design sets prose ragged-right.
  - **Certification callout** `flex: 1 1 280px`, `align-self: flex-start`: white card, `radius: 10px`, `padding: 26px 26px 22px`. Mono `10px` accent kicker "Lead certification"; then Archivo 600 `22px`, `letter-spacing: -0.025em` — "Microsoft Certified: Azure Solutions Architect Expert"; then `15.5px` `rgba(15,19,25,0.66)` body tying the credential to the Navy's Azure Government and GCC High work. **This card is a deliberate emphasis — Greg asked for the Azure Solutions Architect Expert certification to be highlighted. Keep it prominent.**
- **Selected impact**, `margin-top: clamp(44px,5vw,64px)`: Mono `11px` uppercase `h3` label; then an `ol` (`list-style: none`), rows as `44px / 1fr` grid, `gap: 18px`, `padding: 18px 0`, `border-top: 1px solid rgba(15,19,25,0.1)`. Numeral Mono `12px` accent (`01`…`06`); text `17px`, `line-height: 1.6`, `rgba(15,19,25,0.86)`. Six items.
- **Where I am headed:** grid `repeat(auto-fit, minmax(min(100%,240px), 1fr))`, `gap: 20px`. Each a white card, `radius: 10px`, `padding: 24px`, **`border-top: 2px solid #1b4dd8`**. Title Archivo 600 `19px`; body `15.5px` `rgba(15,19,25,0.68)`. Four items.

### 5. Projects (02) — the section this refresh exists for

Six white cards in a `grid; gap: 20px`. Each: `radius: 12px`, `padding: clamp(24px,3vw,34px)`, flex wrap `gap: 24px 32px`.

- **Body** `flex: 1 1 380px; min-width: 0`:
  - **Title row:** flex, `align-items: center`, `justify-content: space-between`, `gap: 16px`, wraps, `margin-bottom: 14px`. Left: Mono `12px` accent numeral + `h3` Archivo 600 `clamp(23px,2.6vw,28px)`, `letter-spacing: -0.028em`.
  - **Status tag:** Mono `10.5px`, `letter-spacing: 0.1em`, uppercase, `nowrap`, `padding: 5px 10px`, `radius: 5px`. Normal: `color: #1b4dd8`, `border: 1px solid #1b4dd833`, `background: #1b4dd80f`. **"In design" is special-cased:** `color: rgba(15,19,25,0.55)`, `border: 1px dashed rgba(15,19,25,0.3)`, transparent background — the dashed rule signals unbuilt. Keep the distinction.
  - **Idea line:** `17.5px`, `font-weight: 500`, `color: #0f1319`, `border-left: 2px solid #1b4dd8`, `padding-left: 16px`, `max-width: 62ch`.
  - **Description:** `16.5px`, `line-height: 1.65`, `rgba(15,19,25,0.76)`, `max-width: 66ch`.
  - **Outcome:** `16px`, `font-weight: 500`, `color: #1b4dd8`, `max-width: 66ch`.
  - **Stack chips:** flex wrap `gap: 8px`. Each Mono `11px`, `letter-spacing: 0.06em`, `color: rgba(15,19,25,0.62)`, `background: #f6f7f9`, `border: 1px solid rgba(15,19,25,0.1)`, `radius: 5px`, `padding: 4px 9px`.
  - **Live link** (where a public URL exists), `margin-top: 20px`, `15.5px`: accent anchor, `font-weight: 500`, `border-bottom: 1px solid rgba(27,77,216,0.4)`, label + ` ↗`. New tab, `rel="noopener"`.
- **Screenshot plate** (second flex column, `flex: 0 1 auto`): `width: <per-project>; max-width: 100%; aspect-ratio: <per-project>; border: 1px solid rgba(15,19,25,0.12); border-radius: 10px; overflow: hidden; background: #f6f7f9`, image `object-fit: cover`. **No sepia filter, no device frame, no drop shadow** — true-color screenshots in a clean frame.

Six projects in order:

| № | Project | Status | Link | Plate |
|---|---|---|---|---|
| 01 | sdclinic.ai | Pilot open | https://sdclinic.ai | `380px`, `3158 / 1520` — **image supplied** |
| 02 | Moderate Populist | Live | https://www.moderatepopulist.org | `380px`, `2504 / 1568` — **image supplied** |
| 03 | Wine Reader | Working build | — | `200px`, `9 / 16` — *needs image* |
| 04 | Notes & Reminders | In testing | — | `200px`, `9 / 16` — *needs image* |
| 05 | Chess Tutor | Prototype | — | `200px`, `9 / 16` — *needs image* |
| 06 | AI Recipe Book | In design | — | **no plate** |

- **Moderate Populist canonical host is `www`** (per the repo's own SEO metadata). Link `https://www.moderatepopulist.org`, not the apex.
- **AI Recipe Book has no plate.** It is the "In design" entry; an empty frame there would contradict the point.
- **Closing line**, `margin-top: 26px`, `16px`, `rgba(15,19,25,0.6)`: "For the technical detail on any of these, **ask me directly**." — "ask me directly" is **a button that switches to the Contact tab**, not a `mailto:` link. Styled to match a link: accent, `font-weight: 500`, `border-bottom: 1px solid rgba(27,77,216,0.4)`; hover flips both to `#0f1319`. If you add routing, make it a `<Link to="/contact">`.

### 6. Experience (03)

- **Career summary:** the `SUMMARY` constant, `18px`, `line-height: 1.64`, `max-width: 78ch`, `margin-bottom: 28px`.
- **Governance & compliance card:** white, `radius: 10px`, `padding: 22px 24px`, flex wrap `gap: 14px 28px`, `align-items: center`, `margin-bottom: 28px`. Mono `10.5px` uppercase label `rgba(15,19,25,0.55)`, then the eight `FRAMEWORKS` as stack-style chips (identical styling to project chips): NIST SP 800-53 · NIST SP 800-171 · RMF · DISA STIG · CMMC readiness · Zero Trust · DFARS · HIPAA / PCI.
- **Expand/collapse controls:** right-aligned flex, `gap: 16px`, `margin-bottom: 10px`. Two transparent text buttons, "Collapse all" then "Expand all": Mono `10.5px`, `letter-spacing: 0.13em`, uppercase, `rgba(15,19,25,0.5)`; hover `#1b4dd8`.
- **Six role cards**, `grid; gap: 14px`. Each white, `radius: 12px`, `padding: clamp(22px,2.6vw,30px)`.
  - **Trigger** is a full-width transparent `button` (keyboard-accessible by construction — do not rebuild as a `div`): flex wrap, `gap: 10px 28px`, `align-items: center`.
    - Dates: `flex: 0 0 auto; min-width: 152px`, Mono `11px`, `letter-spacing: 0.1em`, uppercase, `rgba(15,19,25,0.5)`.
    - Title block `flex: 1 1 240px`: title Archivo 600 `clamp(20px,2.3vw,24px)`, `letter-spacing: -0.026em`; company `15.5px` `rgba(15,19,25,0.6)`, `margin-top: 4px`.
    - Marker: `flex: 0 0 28px; margin-left: auto`, `28 × 28px` box, `display: grid; place-items: center`, `border: 1px solid rgba(15,19,25,0.16)`, `radius: 7px`, Mono `15px`, `line-height: 1`, `color: #1b4dd8`. `+` closed, `−` (U+2212) open.
  - **Panel:** `margin-top: 22px`, `padding-top: 20px`, `border-top: 1px solid rgba(15,19,25,0.09)`. Description `16.5px`, `line-height: 1.66`, `max-width: 76ch`. Achievements `ul` (`list-style: none`), `gap: 10px`, `max-width: 78ch`; each a `16px / 1fr` grid with `gap: 12px`: an em-dash in accent Mono `13px`, then `16px` `rgba(15,19,25,0.72)` text.
- **All six rows are expanded on load, and rows toggle independently.** This matters: an earlier build opened only the first role and hid the rest behind a small `+`, leaving 29 of 39 bullets invisible to anyone who did not think to click. Recruiters skim. **Do not reintroduce a single-open accordion or a collapsed default.**
- **Bullet counts per role, top to bottom: 10, 5, 5, 7, 6, 6 — 39 total.** Use as a smoke test.
- **Below the accordion**, `margin-top: 26px`, grid `repeat(auto-fit, minmax(min(100%,280px), 1fr))`, `gap: 20px` — two white cards, `radius: 10px`, `padding: 26px`, each with a Mono `10.5px` uppercase `h3` label:
  - *Education* — Archivo 600 `20px` "Wentworth Institute of Technology"; `16px` "B.S., Computer Networks and Information Systems"; Mono `11.5px` "Boston, Massachusetts · 2007".
  - *Certifications* — six `li`, `16px`, each with a `2px` left border and `padding-left: 14px`. **The featured entry** (Azure Solutions Architect Expert) is `font-weight: 600`, `color: #0f1319`, `border-left-color: #1b4dd8`; the rest are `rgba(15,19,25,0.72)` with `border-left-color: rgba(15,19,25,0.12)`. Order: **Azure Solutions Architect Expert** · CASP+ · Azure Administrator Associate · AWS Solutions Architect Associate · MCITP Windows Server 2008/2012/2016 · VMware Certified Professional.

### 7. Capabilities (04)

Grid `repeat(auto-fit, minmax(min(100%,270px), 1fr))`, `gap: 20px`. Six white cards, `radius: 10px`, `padding: 26px`. Each `h3`: Mono `10.5px`, `letter-spacing: 0.14em`, uppercase, **`color: #1b4dd8`**, `padding-bottom: 12px`, `border-bottom: 1px solid rgba(15,19,25,0.1)`. Items in a `ul` (`list-style: none`), `gap: 8px`, `16px`, `rgba(15,19,25,0.76)`.

Groups in order: **AI & Development** · Cloud & Architecture · Identity & Security · Messaging & Endpoints · Networking & Continuity · Leadership. (AI leads deliberately; Cloud & Architecture opens with "Azure Solutions Architecture".)

### 8. Contact (05)

Grid `repeat(auto-fit, minmax(min(100%,300px), 1fr))`, `gap: 20px`.

- **Form** — white card, `radius: 12px`, `padding: clamp(24px,3vw,32px)`, grid `gap: 20px`, `align-content: start`.
  - Field label: Mono `10.5px`, `letter-spacing: 0.13em`, uppercase, `rgba(15,19,25,0.55)`.
  - Inputs: `background: #f6f7f9`, `border: 1px solid rgba(15,19,25,0.14)`, `radius: 7px`, `padding: 11px 13px`, `16px`; **`:focus` sets `border-color: #1b4dd8`**. Textarea `rows="5"`, `padding: 12px 13px`, `resize: vertical`.
  - Fields: Name (required), Email (`type="email"`, required), Subject (optional), Message (required).
  - Submit: filled accent, `justify-self: start`, `500 15px`, `padding: 12px 26px`, `radius: 7px`; hover `#1740b8`. Label "Send message".
- **Dark contact panel** — `background: #0f1319`, `color: #f4f6f8`, `radius: 12px`, same padding. Intro `16.5px` `rgba(244,246,248,0.72)` `max-width: 44ch`: "The form opens your own mail client — no tracking, no CRM, no autoresponder. Direct routes below if you prefer." Then a `dl`, `border-top: 1px solid rgba(244,246,248,0.14)`, rows `padding: 15px 0` + matching border. Labels Mono `10px` uppercase `rgba(244,246,248,0.5)`; values `16.5px` with **links in `#9dbaf9`** (the page's `#1b4dd8` fails contrast on dark). Rows: Email gregoryasnow@gmail.com · LinkedIn linkedin.com/in/grsnow · GitHub github.com/gregsnownet · Résumé `/Gregory_Snow_Resume.pdf` (`download`).

### 9. Footer — persistent

`background: #0f1319`, `color: #f4f6f8`, `padding: clamp(30px,4vw,42px) [gutter]`. Flex wrap, `justify-content: space-between`, `align-items: center`, `gap: 16px 40px`. Left: `15px` `rgba(244,246,248,0.6)` — "Gregory Snow — Enterprise IT Solutions Architect · San Diego, California". Right: Mono `10.5px`, `letter-spacing: 0.14em`, uppercase, `rgba(244,246,248,0.42)` — "gregsnow.net · 2026".

## Interactions & Behavior

- **Tab switching:** a nav click sets the active section and calls `window.scrollTo({ top: 0, behavior: 'smooth' })`. Only the active section mounts. "View the work" → Projects; "ask me directly" → Contact.
- **Consider adding routing in production.** The prototype holds the tab in component state, so sections aren't linkable. Use hash or path routes (`/projects`, `/experience`, …) so tabs are shareable, deep-linkable, and crawlable — worthwhile given recruiters are a target audience. Path routing needs the Amplify SPA rewrite below.
- **Experience accordion:** all six open on load; each row toggles independently; "Expand all" / "Collapse all" set every row at once. Animating the panel is optional.
- **Contact form:** no backend. `onSubmit` prevents default and builds a `mailto:` — subject falls back to "Message from gregsnow.net", body is `Name: … / Email: … / message`, URL-encoded. Native HTML5 validation only.
  - *Optional upgrade:* the API Gateway → Lambda → SES intake pattern already working on sdclinic.ai would let you post the form instead. If you do, the "no tracking, no CRM" copy must change.
- **Hover states:** every interactive element has one (values per component above).
- **Focus:** `:focus-visible { outline: 2px solid #1b4dd8; outline-offset: 3px }` globally, with `:focus { outline: none }` so mouse clicks don't ring. Never leave the browser default.
- **Selection:** `::selection { background: rgba(27,77,216,0.16) }`.
- **Responsive:** no media queries. Type and gutters use `clamp()`; label/content splits use `flex-wrap` with `flex-basis`; grids use `minmax(min(100%, N), 1fr)` so tracks never overflow. Verify at 320px, 768px, 1440px.
- **Reduced motion:** the only motion is smooth scroll; gate it behind `prefers-reduced-motion` if you want to be thorough.

## State Management

Local component state only — no store, no data fetching.

| State | Type | Initial | Transitions |
|---|---|---|---|
| `tab` | `'about' \| 'projects' \| 'experience' \| 'skills' \| 'contact'` | `'about'` | nav click, hero CTA, "ask me directly" (replace with router state if you add routes) |
| `openRoles` | `number[]` (open row indices) | `[0,1,2,3,4,5]` — all open | a row trigger adds/removes its own index; "Expand all" sets all six, "Collapse all" sets `[]` |
| `form` | `{ name, email, subject, message }` | all `''` | controlled inputs; consumed by the `mailto:` handler |

Content arrays are static module constants — not state.

## Design Tokens

| Token | Value | Use |
|---|---|---|
| `--ink` | `#0f1319` | body text; dark chrome background |
| `--ground` | `#f6f7f9` | page ground; input fills; chip fills |
| `--surface` | `#ffffff` | cards |
| `--accent` | `#1b4dd8` | primary fill, links, rules, mono labels, numerals |
| `--accent-hover` | `#1740b8` | pressed/hover on filled buttons |
| `--on-dark` | `#f4f6f8` | text on dark |
| `--accent-on-dark` | `#7fa2f5` | hero kicker |
| `--link-on-dark` | `#9dbaf9` | links inside dark panels |
| `--border` | `rgba(15,19,25,0.11)` | card borders |
| `--rule` | `rgba(15,19,25,0.12)` | section header rules, plate borders |
| `--rule-soft` | `rgba(15,19,25,0.09)` – `0.1` | inner list and panel rules |
| `--border-on-dark` | `rgba(244,246,248,0.14)` – `0.16` | rules on dark |
| `--grid-line` | `rgba(244,246,248,0.045)` | hero blueprint grid |

Ink tints on light: `0.86` impact body · `0.84`/`0.80` prose · `0.76` descriptions and capability items · `0.72` bullets and certs · `0.68`/`0.66` card body · `0.62` chips · `0.60`/`0.55` labels · `0.50` dates.
On-dark tints: `0.74` hero lead · `0.72` panel intro · `0.60` footer · `0.58` inactive nav · `0.52`/`0.50`/`0.46`/`0.42` labels and strips.

**Typography** — Archivo (500/600/700), IBM Plex Sans (400/500/600), IBM Plex Mono (400/500), from Google Fonts with `preconnect`. Consider self-hosting for performance and privacy.

| Role | Font | Size | Other |
|---|---|---|---|
| Hero `h1` | Archivo 600 | `clamp(38px,6.4vw,76px)` | `lh 1.02`, `ls -0.035em`, `text-wrap: balance` |
| Section `h2` | Archivo 600 | `clamp(28px,3.6vw,42px)` | `lh 1.08`, `ls -0.032em` |
| Project title | Archivo 600 | `clamp(23px,2.6vw,28px)` | `lh 1.15`, `ls -0.028em` |
| Role title | Archivo 600 | `clamp(20px,2.3vw,24px)` | `lh 1.20`, `ls -0.026em` |
| Card title | Archivo 600 | `19–22px` | `ls -0.022em` … `-0.025em` |
| Fact value | Archivo 500 | `20px` | `ls -0.02em` |
| Hero lead | Plex Sans 400 | `19px` | `lh 1.6`, max `58ch` |
| About prose | Plex Sans 400 | `19px` | `lh 1.68`, ragged right |
| Standfirst | Plex Sans 400 | `18px` | `lh 1.62–1.64` |
| Body / bullets | Plex Sans 400 | `16–17px` | `lh 1.58–1.66` |
| Idea line | Plex Sans 500 | `17.5px` | accent 2px left rule |
| Outcome | Plex Sans 500 | `16px` | accent |
| Nav item | Plex Sans 500 | `14.5px` | — |
| Section numeral | Plex Mono 400 | `11.5px` | `ls 0.14em`, accent |
| Labels / kickers | Plex Mono 400 | `10–11.5px` | `ls 0.12–0.16em`, uppercase |
| Status tag | Plex Mono 400 | `10.5px` | `ls 0.1em`, uppercase |
| Stack chip | Plex Mono 400 | `11px` | `ls 0.05–0.06em` |

**Spacing** — section `clamp(48px,6vw,84px)`; hero `clamp(56px,8vw,108px)`; gutter `clamp(20px,4vw,48px)`; card padding `22–34px`; grid gaps `14–20px` (cards), `40–72px` (columns). **Radius** 5px chips · 6px monogram · 7px buttons/inputs/markers · 10px cards · 12px large cards. **Shadows: none.** Measures: `44ch` panel intro · `58ch` hero lead · `62ch` standfirst/idea · `66ch` description · `76–78ch` role body/summary.

## Assets

Two supplied, three outstanding.

- **`design-reference/assets/shot-sdclinic.png`** (3158×1520) and **`design-reference/assets/shot-moderate-populist.png`** (2504×1568) — real captures of the live sites. Commit these. Put them in `src/assets/` so the bundler fingerprints them into `/static/` and they inherit the one-year immutable cache; `public/` only gets the generic header rule.
- **Still needed from Greg: three iOS screenshots** — Wine Reader, Notes & Reminders, Chess Tutor (portrait, `9 / 16`). Until they arrive those three cards render an empty bordered frame. Either get the images or drop the plate for those three; do not ship a broken `<img>`.
- **Do not hotlink external screenshots.** This was tried with `https://sdclinic.ai/og.png` and failed cross-origin, rendering a dead grey box. Plates need locally committed files.
- Every image needs real alt text naming the app and the screen. The `shotAlt` values in the design file are written and ready to lift.
- In the prototype the plates are drag-and-drop `<image-slot>` elements. **In production they are ordinary `<img>` tags.** Do not ship `image-slot.js` or `support.js`.
- **`/Gregory_Snow_Resume.pdf` must exist in `public/`** — it is linked from Contact. Source of truth is *Gregory Snow Resume - 2026.docx*; export a current PDF rather than reusing whatever is deployed. This is the one broken-link risk in the build.
- No icon set is used. Don't add icons to fill space.

## Content notes

Facts the deployed site has wrong or missing. These are already correct in the design reference — listed so you don't "fix" them back:

| Was | Now |
|---|---|
| Two Booz Allen roles (Lead Engineer 2019–2024, Solution Architect 2024–present) | **One role:** Senior Lead Systems Engineer \| Solution Architect, **Sep 2019 — Present** |
| "Senior Systems Server Engineer", Boston Medical Center | **Senior Systems Engineer** |
| "SMMA, Inc." | **Symmes Maini & McKee Associates** (both roles) |
| Cert: Microsoft Certified Server Administrator, Windows Server 2019 | **MCITP — Windows Server 2008, 2012, 2016** |
| Education "2003 – 2007" | **Boston, Massachusetts · 2007** |
| Azure Solutions Architect Expert not shown | **Featured** in hero facts, proof strip, About callout, and first in certifications |

**Two removals to respect:**

- **No clearance information anywhere.** An earlier iteration showed "Top Secret / SCI, active" in the hero facts. Greg asked for it removed. Do not re-add it from the resume — the resume does list it.
- **No cheeky taglines.** "…and lately I build the software myself", "one long argument with legacy infrastructure", and "Ships code on weekends" were all cut. Copy is direct and forward-looking; keep it that way.

## Not yet designed

Greg has asked for a **Personal** section (interests, travel, outdoors). It is deliberately absent — the content was never supplied. If it arrives it follows the established pattern: section header numbered `06`, a standfirst, white cards on the ground, and "Personal" added to the nav after Capabilities. Build nothing speculative.

## Files

| File | What it is |
|---|---|
| `design-reference/Gregory Snow Site.dc.html` | **The design reference.** Template + logic + all final content arrays. Open in a browser to see the intended result. |
| `design-reference/assets/*.png` | The two supplied screenshots. Commit these. |
| `design-reference/support.js` | Runtime the reference needs to render locally. **Do not ship.** |
| `design-reference/image-slot.js` | Drag-and-drop screenshot placeholder, prototype only. **Do not ship** — production uses plain `<img>`. |
| `amplify.yml` | Build spec for Amplify Hosting. |

## Publishing to AWS Amplify

The repo is already wired to Amplify; this refresh needs no new infrastructure.

1. **Branch:** `git checkout -b refresh/modern-projects` off `main`. If branch previews are on, review at the preview URL before promoting.
2. **Implement** per this README. Remove MUI from rebuilt surfaces; verify no stale gradient/glass CSS survives.
3. **Verify before pushing:**
   - `npm run build` clean.
   - All three font families load; nothing falls back to a system sans.
   - **39 experience bullets across 6 roles, all expanded on first paint** (10 / 5 / 5 / 7 / 6 / 6). This is the regression that already bit once.
   - Two screenshots render true-color in their frames; the three iOS plates are either filled or removed; no broken `<img>`.
   - Both external links resolve: `https://sdclinic.ai` and `https://www.moderatepopulist.org`.
   - "ask me directly" switches to Contact rather than opening a mail client.
   - No clearance text anywhere in the built output — grep for "SCI" and "clearance".
   - `Gregory_Snow_Resume.pdf` present in `public/` and exported from the 2026 docx.
   - 320 / 768 / 1440 widths — no horizontal scroll; plates shrink rather than overflow.
   - Keyboard tab order: nav → hero buttons → expand/collapse → accordion triggers → form, with the cobalt focus ring visible throughout.
   - The `mailto:` opens with encoded subject and body.
4. **Build spec:** copy `amplify.yml` to the repo root (or paste into Amplify Console → App settings → Build settings). It runs `npm ci` / `npm run build`, publishes `build/`, caches `node_modules`, and sets HSTS, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, plus a one-year immutable cache on `/static/**`. Adjust `baseDirectory` if you migrate off CRA (Vite → `dist`).
5. **SPA rewrite** — required only if you add path routing: Amplify Console → Rewrites and redirects → source `/<*>`, target `/index.html`, type **404-200**. Hash routing needs nothing.
6. **Merge to `main`** → Amplify builds and deploys automatically. Confirm gregsnow.net and `www` still resolve, SSL is valid, and the deploy log shows the artifact from `build/`.
7. **Post-deploy:** hard-refresh past CDN cache (or invalidate in the Console), then re-check the Résumé link and the `mailto:` on a real device.

Rollback is Amplify Console → the previous successful build → **Redeploy this version**.

## Notes for the implementer

- **The mono type is not decoration.** Every label, date, status, and numeral is IBM Plex Mono, and that contrast against Archivo is most of what makes the page read as engineered rather than generic. Swapping mono for sans quietly removes the design.
- **One accent, and it fills almost nothing.** Cobalt fills the primary buttons and the monogram; everywhere else it is text or a 1px rule. No gradients on content, no tinted cards beyond the `0f`-alpha status tag.
- **Cards are bordered, never shadowed.** If something looks flat, tighten spacing or the border — do not add elevation.
- **Don't add sections to fill space.** Five sections is the decision; the deployed site's eight were the problem.
- The "In design" project (AI Recipe Book) is intentionally unbuilt, dashed-bordered, and described as "Deliberately unbuilt. Judgment about what not to build is part of the discipline." It is a credibility signal — keep it.
