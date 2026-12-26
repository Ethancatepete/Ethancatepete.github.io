# Who is Ec

Ec’s [portfolio](https://ethancatepete.github.io/) is a static page with no framework, build step or npm dependencies.

## What it is

- **Cover** — one rotating glyph globe, a title cursor and a five-pixel glider linking to Cell Lab. The job highlight and glider move on hover. Reduced motion keeps them still.
- **Dashboard** — each panel’s glow stays centred on the pointer while its outer halo rotates. Three alternating columns of [Devicon](https://github.com/devicons/devicon) logos pause on hover or focus. Reduced motion disables both effects.
- **Experience** — role summaries include native expandable work highlights. Research, teaching and competitions follow in a separate grid.
- **Projects** — the HTML lists every project with its full description, implementation details and stack. JavaScript adds a sideways 3D carousel for horizontal trackpad movement, swipes and left/right arrows. Vertical scrolling stays native.
- **CTF entrance** — clicking a link to `#ctf` types “Wake Up Ec...” on the single monitor during a 6.4-second pullback before landing on the writeups.
- **CRT desk** — entry, PDF opening and return share `css/archive-transition.css`. Keep the keyboard parallel to the desk, raised by its case thickness so the bottom edge meets the surface.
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
index.html            portfolio content, native links and cover canvas
assets/computer.svg   pixel computer shared by the navigation brand and browser tab
assets/panels.svg     original dashboard illustrations
assets/devicon/       local technology icons and upstream license
css/
  tokens.css          palette, type scale, spacing, motion and z tokens (dark + light)
  base.css            reset, layout wrapper, shared classes, section scaffolding
  shell.css           navigation, mobile menu and footer
  terminal.css        terminal dialog and prompt
  hero.css            hero composition
  projects.css        3D project carousel
  ctf.css             archive figure and pixel flag
  dossier.css         experience, about, stack, contact
  lab.css             cellular-automaton lab
  rain.css            cover globe sizing
  motion.css          time barrier, reveals and pointer effects
js/
  main.js             boots the sections in order
  rain.js             glyph sphere and rain simulation
  motion.js           section navigation, reveals and pointer effects
  shell.js            section tracker, menu and theme toggle
  terminal.js         local section commands and history
  sections/
    hero.js           dashboard lighting and clock
    projects.js       carousel controls
    lab.js            cellular-automaton lab
docs/CONCEPT.md       original design brief (historical)
package.json          scripts only; no dependencies
```

## Editing content

Edit `index.html` directly. Keep section IDs, `data-label` and `data-index` in sync with navigation. The content, role disclosures, contact links and PDF files work without JavaScript. Only enhancements such as the simulation, terminal, animated reader and carousel need scripting.

Edit competition results in `.ctf-results` and update the event count in the figure. Distinguish ranked teams from event-wide participation. Update the notebook heading count when adding entries. Use the earliest author date in UTC for each source file, newest first.
Link `assets/notes/<identifier>.pdf` from the notebook and `reader.html` navigation. Set `data-note="<identifier>"` on the notebook link for the enhanced reader. Update the dashboard project and note counts when changing the lists.

The GitHub tile is a dated snapshot. Count authored default-branch commits from owned repositories, deduplicate by commit OID and group by Hong Kong calendar day. Publish only aggregate counts and the snapshot date.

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
