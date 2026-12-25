# Who is Ec

Ec’s [portfolio](https://ethancatepete.github.io/) is a static page with no framework, build step or npm dependencies.

## What it is

- **Cover** — a mint highlight sweeps across the role from the first `site.experience` entry. Reduced motion keeps the text, status dot, globes and cells still.
- **Dashboard** — each panel’s glow stays centred on the pointer while its outer halo rotates. Three alternating columns of [Devicon](https://github.com/devicons/devicon) logos pause on hover or focus. Reduced motion disables both effects.
- **Experience** — the featured role follows the dashboard. Cards highlight outcomes and technical contributions; a separate list covers coursework, independent engineering, research, speaking and competitions.
- **Selected Projects** — each title, date, short technical description and technology list is visible without expanding a row. Public projects link through their titles.
- **CTF writeups** — competition results and expandable summaries of Ec’s own notes. Events without a personal note have no writeup link. Full solutions remain private.
- **About and skills** — Ec’s CTF and AI safety interests and a compact index of skills.
- **Lab** — an interactive 2D cellular automaton (Conway's Life by default) with presets, play/pause,
  step, clear, random seed, a speed slider and click/drag painting. It does not autoplay under reduced
  motion.
- **Navigation** — a white ring expands from the click point, erasing the outgoing page inside its edge. Staggered rows of simulated Unix errors span the viewport and fade before the green glyphs dissolve into the destination. Keyboard navigation starts at the center; reduced motion uses native links.
- **Scrolling** — the footer’s Back to top link uses native `#top` navigation, bypassing the section transition. A mint light tracks scroll position along each section divider. Reduced motion and browsers without view timelines use static dividers.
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
assets/computer.svg   pixel computer shared by the navigation brand and browser tab
assets/panels.svg     original dashboard illustrations
assets/devicon/       local technology icons and upstream license
css/
  tokens.css          palette, type scale, spacing, motion and z tokens (dark + light)
  base.css            reset, layout wrapper, shared classes, section scaffolding
  shell.css           orbital navigation, mobile menu and footer
  terminal.css        terminal dialog and prompt
  hero.css            hero composition
  projects.css        project ledger
  ctf.css             archive figure and pixel flag
  dossier.css         experience, about, stack, contact
  lab.css             cellular-automaton lab
  rain.css            cover and dashboard globe sizing
  motion.css          time barrier, reveals and pointer effects
js/
  main.js             boots the sections in order
  data.js             profile, project and experience data
  rain.js             glyph sphere and rain simulation
  motion.js           section navigation, reveals and pointer effects
  shell.js            orbital timeline, menu and theme toggle
  terminal.js         local section commands and history
  sections/
    hero.js           hero section
    projects.js       project ledger
    dossier.js        experience, about, stack, contact
    lab.js            cellular-automaton lab
docs/CONCEPT.md       original design brief (historical)
package.json          scripts only; no dependencies
```

## Editing content

Edit the cover in `js/sections/hero.js`. The timeline and terminal use each section’s ID and `data-label`; `data-index` supplies the section number.

Edit competition results in `.ctf-results` and update the event count in the figure. Only link an event to a matching personal note in `.ctf-index`. Update the notebook heading count when adding entries. Use the earliest author date in UTC for each source file, newest first. Keep private files, flags and solution details out of the published repository.

`js/data.js` exports the rest of the portfolio content as `site`:

- `site.identity` — name, handle, statement, bio, first-repo year and GitHub link.
- `site.projects` — `id`, `name`, `dates`, `description`, `stack` (an array of technology names) and optional `link` (public GitHub URL). Surround key phrases with `**` for emphasis. Keep the `cyou` id for the lab.
- `site.stack` — skill groups and their items.
- `site.experience` — first entry featured. Use `organisation`, `role`, `dates`, `metric`, `outcome` and `highlights` (label and detail pairs). Keep examples public-safe and distinguish personal contributions from team results.
- `site.additionalExperience` — dated entries with `title`, `context` and `text`. Label coursework and independent work separately from employment.
- `site.contact` — heading, note and link list.

Project descriptions draw on repository material and Ec’s résumé. Keep private source files out of this repository.

## Tech

- Static HTML, hand-written CSS and native ES modules. No framework, no bundler, no npm packages.
- CSS custom properties for all colors and type; each section stylesheet scopes its rules under its
  section id.
- Canvas 2D for the rain and lab; `IntersectionObserver` for reveals and pausing.
- Fonts: IBM Plex Mono and Inter Tight via Google Fonts, with system monospace/sans fallbacks if the
  request fails.
- Accessibility: one `h1`, a labelled `h2` per section, visible focus styles, ARIA state on the menu
  and `prefers-reduced-motion` handling (reveals
  shown immediately, rain static, lab not autoplaying, pointer effects off).

## Browser support

Current evergreen browsers: Chrome, Edge, Firefox and Safari (desktop and iOS/Android). The page relies
on ES modules, CSS custom properties, `clamp()`, canvas 2D and `IntersectionObserver`. No Internet
Explorer or legacy Edge support.

## Credits and links

- GitHub: <https://github.com/Ethancatepete>
- Source repository: <https://github.com/Ethancatepete/Ethancatepete.github.io>
- Built from scratch. No framework. One automaton.
