# Who is Ec

Ec’s [portfolio](https://ethancatepete.github.io/) is a static page with no framework, build step or npm dependencies.

## What it is

- **Cover** — a highlight sweeps across the job title and a five-pixel glider drifts over the dotted trail. Reduced motion keeps the text, globes and cells still. Light mode pairs ink text and jade accents with an off-white canvas and raised white cards.
- **Dashboard** — each panel’s glow stays centred on the pointer while its outer halo rotates. Three alternating columns of [Devicon](https://github.com/devicons/devicon) logos pause on hover or focus. Reduced motion disables both effects.
- **Experience** — the featured role follows the dashboard. Illustrated cards distinguish research, teaching and competitions from employment.
- **Projects** — every card shows its full description, implementation details and stack. Wheel in either axis, swipe horizontally or use the arrows to exchange cards sideways in 3D. Tall cards scroll internally. The first and last cards allow vertical scrolling back to the page. Reduced motion switches cards without animation.
- **CTF entrance** — links to `#ctf` type “Wake Up Ec...” during a 6.4-second CRT pullback. Entry, PDF opening and return share the same keyboard, raised above the desk by its case thickness.
- **CTF writeups** — a 4.2-second pullback through one CRT screen reveals the desk and a paper preview before opening `reader.html` in a full-screen dialog. Closing the reader via Back, Escape or browser Back starts a 6.4-second return on the portfolio itself. “Wake Up Ec...” types on that same screen before the camera dives in. Skip finishes immediately; reduced motion bypasses both sequences. Direct reader URLs also work independently.
- **PDF transitions** — the reader loads behind the departing screen and crossfades into view. Switching notes from the sidebar or terminal collapses the old PDF to a CRT line before the new one opens.
- **Archive terminal** — `help`, `ls`, `open 6`, `open bare.pdf`, `next`, `prev`, `pdf`, `history`, `clear`, `back`. Only published files are available. Tab completes unique matches and Up/Down recall commands.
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
  projects.css        3D project carousel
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
    projects.js       carousel controls and project rendering
    dossier.js        experience, about, stack, contact
    lab.js            cellular-automaton lab
docs/CONCEPT.md       original design brief (historical)
package.json          scripts only; no dependencies
```

## Editing content

Edit the cover in `js/sections/hero.js`. The timeline and terminal use each section’s ID and `data-label`; `data-index` supplies the section number.

Edit competition results in `.ctf-results` and update the event count in the figure. Distinguish ranked teams from event-wide participation. Update the notebook heading count when adding entries. Use the earliest author date in UTC for each source file, newest first.
Add the same `?note=` identifier to the reader navigation and the notebook. Publish reviewed illustrated notes in `assets/notes/<identifier>.pdf`.

`js/data.js` exports the rest of the portfolio content as `site`:

- `site.identity` — name, handle, statement, bio, first-repo year and GitHub link.
- `site.github` — dated snapshot shown only in the GitHub dashboard tile. For each owned repository, page through the default branch’s GitHub GraphQL `history` filtered by the account’s author ID. Deduplicate by commit OID and group `authoredDate` by Hong Kong calendar day. Store only aggregate counts and the snapshot date.
- `site.projects` — `id`, `name`, `dates`, `status`, `description`, `detail`, `stack` (technology names), optional `featured` and `link` (public GitHub URL). Separate a subtitle with ` — `. Surround key phrases with `**` for emphasis in projects and experiences. Keep the `cyou` id for the lab.
- `site.stack` — skill groups and their items.
- `site.experience` — first entry featured. Use `organisation`, `role`, `dates`, `metric`, `outcome` and `highlights` (label and detail pairs). Keep examples public-safe and distinguish personal contributions from team results.
- `site.additionalExperience` — dated entries with `title`, `context`, `art` (a symbol in `assets/panels.svg`) and `text`. Label coursework and independent work separately from employment.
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
