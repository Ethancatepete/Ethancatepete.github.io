import { site } from '../data.js?v=signature';

const toolkit = [
  ['Python', 'Rust', 'TypeScript', 'Go', 'JavaScript'],
  ['React', 'Flutter', 'Next.js', 'PyTorch', 'FastAPI'],
  ['Docker', 'PostgreSQL', 'Redis', 'MongoDB', 'Linux'],
];

function iconLane(names) {
  const icons = names.map(name => {
    const file = name.toLowerCase().replace('.', '');
    return `<img src="./assets/devicon/${file}.svg" alt="${name}" title="${name}" width="44" height="44">`;
  }).join('');
  return `<span class="tool-lane"><span>${icons}</span><span aria-hidden="true">${icons}</span></span>`;
}

export function init() {
  const root = document.getElementById('hero');
  if (!root || root.dataset.heroReady === 'true') return;
  root.dataset.heroReady = 'true';
  root.setAttribute('aria-labelledby', 'hero-title');
  const { github } = site;
  root.innerHTML = `
    <div class="wrap hero-inner">
      <h1 id="hero-title">Who is <strong>Ec</strong><span aria-hidden="true">_</span></h1>
      <div class="hero-lede">
        <p class="hero-role">
          <span class="hero-job">${site.experience[0].role}</span> <span class="hero-employer">at <strong>${site.experience[0].organisation}</strong></span>
        </p>
        <p>CTF player interested in AI safety and security.</p>
        <a href="https://github.com/${site.identity.handle}">@${site.identity.handle}</a>
      </div>
      <div class="hero-cta">
        <a class="btn btn--solid" data-magnetic href="#experience">Experience</a>
        <a class="btn btn--ghost" data-magnetic href="#projects">Projects</a>
        <a class="btn btn--ghost" data-magnetic href="#ctf">CTF writeups</a>
      </div>
      <a class="hero-signature" href="#overview" aria-label="Meet Ec">
        <svg viewBox="0 0 320 54" aria-hidden="true" fill="none" stroke="currentColor">
          <path class="traces" d="M4 27H64L76 15H127 M33 42H91L106 27H127 M82 45H113L119 39H127 M316 27H256L244 39H193 M287 12H229L214 27H193 M238 9H207L201 15H193"/>
          <path class="signal" pathLength="100" d="M4 27H64L76 15H127 M316 27H256L244 39H193"/>
          <g fill="currentColor" stroke="none">
            <path d="M135 12H155V17H140V24H152V29H140V37H155V42H135Z M169 12H185V17H169V37H185V42H169V37H164V17H169Z"/>
            <path d="M2 25h4v4H2z M31 40h4v4h-4z M80 43h4v4h-4z M314 25h4v4h-4z M285 10h4v4h-4z M236 7h4v4h-4z"/>
          </g>
        </svg>
      </a>
    </div>`;

  const overview = document.getElementById('overview');
  const art = id => `<svg class="panel-art" aria-hidden="true"><use href="./assets/panels.svg#${id}"></use></svg>`;
  overview.innerHTML = `
    <div class="wrap dashboard">
      <div class="tile intro">
        <h2 id="overview-title">Meet <span>Ec</span></h2>
      </div>
      <a class="tile planet" href="#about" aria-label="About Ec">
        <canvas id="panel-planet" aria-hidden="true"></canvas>
        <span class="tile-label">@${site.identity.handle}</span><span class="planet-caption">About me ↗</span>
      </a>
      <div class="tile panel-dock">
        <a href="#projects">Projects</a><a href="#ctf">CTF writeups</a><a href="#contact">Contact</a>
      </div>
      <a class="tile score" href="#ctf">
        ${art('cup')}<strong>3rd of 398</strong><span>JerseyCTF VI · 2026</span>
      </a>
      <a class="tile team" href="#about">
        ${art('bird')}<strong>Firebird</strong><span>HKUST CTF Team</span>
      </a>
      <a class="tile skills" href="#stack">
        <span class="tile-label">Toolkit ↗</span>
        <span class="tool-grid">${toolkit.map(iconLane).join('')}</span>
      </a>
      <div class="tile clock">${art('city')}<time></time><span>Hong Kong · UTC+8</span></div>
      <a class="tile teaching" href="#experience"><strong>1,000+</strong><span>CTF students</span></a>
      <a class="tile notebook" href="#ctf">${art('notes')}<strong>${document.querySelectorAll('.ctf-index li').length} challenge notes</strong></a>
      <a class="tile research" href="#projects">${art('model')}<strong>AI safety</strong><span>Code review study ↗</span></a>
      <a class="tile lab-tile" href="#lab"><span class="tile-label">Cell lab ↗</span><span class="hero-trail" aria-hidden="true"></span></a>
      <button type="button" class="tile console-tile" aria-controls="terminal"><strong>&gt;_</strong><span>Open terminal</span></button>
      <a class="tile github" href="#github-activity"><strong>${github.commits.toLocaleString('en-US')} commits</strong><span>GitHub activity ↓</span></a>
      <a class="tile builds" href="#projects">
        <span><strong>${site.projects.length}</strong>Projects ↗</span>
        ${art('build')}
      </a>
    </div>
    <section class="wrap github-activity" id="github-activity" aria-labelledby="github-heading">
      <div class="activity-heading">
        <h3 id="github-heading" class="kicker">GitHub activity · ${github.snapshot}</h3>
        <a href="${site.identity.links.github}">@${site.identity.handle} ↗</a>
      </div>
      <dl>
        <div><dt>Days with commits</dt><dd>${github.activeDays}</dd></div>
        <div><dt>Commits since ${site.identity.since}</dt><dd>${github.commits.toLocaleString('en-US')}</dd></div>
      </dl>
      <p>Based on my commits to the default branches of ${github.repositories} public and private repositories I own, using Hong Kong time.</p>
    </section>`;
  overview.querySelector('.console-tile').addEventListener('click', () => document.querySelector('.nav__terminal').click());
  const spotlight = window.matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)');
  let activeTile;
  let pointerX, pointerY;

  function positionGlow() {
    if (!activeTile || !spotlight.matches) return;
    const rect = activeTile.getBoundingClientRect();
    activeTile.style.setProperty('--spot-x', `${pointerX - rect.left - activeTile.clientLeft}px`);
    activeTile.style.setProperty('--spot-y', `${pointerY - rect.top - activeTile.clientTop}px`);
  }

  function trackPointer(event) {
    if (!spotlight.matches || event.pointerType === 'touch') return;
    activeTile = event.target.closest('.tile');
    pointerX = event.clientX;
    pointerY = event.clientY;
    positionGlow();
  }

  overview.addEventListener('pointerover', trackPointer);
  overview.addEventListener('pointermove', trackPointer);
  overview.addEventListener('pointerleave', () => { activeTile = null; });
  window.addEventListener('scroll', positionGlow, { passive: true });
  window.addEventListener('resize', positionGlow);
  const clock = overview.querySelector('time');
  const format = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Hong_Kong', hour: '2-digit', minute: '2-digit' });
  function showTime() {
    clock.textContent = format.format(new Date());
    setTimeout(showTime, 60000 - Date.now() % 60000);
  }
  showTime();
}
