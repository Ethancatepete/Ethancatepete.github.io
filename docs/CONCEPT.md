# Who is Ec — build contract

Read this fully before writing anything. Repo root: `/home/ec/Desktop/Projects/WhoIsEc`.
Zero-build static site: plain HTML + CSS + ES modules. No frameworks, no npm deps, no CDN JS.
Serve with `python3 -m http.server 4173` from repo root.

## Concept

**"A field guide to a person who builds worlds."** Ec (GitHub `Ethancatepete`) builds systems that
simulate, learn and defend — a Rust cellular-automata sandbox (`CYOU`), an AI deepfake detector,
a personal agent dashboard, research experiments. The site is an editorial *dossier* about a
builder: archival mono metadata, large serif statements, hairline rules, numbered figures — and
one living signal: a cellular automaton (his own CYOU motif) running behind the identity.

Never generic: no purple gradients, no glass cards, no floating rounded bubbles, no hero with
centered text + two pill buttons, no icon-grid feature cards, no emoji. Sharp corners, ruled
ledgers, margin annotations (`FIG. 01`, `§ 02`), crosshair marks, tick strips, index numbers.
Motion is restrained and physical: masks sliding up, rules drawing left→right, staggered reveals,
magnetic buttons, a quiet trailing cursor. Everything has a reason.

## Files & ownership (do not edit files you do not own)

| Owner | Files |
|---|---|
| Integrator (done) | `index.html`, `js/main.js`, `docs/CONCEPT.md`, `package.json` |
| content | `js/data.js` |
| foundation | `css/tokens.css`, `css/base.css`, `css/shell.css`, `js/shell.js`, `assets/favicon.svg` |
| motion | `css/motion.css`, `js/motion.js` |
| hero | `css/hero.css`, `js/sections/hero.js`, `js/automaton.js` |
| projects | `css/projects.css`, `js/sections/projects.js` |
| dossier | `css/dossier.css`, `js/sections/dossier.js` |
| lab | `css/lab.css`, `js/sections/lab.js` |
| qa (later) | bug fixes across the above |

`css/base.css` is loaded before section CSS. Every section stylesheet must scope ALL its rules
under its section id (`#hero …`, `#projects …`, `#about …`, `#stack …`, `#trace …`, `#contact …`,
`#lab …`) or prefixed classes. Never redefine tokens, never write global element selectors.

## index.html slots (already written)

```
header#site-nav        → shell.js
nav#section-rail       → shell.js (desktop vertical index, active tracking)
div#scroll-progress    → shell.js (top progress bar)
.main > section#hero   data-section="hero"    data-label="Signal"   data-index="00"
        section#projects data-section="projects" data-label="Index"   data-index="01"
        section#about  data-section="about"   data-label="Dossier"  data-index="02"
        section#stack  data-section="stack"   data-label="Stack"    data-index="03"
        section#trace  data-section="trace"   data-label="Trace"    data-index="04"
        section#lab    data-section="lab"     data-label="Lab"      data-index="05"
        section#contact data-section="contact" data-label="Contact" data-index="06"
footer#site-footer     → shell.js
div.grain              → foundation styles it
a.skip-link            → foundation styles it
```

`js/main.js` runs, in order: `hero.init()`, `projects.init()`, `dossier.init()`, `lab.init()`,
`shell.init()`, `motion.initMotion()`. Each section module:

```js
export function init() { /* query your own root by ID, render into it */ }
```

All data comes from `js/data.js` (`import { site } from '../data.js'`). Sync, no fetching.

## js/data.js schema (content owner writes exactly this shape)

```js
export const site = {
  identity: {
    name: "Ec",
    handle: "Ethancatepete",
    tagline: string,              // ≤ 12 words, present tense, first person
    statement: string,            // 2–3 sentences, editorial
    bio: string[],                // 2–4 paragraphs, first person, ≤ 55 words each
    since: 2022,                  // number, first repo year
    links: { github: "https://github.com/Ethancatepete" },
  },
  stats: [{ value: string, label: string }],       // 3–4 verified items
  projects: [{
    id: string,                   // one of: "cyou" must exist
    name: string, year: string,   // "2023"
    kind: string,                 // "Personal project" | "Coursework" | "Experiment" | "UI study"
    summary: string,              // one sentence
    description: string,          // 2–3 sentences
    stack: string[], status: "active" | "archived" | "experiment",
    link: string | null,          // GitHub URL or null
    featured: boolean,            // exactly 2 true, ordered first
  }],
  stack: [{ group: string, items: string[] }],     // 4–5 groups
  trace: [{ year: string, title: string, text: string }], // ascending, 6–8 entries
  contact: { heading: string, note: string, links: [{ label: string, href: string }] },
};
```

