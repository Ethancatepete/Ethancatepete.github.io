# Who is Ec

Ec’s [portfolio](https://ethancatepete.github.io/) is a static page with no framework, build step or npm dependencies.

## What it is

- **Cover** — a rotating glyph sphere sits beside the introduction, with a five-cell animation beneath the links. On narrow screens the sphere moves below the text. Reduced motion keeps both still.
- **Projects** — CYOU and ToWin are expanded. The other projects have a Details button.
- **CTF writeups** — competition results and Ec’s own notebook summaries only. Events without a personal note have no writeup link. Full solutions remain private.
- **About, skills and timeline** — Ec’s CTF and AI safety interests, practical examples by skill group and project history.
- **Lab** — an interactive 2D cellular automaton (Conway's Life by default) with presets, play/pause,
  step, clear, random seed, a speed slider and click/drag painting. It does not autoplay under reduced
  motion.
- **Navigation** — a white ring expands from the click point, erasing the outgoing page inside its edge. Staggered rows of simulated Unix errors span the viewport and fade before the green glyphs dissolve into the destination. Keyboard navigation starts at the center; reduced motion uses native links.
- **Scrolling** — content scrolls natively. A mint light tracks scroll position along each section divider. Reduced motion and browsers without view timelines use static dividers.
- **Terminal** — open the right-side panel with `>_` or backtick. The prompt tracks the visible section. Try `whoami`, `ls`, `pwd`, `cd lab`, `cd ~`, `history`, `help`, `clear` or `exit`. Tab completes a unique command or destination, arrow keys recall commands, Ctrl+L clears the screen and Escape closes the panel. No system shell runs.
- **Pointer** — the system cursor stays unchanged. Mouse clicks emit a short ring of sparks unless reduced motion is enabled.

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
  shell.css           orbital navigation, mobile menu and footer
  terminal.css        terminal dialog and prompt
  hero.css            hero composition
  projects.css        project ledger
  ctf.css             archive figure and pixel flag
  dossier.css         about, stack, trace, contact
  lab.css             cellular-automaton lab
  rain.css            cover illustration bounds and mobile strip
  motion.css          time barrier, reveals and pointer effects
js/
  main.js             boots the sections in order
  data.js             profile, project and timeline data
  rain.js             glyph sphere and rain simulation
  motion.js           section navigation, reveals and pointer effects
  shell.js            orbital timeline, menu and theme toggle
  terminal.js         local section commands and history
  sections/
    hero.js           hero section
    projects.js       project ledger
    dossier.js        about, stack, trace, contact
    lab.js            cellular-automaton lab
docs/CONCEPT.md       original design brief (historical)
package.json          scripts only; no dependencies
```

## Editing content

Edit the cover in `js/sections/hero.js`. The timeline and terminal use each section’s ID and `data-label`; `data-index` supplies the section number.

Edit competition results in `.ctf-results` and update the event count in the figure. Only link an event to a matching personal note in `.ctf-index`. Update the notebook heading count when adding entries. Use the earliest author date in UTC for each source file, newest first. Keep private files, flags and solution details out of the published repository.

`js/data.js` exports the rest of the portfolio content as `site`:

- `site.identity` — name, handle, statement, bio, first-repo year and GitHub link.
- `site.projects` — one entry per project: `id`, `name`, `year`, `kind`, `summary`, `description`,
  `stack`, `status` (`active` | `archived` | `experiment`), `link` (GitHub URL or `null`) and
  `featured`. Exactly two entries are featured and they come first. The `cyou` id is required.
- `site.stack` — grouped skills with an optional `experience` paragraph.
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
  and ledger rows, and `prefers-reduced-motion` handling (reveals
  shown immediately, rain static, lab not autoplaying, pointer effects off).

## Browser support

Current evergreen browsers: Chrome, Edge, Firefox and Safari (desktop and iOS/Android). The page relies
on ES modules, CSS custom properties, `clamp()`, canvas 2D and `IntersectionObserver`. No Internet
Explorer or legacy Edge support.

## Credits and links

- GitHub: <https://github.com/Ethancatepete>
- Source repository: <https://github.com/Ethancatepete/Ethancatepete.github.io>
- Built from scratch. No framework. One automaton.
