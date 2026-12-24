// Who is Ec — shell module
// Builds: #site-nav (wordmark, links, theme toggle, mobile panel),
//         #scroll-progress, #section-rail, #site-footer.
// Owns theme state: dark by default, overridden only by a stored choice
// in localStorage["ec-theme"]. The OS colour-scheme preference is ignored.

import { site } from './data.js';

const THEME_KEY = 'ec-theme';
const MOBILE_QUERY = '(min-width: 860px)';

const NAV_LINKS = [
  { href: '#projects', num: '01', label: 'Index' },
  { href: '#about', num: '02', label: 'Dossier' },
  { href: '#lab', num: '05', label: 'Lab' },
  { href: '#contact', num: '06', label: 'Contact' },
];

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

  const listItems = NAV_LINKS.map(
    (link) =>
      `<li><a class="nav__link" href="${link.href}"><span class="nav__num" aria-hidden="true">${link.num}</span><span class="nav__label">${link.label}</span></a></li>`
  ).join('');

  const panelItems = NAV_LINKS.map(
    (link) =>
      `<li><a class="nav__panel-link" href="${link.href}"><span class="nav__panel-num" aria-hidden="true">${link.num}</span><span class="nav__panel-label">${link.label}</span></a></li>`
  ).join('');

  nav.innerHTML = `
    <div class="nav__bar wrap">
      <a class="nav__brand" href="#hero" aria-label="Who is Ec — back to top">
        <span class="nav__brand-mark" aria-hidden="true">ec@who:~$</span>
        <span class="nav__brand-sub" aria-hidden="true">Who is Ec</span>
      </a>
      <nav class="nav__primary" aria-label="Primary">
        <ul class="nav__list">${listItems}</ul>
      </nav>
      <div class="nav__actions">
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
      <p class="nav__panel-meta"><span>Who is Ec</span><span>00 — 06</span></p>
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

/* ---------- Section rail ---------- */

function renderRail() {
  const rail = document.getElementById('section-rail');
  if (!rail) return;

  const sections = Array.from(document.querySelectorAll('#main [data-section]'));
  if (sections.length === 0) return;

  const entries = sections.map((section) => {
    const id = section.id || section.dataset.section;
    return {
      id,
      num: section.dataset.index || '',
      label: section.dataset.label || id,
    };
  });

  rail.innerHTML = entries
    .map(
      (entry) =>
        `<a class="rail__item" href="#${entry.id}" data-rail="${entry.id}">` +
        `<span class="rail__label">${entry.label}</span>` +
        `<span class="rail__num" aria-hidden="true">${entry.num}</span>` +
        `<span class="rail__tick" aria-hidden="true"></span>` +
        `</a>`
    )
    .join('');

  const items = new Map();
  rail.querySelectorAll('[data-rail]').forEach((item) => {
    items.set(item.dataset.rail, item);
  });

  let current = '';
  const setActive = (id) => {
    if (id === current || !items.has(id)) return;
    current = id;
    items.forEach((item, key) => {
      const on = key === id;
      item.classList.toggle('is-active', on);
      if (on) item.setAttribute('aria-current', 'location');
      else item.removeAttribute('aria-current');
    });
  };

  const firstId = entries[0].id;
  const lastId = entries[entries.length - 1].id;
  setActive(firstId);

  // The active entry is the section crossing the viewport's mid-line. Reading
  // geometry on scroll (instead of an IntersectionObserver band) is
  // deterministic: at a boundary exactly one section owns the line.
  return function syncRailToScroll() {
    const doc = document.documentElement;
    const y = window.scrollY || doc.scrollTop || 0;
    if (y + window.innerHeight >= doc.scrollHeight - 4) {
      setActive(lastId);
      return;
    }
    if (y <= 2) {
      setActive(firstId);
      return;
    }
    const line = window.innerHeight * 0.5;
    let activeId = firstId;
    sections.forEach((section) => {
      if (section.getBoundingClientRect().top <= line) {
        activeId = section.id || section.dataset.section;
      }
    });
    setActive(activeId);
  };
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
    <div class="wrap footer__inner">
      <div class="footer__top">
        <a class="footer__mark" href="#hero" aria-label="Who is Ec — back to top">EC://</a>
        <div class="footer__aside">
          <p class="footer__tagline">Who is Ec</p>
          <p class="footer__handle">@Ethancatepete</p>
        </div>
      </div>
      <div class="footer__row">
        <nav class="footer__links" aria-label="Elsewhere">
          <a class="footer__link" data-footer-github href="${github}" target="_blank" rel="noopener noreferrer">GitHub <span class="footer__arrow" aria-hidden="true">↗</span></a>
          <a class="footer__link" href="${source}" target="_blank" rel="noopener noreferrer">Source <span class="footer__arrow" aria-hidden="true">↗</span></a>
        </nav>
        <div class="footer__meta">
          <p>Built from scratch — no framework.</p>
          <p>© ${year}</p>
        </div>
      </div>
    </div>`;

  const ghLink = footer.querySelector('[data-footer-github]');
  if (ghLink) ghLink.setAttribute('href', github);
}

/* ---------- Scroll: nav state + progress bar ---------- */

function initScroll(nav, syncRail) {
  const progress = document.getElementById('scroll-progress');
  let ticking = false;

  const update = () => {
    ticking = false;
    const doc = document.documentElement;
    const y = window.scrollY || doc.scrollTop || 0;
    const max = doc.scrollHeight - window.innerHeight;
    const fraction = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
    if (progress) progress.style.transform = `scaleX(${fraction})`;
    if (nav) nav.classList.toggle('is-scrolled', y > 24);
    if (typeof syncRail === 'function') syncRail();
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
  const syncRail = renderRail();
  renderFooter();
  initScroll(nav, syncRail);
}