Only verified facts. Never invent age, location, school, employer, email, follower counts beyond
the live GitHub API, or claims a repo does not support. Source each project from the GitHub repo
and/or the local sibling project (`/home/ec/Desktop/Projects/{Braindead,ToWin,TARA,RAG_Project,
AI-P2P-Experiment,AI-Deepfake-Project,learning_NextJS,learning_OpenDesign,safe_vibecoding}`) — read
their READMEs/source for accurate descriptions. Put a `// source:` comment above each project.

## Design tokens (foundation defines these exact names in css/tokens.css)

Colors: `--bg`, `--bg-elev`, `--bg-elev-2`, `--fg`, `--fg-muted`, `--fg-faint`, `--line`,
`--line-strong`, `--accent`, `--accent-ink`, `--accent-rgb` ("r g b" for `rgb(var(--accent-rgb) / .2)`),
`--fg-rgb`. Light theme overrides on `html[data-theme="light"]`.

Type: `--font-display` (Instrument Serif), `--font-mono` (IBM Plex Mono), `--font-sans`
(Inter Tight); steps `--step--1`, `--step-0`, `--step-1`, `--step-2`, `--step-3`, `--step-4`,
`--step-5`, `--step-6` (fluid clamp, 6 is display XL); `--tracking-wide`.

Space: `--s-1`…`--s-9` ≈ 4, 8, 12, 16, 24, 32, 48, 64, 96, 128px; `--wrap-max: 1440px`;
`--gutter: clamp(20px, 4vw, 64px)`; `--nav-h: 72px`; `--radius: 2px`.

Motion: `--ease-out: cubic-bezier(.16,1,.3,1)`, `--ease-in-out: cubic-bezier(.65,0,.35,1)`,
`--dur-1: 200ms`, `--dur-2: 480ms`, `--dur-3: 900ms`, `--stagger: 60ms`.

Z: `--z-rail: 30`, `--z-nav: 40`, `--z-progress: 50`, `--z-grain: 70`, `--z-cursor: 100`.

Dark default: ink `#0A0C0B`, fg `#E9ECE3`, accent acid lime `#C8F751` (darken accent on light
theme so contrast holds — choose `#4C7A00`-ish and keep `--accent-ink` readable).

## Shared base classes (foundation implements in css/base.css; every agent may use)

- `.wrap` — max-width `--wrap-max`, centered, inline padding `--gutter`.
- `.section` — `position: relative`, block padding `clamp(96px, 14vh, 180px)` (agents may adjust
  inside their id scope; `#hero` is full-bleed and handles its own).
- `.kicker` — mono uppercase 12px, tracking `.12em`, accent color, leading 22px rule.
- `.display` — display serif, weight 400, line-height .95, tracking -.02em.
- `.h1` `clamp(3.4rem, 12vw, 10rem)` · `.h2` `clamp(2.2rem, 5.5vw, 4.5rem)` · `.h3` `clamp(1.35rem, 2vw, 1.75rem)` — all `.display` too.
- `.lede` — `clamp(1.05rem, 1.6vw, 1.35rem)`, muted, line-height 1.55, max 56ch.
- `.mono` — mono 12–13px, uppercase, tracking `.08em`, muted.
- `.btn`, `.btn--solid`, `.btn--ghost` — sharp, mono uppercase, hover fill. Use on `<a>`/`<button>`.
- `.tag` — mono uppercase micro-label with hairline border.
- `.rule` — 1px full-width hairline (`hr` or div).
- `.visually-hidden`.
- Global: `:focus-visible` accent outline, `::selection`, `html { scroll-behavior: smooth; scroll-padding-top: 84px }`, reduced-motion guards.

## Motion primitives (motion owner implements; every agent uses via attributes)

`js/motion.js` exports `initMotion()`; `css/motion.css` supplies the transitions.

- `[data-reveal]` on a container: IntersectionObserver adds `.is-inview` once visible.
- `[data-reveal-item]` inside it: starts hidden (opacity 0, translateY 16px) and animates in when
  the ancestor gets `.is-inview`; stagger via inline `style="--i: 3"` (0-based, delay = i × 60ms).
  Variants: `data-reveal-item="rule"` (scaleX 0→1, origin left), `data-reveal-item="clip"`
  (clip-path inset reveal), `data-reveal-item="mask"` (translateY 110% inside an `overflow:hidden` parent).
