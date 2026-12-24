// Who is Ec — shell module
// Builds the orbital header, navigation shell and footer.
// Owns theme state: dark by default, overridden only by a stored choice
// in localStorage["ec-theme"]. The OS colour-scheme preference is ignored.

import { site } from './data.js';
import { initTerminal } from './terminal.js';

const THEME_KEY = 'ec-theme';
const MOBILE_QUERY = '(min-width: 860px)';

const ICON_SUN = `<svg class="nav__icon nav__icon--sun" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
  <circle cx="12" cy="12" r="4"/>
  <path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9 7 7M17 17l2.1 2.1M19.1 4.9 17 7M7 17l-2.1 2.1"/>
</svg>`;

const ICON_MOON = `<svg class="nav__icon nav__icon--moon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
  <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>
</svg>`;

let initialised = false;

/* ---------- Theme ---------- */

function readStoredTheme() {
  try {
    const value = window.localStorage.getItem(THEME_KEY);
    return value === 'light' || value === 'dark' ? value : null;
  } catch {
    return null;
  }
}

/* Theme state. */
function applyTheme(theme, persist) {
  const root = document.documentElement;
  root.dataset.theme = theme;

  // Keep the browser chrome in step with the active surface colour.
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    const bg = getComputedStyle(root).getPropertyValue('--bg').trim();
    if (bg) meta.setAttribute('content', bg);
  }

  const next = theme === 'dark' ? 'light' : 'dark';
  document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
    const label = `Switch to ${next} theme`;
    btn.setAttribute('aria-label', label);
    btn.setAttribute('title', label);
    btn.setAttribute('aria-pressed', theme === 'light' ? 'true' : 'false');
  });

  if (persist) {
    try {
      window.localStorage.setItem(THEME_KEY, theme);
    } catch {
      /* storage unavailable — theme still applies for this session */
    }
  }
}

/* Default theme is always dark; only a stored choice can override it. */
function initTheme() {
  applyTheme(readStoredTheme() || 'dark', false);

  document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const current = document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
      applyTheme(current === 'light' ? 'dark' : 'light', true);
    });
  });
}

/* ---------- Nav ---------- */

function renderNav() {
  const nav = document.getElementById('site-nav');
  if (!nav) return null;

  const links = Array.from(document.querySelectorAll('#main [data-section]:not(#hero)'));
  const listItems = links.map(({ id, dataset }, i) =>
    `<li><a class="nav__link" href="#${id}" style="--station:${i}">${dataset.label}</a></li>`
  ).join('');

  const panelItems = links.map(({ id, dataset }) =>
    `<li><a class="nav__panel-link" href="#${id}"><span class="nav__panel-num" aria-hidden="true">${dataset.index}</span><span class="nav__panel-label">${dataset.label}</span></a></li>`
  ).join('');

  nav.innerHTML = `
    <div class="nav__bar wrap">
      <a class="nav__brand" href="#hero" aria-label="Who is Ec — back to top">
        <svg class="nav__planet" viewBox="0 0 48 36" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
          <circle cx="24" cy="18" r="13"/>
          <path d="M12 14Q4 20 3 26C3 35 46 15 45 9Q45 6 35 9"/>
          <circle cx="39" cy="15" r="2.5" fill="currentColor"/>
        </svg>
        <span class="nav__brand-mark" aria-hidden="true">Ec</span>
      </a>
      <nav class="nav__primary" aria-label="Primary">
        <svg class="nav__orbit" viewBox="0 0 700 20" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 18 Q350 -10 700 18" fill="none" stroke="currentColor"/>
        </svg>
        <ul class="nav__list" style="--stations:${links.length}">${listItems}</ul>
      </nav>
      <span class="nav__location" aria-hidden="true"></span>
      <div class="nav__actions">
        <button class="nav__terminal" type="button" aria-haspopup="dialog" aria-controls="terminal" aria-label="Open navigation terminal" title="Terminal (backtick)">&gt;_</button>
        <button class="nav__theme" type="button" data-theme-toggle aria-label="Switch to light theme" aria-pressed="false">
          ${ICON_SUN}
          ${ICON_MOON}
        </button>
        <button class="nav__menu" type="button" aria-expanded="false" aria-controls="nav-panel" aria-label="Open menu">
          <span class="nav__menu-bars" aria-hidden="true"><span></span><span></span></span>
        </button>
      </div>
    </div>
    <div class="nav__panel" id="nav-panel" hidden>
      <nav aria-label="Mobile">
        <ul class="nav__panel-list">${panelItems}</ul>
      </nav>
      <p class="nav__panel-meta"><span>Who is Ec</span><span>@Ethancatepete</span></p>
    </div>`;

  const menuBtn = nav.querySelector('.nav__menu');
  const panel = nav.querySelector('.nav__panel');
  if (!menuBtn || !panel) return nav;

  let isOpen = false;

  const openMenu = () => {
    if (isOpen) return;
    isOpen = true;
    panel.hidden = false;
    menuBtn.setAttribute('aria-expanded', 'true');
    menuBtn.setAttribute('aria-label', 'Close menu');
    document.documentElement.classList.add('nav-open');
    const first = panel.querySelector('a[href], button:not([disabled])');
    if (first) first.focus();
  };

  const closeMenu = (restoreFocus) => {
    if (!isOpen) return;
    isOpen = false;
    panel.hidden = true;
    menuBtn.setAttribute('aria-expanded', 'false');
    menuBtn.setAttribute('aria-label', 'Open menu');
    document.documentElement.classList.remove('nav-open');
    if (restoreFocus) menuBtn.focus();
  };

  initTerminal(nav.querySelector('.nav__terminal'), () => closeMenu(false));

  menuBtn.addEventListener('click', () => {
    if (isOpen) closeMenu(true);
    else openMenu();
  });

  panel.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      closeMenu(true);
      return;
    }
    if (event.key !== 'Tab') return;
    const focusables = Array.from(panel.querySelectorAll('a[href], button:not([disabled])'));
    if (focusables.length === 0) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    const active = document.activeElement;
    if (event.shiftKey && (active === first || !panel.contains(active))) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && active === last) {
      event.preventDefault();
      first.focus();
    }
  });

  panel.querySelectorAll('a[href]').forEach((link) => {
    link.addEventListener('click', () => closeMenu(false));
  });

  try {
    const desktop = window.matchMedia(MOBILE_QUERY);
    const onBreakpoint = (event) => {
      if (event.matches) closeMenu(false);
    };
    if (typeof desktop.addEventListener === 'function') desktop.addEventListener('change', onBreakpoint);
    else if (typeof desktop.addListener === 'function') desktop.addListener(onBreakpoint);
  } catch {
    /* no matchMedia — the menu simply stays as toggled */
  }

  return nav;
}

