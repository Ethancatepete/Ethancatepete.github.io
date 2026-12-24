# Who is Ec

A personal portfolio for Ec (GitHub [`Ethancatepete`](https://github.com/Ethancatepete)): a single-page
dossier of selected projects, a technical stack, a short timeline, and an interactive cellular-automaton
lab. It is a Matrix-themed terminal console — black field, green phosphor, falling glyph rain — and it
is built from scratch with no framework, no build step and no npm dependencies.

## What it is

The page reads as a working file rather than a landing page:

- **Hero** — the "Who is Ec" wordmark and a short tagline over the Matrix rain, with a CTA row into the
  project index and the GitHub profile.
- **Matrix rain** — a fixed, full-viewport canvas behind all content with dim trails and a bright
  leading glyph. It pauses when the tab is hidden and renders a static frame under reduced motion.
- **Project ledger** — every project as a ruled row with index, year, kind and stack. The two featured
  projects (CYOU, ToWin) are open by default; the rest expand on click. Hover and keyboard focus reveal
  the summary.
- **Dossier, stack, trace** — a statement and bio with a count-up stats strip, a spec-sheet stack, and a
  vertical timeline.
- **Lab** — an interactive 2D cellular automaton (Conway's Life by default) with presets, play/pause,
  step, clear, random seed, a speed slider and click/drag painting. It does not autoplay under reduced
  motion.
- **Shell** — sticky nav with a mobile menu, a scroll progress bar, a desktop section rail, a theme
  toggle (dark Matrix default, light "phosphor paper" alternative, stored in `localStorage`), a quiet
  trailing cursor on fine pointers, and reveal-on-scroll motion.

## Run it

There is no build step. Serve the repository root over HTTP (ES modules need it) and open the page:

```bash
npm run dev            # runs: python3 -m http.server 4173
# or
python3 -m http.server 4173
```

Then open <http://127.0.0.1:4173/>.

`npm run start` is an alias for the same command. No `npm install` is needed.

## Project structure

```
index.html            single page; section slots and the rain canvas
assets/favicon.svg    pixel "E" mark (32x32 grid)
css/
  tokens.css          palette, type scale, spacing, motion and z tokens (dark + light)
  base.css            reset, layout wrapper, shared classes, section scaffolding
  shell.css           nav, mobile menu, section rail, scroll progress, footer
  hero.css            hero composition
  projects.css        project ledger
  dossier.css         about, stack, trace, contact
  lab.css             cellular-automaton lab
  rain.css            global Matrix rain canvas
  motion.css          reveal, magnetic, parallax and cursor transitions
js/
  main.js             boots the sections in order
  data.js             all site content (single source of truth)
  rain.js             global Matrix rain canvas
  motion.js           IntersectionObserver reveals and pointer effects
  shell.js            nav, menu, theme toggle, section rail, progress
  sections/
    hero.js           hero section
    projects.js       project ledger
    dossier.js        about, stack, trace, contact
    lab.js            cellular-automaton lab
docs/CONCEPT.md       the build contract and theme history
package.json          scripts only; no dependencies
```

## Editing content

All copy, projects, stats, stack, timeline and contact links live in `js/data.js` as one exported
object, `site`. Sections read it synchronously; there is nothing to fetch and nothing to rebuild.

- `site.identity` — name, handle, tagline, statement, bio, first-repo year and GitHub link.
- `site.stats` — the four numbers shown in the dossier strip.
- `site.projects` — one entry per project: `id`, `name`, `year`, `kind`, `summary`, `description`,
  `stack`, `status` (`active` | `archived` | `experiment`), `link` (GitHub URL or `null`) and
  `featured`. Exactly two entries are featured and they come first. The `cyou` id is required.
- `site.stack` — grouped technology lists.
- `site.trace` — timeline entries in ascending year order.
- `site.contact` — heading, note and link list.

Every claim in `js/data.js` is sourced from the public GitHub API or from the project's own README and
source; the `// source:` comments above each project record where.

## Tech

- Static HTML, hand-written CSS and native ES modules. No framework, no bundler, no npm packages.
- CSS custom properties for all colors and type; each section stylesheet scopes its rules under its
  section id.
- Canvas 2D for the rain and lab; `IntersectionObserver` for reveals and pausing.
- Fonts: IBM Plex Mono and Inter Tight via Google Fonts, with system monospace/sans fallbacks if the
  request fails.
- Accessibility: one `h1`, a labelled `h2` per section, visible focus styles, ARIA state on the menu
  and ledger rows, contrast checked in both themes, and full `prefers-reduced-motion` handling (reveals
  shown immediately, rain static, lab not autoplaying, cursor and pointer effects off).

## Browser support

Current evergreen browsers: Chrome, Edge, Firefox and Safari (desktop and iOS/Android). The page relies
on ES modules, CSS custom properties, `clamp()`, canvas 2D and `IntersectionObserver`. No Internet
Explorer or legacy Edge support.

## Credits and links

- GitHub: <https://github.com/Ethancatepete>
- Source repository: <https://github.com/Ethancatepete/Ethancatepete.github.io>
- Built from scratch. No framework. One automaton.