- `data-magnetic` on links/buttons: subtle pointer-follow translate (max 6px), springs back.
- `data-parallax="0.15"` element: translates on scroll relative to viewport (value = strength).
- `data-cursor="grow"` on interactive/hoverable things: trailing ring swells.
- Reduced motion: `html.has-reduced-motion` is added, ALL reveals are shown immediately, cursor,
  magnetic and parallax are disabled, and the CSS also honours `@media (prefers-reduced-motion: reduce)`.
- Any element without a reveal wrapper must be visible without JS (default visible; hidden state
  applies ONLY to `[data-reveal-item]` inside a `[data-reveal].is-inview`-less container, so set
  initial hidden state in motion.css gated on `.js-motion` on `<html>`; motion.js adds `js-motion`).

## Shell (foundation)

- `#site-nav`: transparent over hero, gains hairline + backdrop blur on scroll. Left wordmark
  "Ec" (serif) + mono "Who is Ec". Links: Index, Dossier, Lab, Contact (numbers 01 02 05 06).
  Theme toggle button `[data-theme-toggle]` (aria-label, aria-pressed / visible state icon) flipping
  `html[data-theme]` dark↔light, stored in `localStorage["ec-theme"]`; initial = stored or
  `prefers-color-scheme`. Mobile: compact menu button + panel.
- `#scroll-progress`: fixed top 2px accent bar, scaleX by scroll fraction.
- `#section-rail`: fixed right-side vertical list (desktop ≥ 1100px) of sections 00–06 with label,
  active state via IntersectionObserver, anchor links.
- `#site-footer`: wordmark, one line, links (GitHub, source), "Built from scratch — no framework.".
- `assets/favicon.svg`: unique mark (e.g. a 3-cell automaton row + "Ec"), uses `currentColor`-safe
  fills only (favicon is standalone: hardcode palette colors).

## Section briefs

### hero (id `#hero`)
Full viewport (`min-height: 100svh`). Canvas behind text (`js/automaton.js`: 1D elementary cellular
automaton — horizontally scrolling state rows drifting down/up the screen, accent-tinted, low
opacity). Pointer proximity injects cells / nudges the rule; scroll fades canvas. `src` seeded from
`site.identity.name`. Foreground: kicker `00 — Signal`, giant serif **"Who is Ec"** wordmark (h1,
`#hero-title`), tagline + one-line mono meta (handle, `SINCE {since}`), CTA row:
"Index the work ↓" (→ `#projects`) + "GitHub ↗" (from `site.identity.links.github`). Must work
when motion/reduced-motion is on or off. Pauses rAF offscreen/hidden; DPR capped at 2.
Load intro: wordmark lines mask-reveal, rule draws — CSS keyframes, respects reduced motion.
Dependencies: `site` from data.js, motion attributes allowed.

### projects (id `#projects`)
Kicker `01 — Index` + `h2` + intro line. Renders `site.projects`. Layout: a ruled ledger — each
project a full-width row: mono index `P.01`, serif project name, mono year + kind, stack tags,
GitHub link `↗`. Hover (and keyboard focus) shifts row, draws the accent rule, reveals the summary
and stack. First two (featured) are larger/open by default; the rest expand on click
(`<button aria-expanded>` + region) with a CSS grid-template-rows transition — summary stays in DOM
and visible on small screens. Links are real `<a>` with rel/target; no link when `link` is null.
Use `data-reveal` with `--i` stagger.

### dossier (id `#about`, `#stack`, `#trace`, `#contact`)
One module, four sections:
- `#about` — kicker `02 — Dossier`, `h2`, big statement (serif `.h3`+ / `.lede`), bio paragraphs, stats strip (`.rule` dividers) from `site.stats` with a count-up that respects reduced motion + `data-reveal`. Asymmetric two-column editorial layout.
- `#stack` — kicker `03 — Stack`, `h2`; `site.stack` as a spec sheet: group label column + items row, hairline rules, spacious.
- `#trace` — kicker `04 — Trace`, `h2`; `site.trace` as vertical timeline: serif years, hairline spine drawn via `data-reveal-item="rule"`/custom, entries with title + text.
- `#contact` — kicker `06 — Contact`; `h2` = `site.contact.heading`, note, links row from `site.contact.links`, ending with a quiet mono line about the site ("Built from scratch. No framework. One automaton.").