/* ---------- Footer ---------- */

function renderFooter() {
  const footer = document.getElementById('site-footer');
  if (!footer) return;

  const github =
    (site && site.identity && site.identity.links && site.identity.links.github) ||
    'https://github.com/Ethancatepete';
  const source = 'https://github.com/Ethancatepete/Ethancatepete.github.io';
  const year = new Date().getFullYear();

  footer.innerHTML = `
    <div class="wrap footer__row">
        <nav class="footer__links" aria-label="Elsewhere">
          <a class="footer__link" data-footer-github href="${github}" target="_blank" rel="noopener noreferrer">GitHub <span class="footer__arrow" aria-hidden="true">↗</span></a>
          <a class="footer__link" href="${source}" target="_blank" rel="noopener noreferrer">Source <span class="footer__arrow" aria-hidden="true">↗</span></a>
        </nav>
        <div class="footer__meta">
          <a class="footer__link" href="#hero">Back to top ↑</a>
          <p>© ${year} @Ethancatepete</p>
        </div>
    </div>`;

  const ghLink = footer.querySelector('[data-footer-github]');
  if (ghLink) ghLink.setAttribute('href', github);
}

/* Track the section just below the fixed header. */
function initScroll(nav) {
  const sections = [...document.querySelectorAll('#main [data-section]')];
  const route = nav.querySelector('.nav__list');
  const locationLabel = nav.querySelector('.nav__location');
  const links = nav.querySelectorAll('.nav__link, .nav__panel-link');
  let current = -1;
  let ticking = false;

  const update = () => {
    ticking = false;
    const doc = document.documentElement;
    const y = window.scrollY || doc.scrollTop || 0;
    nav.classList.toggle('is-scrolled', y > 24);
    const line = nav.offsetHeight + 48;
    let index = sections.length - 1;
    if (y + innerHeight < doc.scrollHeight - 4) {
      while (index > 0 && sections[index].getBoundingClientRect().top > line) index--;
    }
    if (index === current) return;
    current = index;
    const { id, dataset } = sections[index];
    locationLabel.textContent = `${dataset.index} / ${dataset.label}`;
    route.style.setProperty('--active', index - 1);
    for (const link of links) {
      if (link.hash === `#${id}`) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  };

  const request = () => {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(update);
  };

  window.addEventListener('scroll', request, { passive: true });
  window.addEventListener('resize', request, { passive: true });
  update();
}

/* ---------- Init ---------- */

export function init() {
  if (initialised) return;
  initialised = true;

  const nav = renderNav();
  initTheme();
  renderFooter();
  if (nav) initScroll(nav);
}