### lab (id `#lab`)
Kicker `05 — Lab`, `h2`, one-line intro, then an **interactive 2D cellular automaton sandbox**
inspired by Ec's CYOU: canvas grid (Life-like, B3/S23 default) with presets (Conway's Life,
Seeds, HighLife, Day & Night), Play/Pause, Step, Clear, Random seed, Speed slider, generation
counter, click/drag to paint cells, pause when offscreen (IntersectionObserver) & tab hidden, DPR
capped at 2. Reads colors from CSS custom properties (getComputedStyle) so both themes work;
re-renders on theme change (MutationObserver on `html[data-theme]`). Controls are accessible
(`<button>`, `<select>`, `<input type="range">` with labels, aria-live for generation maybe too
noisy — use aria-label). Caption line linking to `https://github.com/Ethancatepete/CYOU`.
Reduced motion: does NOT autoplay; shows a seeded, stepped pattern + controls.
Grid sized responsively (e.g. ~96×56 desktop, smaller mobile), rendered crisp (no antialias blobs).

### shell + foundation — see above.

## Quality bar (all agents)
- Responsive 360px → 1920px. No horizontal overflow at any width. Touch targets ≥ 40px.
- Keyboard: everything interactive reachable, visible focus. Semantic: one `h1` (hero),
  sections have `h2` supplied by their module, `aria-labelledby` set on each section root.
- Contrast: body text ≥ 4.5:1 in both themes; muted text ≥ 4.5:1 on `--bg`.
- No console errors. No layout shift catastrophes. `prefers-reduced-motion` honoured.
- Scoped CSS, tokens only (no raw hex in section CSS).
- Don't add third-party code, analytics, images from the network, or fake content. No emoji.

## THEME AMENDMENT (supersedes palette/type above) — MATRIX

The user has re-themed the site to **Matrix**, using their kitty terminal palette
(`~/.config/kitty/kitty.conf`): background `#000000`, foreground `#00FF00`, cursor `#39FF14`,
url/secondary `#00FF7F`, block cursor. Dark theme = Matrix. Light theme = "phosphor paper"
inversion (pale green bg, dark green ink, dark-green accent; >=4.5:1 contrast).

- Typography: monospace-dominant. `--font-display` = "IBM Plex Mono" (500), `--font-mono` = IBM
  Plex Mono, `--font-sans` = Inter Tight (long-form paragraphs only). Instrument Serif is gone
  (removed from index.html fonts link). `.display`, `.h1/.h2/.h3`, `.kicker` all mono.
- Feel: terminal / CRT operator console; sharp corners; green hairlines; restrained green glow on
  display headings. `.grain` = faint scanline + noise. Selection green-on-black.
- A fixed global Matrix rain canvas `#matrix-rain` (aria-hidden, z-index 0, behind all content) is
  owned by `js/rain.js` + `css/rain.css`; `index.html` includes the canvas and both files are
  wired in `js/main.js` via `initRain(canvas)`. No other layer may paint an opaque full-screen
  background over it: keep section/footer backgrounds transparent (translucent veils ≤ ~5% ok)
  and ensure `#main`/footer sit above it. Rain is "moderate": column spacing ~28–40px, dim trails
  with bright leading glyph, low alpha so text stays readable, pauses when hidden, static frame
  under reduced motion.
- Cursor (motion layer): terminal-block cursor — hollow square in `--accent`, fills on press.
- Sections: keep layouts; no serif assumptions; use tokens/display classes; no opaque section
  backgrounds.

## FINAL STATE (2026-12-24)

The site shipped as the Matrix theme described in the amendment; the original serif/acid-lime
palette above is historical only.

- Dark is the default theme. The OS colour-scheme preference is ignored; only
  `localStorage["ec-theme"]` overrides the default, and the toggle persists it.
- The hero does not carry its own automaton canvas: `js/sections/hero.js` composes the wordmark,
  tagline and CTAs over the global `#matrix-rain` canvas. The cellular automaton lives in the
  `#lab` section (`js/sections/lab.js`). There is no `js/automaton.js`.
- The cursor is a trailing dot and ring (`js/motion.js`), not the hollow block described above.
- `js/data.js` holds 12 projects (CYOU and ToWin featured first), 4 stats, 5 stack groups and 7
  trace entries, all sourced from the public GitHub API and the projects' own files.
- `README.md` documents the structure, how to run the site and how to edit `js/data.js`.
