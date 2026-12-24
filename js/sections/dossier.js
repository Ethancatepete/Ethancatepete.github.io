// Who is Ec — dossier: #about, #stack, #trace, #contact
// Renders four editorial sections from the `site` data object.
// Reveal/magnetic attributes are consumed by js/motion.js; everything here
// renders visible if motion is absent.

import { site } from '../data.js';

/* ---------------------------------------------------------------- helpers */

const EXTERNAL = /^https?:\/\//i;

/**
 * Create an element with attributes and children. Text is always assigned
 * via textContent / text nodes — never innerHTML.
 */
function el(tag, attrs = {}, children = []) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs)) {
    if (value == null || value === false) continue;
    if (key === 'class') node.className = value;
    else if (key === 'text') node.textContent = value;
    else node.setAttribute(key, value === true ? '' : String(value));
  }
  for (const child of [].concat(children)) {
    if (child == null || child === false) continue;
    node.append(child instanceof Node ? child : document.createTextNode(String(child)));
  }
  return node;
}

/** Mark a node as a stagger item inside the nearest [data-reveal] container. */
function item(node, index = 0, variant = '') {
  node.setAttribute('data-reveal-item', variant);
  node.style.setProperty('--i', String(index));
  return node;
}

/** Standard section header: kicker + h2. */
function header(kickerText, titleId, titleText) {
  return el('header', { class: 'dossier-head', 'data-reveal': true }, [
    item(el('p', { class: 'kicker', text: kickerText }), 0),
    item(el('h2', { class: 'display h2 dossier-title', id: titleId, text: titleText }), 1),
  ]);
}

function clear(root) {
  root.replaceChildren();
}

/* ------------------------------------------------------------------ about */

const NUMBER_FORMAT = new Intl.NumberFormat('en-US');

function formatNumber(n, grouped) {
  return grouped ? NUMBER_FORMAT.format(n) : String(n);
}

/**
 * A stat value. The final value is always present in the DOM (accessible
 * label + no-JS / reduced-motion state). When the value starts with a number,
 * the numeric part counts up from zero the first time the stat scrolls into
 * view — unless the visitor prefers reduced motion.
 */
function statValue(value) {
  const raw = String(value);
  const match = /^(\d[\d,]*)([^\d]*)$/.exec(raw.trim());

  const dd = el('dd', { class: 'about__stat-value display' });

  const plain = () => {
    dd.append(el('span', { class: 'about__stat-text', text: raw }));
    return { node: dd, animate: null };
  };

  if (!match) return plain();

  const grouped = match[1].includes(',');
  const target = Number(match[1].replace(/,/g, ''));
  const suffix = match[2];
  if (!Number.isFinite(target)) return plain();

  const num = el('span', {
    class: 'about__stat-num',
    'aria-hidden': 'true',
    text: formatNumber(target, grouped),
  });
  dd.append(num);
  if (suffix) {
    dd.append(el('span', { class: 'about__stat-suf', 'aria-hidden': 'true', text: suffix }));
  }
  // Screen readers get the final value; the animated copy is decorative.
  dd.append(el('span', { class: 'visually-hidden', text: raw }));

  return {
    node: dd,
    animate(reduced) {
      if (reduced) return;
      const duration = 1100;
      const start = performance.now();
      num.textContent = formatNumber(0, grouped);
      const tick = (now) => {
        const progress = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        num.textContent = formatNumber(Math.round(target * eased), grouped);
        if (progress < 1) {
          requestAnimationFrame(tick);
        } else {
          num.textContent = formatNumber(target, grouped);
        }
      };
      requestAnimationFrame(tick);
    },
  };
}

function buildStat(stat, index) {
  const value = statValue(stat.value ?? '');
  const row = el('div', { class: 'about__stat' }, [
    el('dt', { class: 'about__stat-label', text: String(stat.label ?? '') }),
    value.node,
  ]);
  if (value.animate) {
    row.setAttribute('data-stat-animate', '');
    row.__statAnimate = value.animate;
  }
  item(row, index);
  return row;
}

function setupCountUp(root) {
  const nodes = root.querySelectorAll('[data-stat-animate]');
  if (!nodes.length || typeof IntersectionObserver !== 'function') return;

  const reduceQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const isReduced = () =>
    reduceQuery.matches || document.documentElement.classList.contains('has-reduced-motion');

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        const fn = entry.target.__statAnimate;
        if (typeof fn === 'function') fn(isReduced());
      }
    },
    { threshold: 0.35 }
  );

  nodes.forEach((node) => observer.observe(node));
}

function renderAbout(root) {
  if (!root) return;
  const identity = site.identity ?? {};
  const stats = Array.isArray(site.stats) ? site.stats : [];

  root.setAttribute('aria-labelledby', 'about-title');

  const metaRows = [
    ['Name', identity.name],
    ['Handle', identity.handle ? `@${identity.handle}` : null],
    ['Since', identity.since != null ? String(identity.since) : null],
  ].filter(([, value]) => value != null);

  const meta = el(
    'dl',
    { class: 'about__meta', 'data-reveal': true },
    metaRows.map(([term, value], i) =>
      item(
        el('div', { class: 'about__meta-row' }, [
          el('dt', { class: 'about__meta-term', text: term }),
          el('dd', { class: 'about__meta-desc', text: value }),
        ]),
        i
      )
    )
  );

  const aside = el('aside', { class: 'about__aside', 'aria-label': 'Dossier metadata' }, [
    el('p', { class: 'about__sec mono' }, [
      el('span', { class: 'about__sec-mark', text: '§ 02' }),
      el('span', { class: 'about__sec-label', text: 'Dossier' }),
    ]),
    meta,
  ]);

  const statement = el('div', { class: 'about__lead', 'data-reveal': true }, [
    item(el('p', { class: 'about__statement display', text: identity.statement ?? '' }), 0),
  ]);

  const bio = el(
    'div',
    { class: 'about__bio', 'data-reveal': true },
    (Array.isArray(identity.bio) ? identity.bio : []).map((paragraph, i) =>
      item(el('p', { text: paragraph }), i)
    )
  );

  const statList = el(
    'dl',
    { class: 'about__stats' },
    stats.map((stat, i) => buildStat(stat, i))
  );

  const statsBlock = el('div', { class: 'about__stats-wrap', 'data-reveal': true }, [
    item(el('p', { class: 'about__fig mono', text: 'FIG. 02 — At a glance' }), 0),
    statList,
  ]);

  const body = el('div', { class: 'about__body' }, [statement, bio, statsBlock]);

  clear(root);
  root.append(
    el('div', { class: 'wrap' }, [
      header('02 — Dossier', 'about-title', 'The short version'),
      el('div', { class: 'about__grid' }, [aside, body]),
    ])
  );

  setupCountUp(root);
}

/* ------------------------------------------------------------------ stack */

function renderStack(root) {
  if (!root) return;
  const groups = Array.isArray(site.stack) ? site.stack : [];

  root.setAttribute('aria-labelledby', 'stack-title');

  const ledger = el(
    'dl',
    { class: 'stack__ledger', 'data-reveal': true },
    groups.map((group, i) => {
      const list = el(
        'ul',
        { class: 'stack__items' },
        (Array.isArray(group.items) ? group.items : []).map((name) =>
          el('li', { class: 'stack__item', text: String(name) })
        )
      );
      return item(
        el('div', { class: 'stack__row' }, [
          el('dt', { class: 'stack__group', text: String(group.group ?? '') }),
          el('dd', { class: 'stack__def' }, [list]),
        ]),
        i
      );
    })
  );

  const head = el('header', { class: 'dossier-head', 'data-reveal': true }, [
    item(el('p', { class: 'kicker', text: '03 — Stack' }), 0),
    item(el('h2', { class: 'display h2 dossier-title', id: 'stack-title', text: 'On the bench' }), 1),
    item(
      el('p', { class: 'dossier-note mono', text: 'SPEC. 03 — Languages, systems and tools in use' }),
      2
    ),
  ]);

  clear(root);
  root.append(el('div', { class: 'wrap' }, [head, ledger]));
}

/* ------------------------------------------------------------------ trace */

function renderTrace(root) {
  if (!root) return;
  const entries = Array.isArray(site.trace) ? site.trace : [];

  root.setAttribute('aria-labelledby', 'trace-title');

  const list = el(
    'ol',
    { class: 'trace__list' },
    entries.map((entry, i) =>
      item(
        el('li', { class: 'trace__entry' }, [
          el('span', { class: 'trace__node', 'aria-hidden': 'true' }),
          el('span', { class: 'trace__year display', text: String(entry.year ?? '') }),
          el('div', { class: 'trace__body' }, [
            el('h3', { class: 'trace__title display', text: String(entry.title ?? '') }),
            el('p', { class: 'trace__text', text: String(entry.text ?? '') }),
          ]),
        ]),
        i
      )
    )
  );

  const head = el('header', { class: 'dossier-head', 'data-reveal': true }, [
    item(el('p', { class: 'kicker', text: '04 — Trace' }), 0),
    item(
      el('h2', { class: 'display h2 dossier-title', id: 'trace-title', text: 'The trace so far' }),
      1
    ),
    item(el('p', { class: 'dossier-note mono', text: 'FIG. 04 — First repository to now, in order' }), 2),
  ]);

  clear(root);
  root.append(
    el('div', { class: 'wrap' }, [head, el('div', { class: 'trace__body-wrap' }, [list])])
  );
}

/* ---------------------------------------------------------------- contact */

function renderContact(root) {
  if (!root) return;
  const contact = site.contact ?? {};
  const links = Array.isArray(contact.links) ? contact.links : [];

  root.setAttribute('aria-labelledby', 'contact-title');

  const linkRow = el(
    'div',
    { class: 'contact__links', 'data-reveal': true },
    links.map((link, i) => {
      const href = String(link.href ?? '#');
      const external = EXTERNAL.test(href);
      const attrs = {
        class: `btn ${i === 0 ? 'btn--solid' : 'btn--ghost'} contact__link`,
        href,
        'data-magnetic': true,
        'data-cursor': 'grow',
      };
      if (external) {
        attrs.target = '_blank';
        attrs.rel = 'noopener noreferrer';
      }
      const anchor = el('a', attrs, [
        el('span', { class: 'contact__link-label', text: String(link.label ?? href) }),
        el('span', { class: 'contact__arrow', 'aria-hidden': 'true', text: '↗' }),
      ]);
      if (external) {
        anchor.append(el('span', { class: 'visually-hidden', text: ' (opens in new tab)' }));
      }
      return item(anchor, i);
    })
  );

  const year = new Date().getFullYear();

  const colophon = item(
    el('p', { class: 'contact__colophon mono' }, [
      el('span', { class: 'contact__credit' }, [
        el('span', { class: 'contact__credit-line', text: 'Built from scratch. No framework.' }),
        ' ',
        el('span', { class: 'contact__credit-line', text: 'One automaton.' }),
      ]),
      el('span', { class: 'contact__year', text: `Who is Ec / ${year}` }),
    ]),
    0
  );

  const body = el('div', { class: 'contact__inner' }, [
    el('header', { class: 'dossier-head', 'data-reveal': true }, [
      item(el('p', { class: 'kicker', text: '06 — Contact' }), 0),
      item(
        el('h2', {
          class: 'display contact__title',
          id: 'contact-title',
          text: String(contact.heading ?? ''),
        }),
        1
      ),
    ]),
    el('div', { class: 'contact__say', 'data-reveal': true }, [
      item(el('p', { class: 'contact__note lede', text: String(contact.note ?? '') }), 0),
    ]),
    linkRow,
    el('div', { class: 'contact__end', 'data-reveal': true }, [colophon]),
  ]);

  clear(root);
  root.append(el('div', { class: 'wrap' }, [body]));
}

/* ------------------------------------------------------------------- init */

export function init() {
  renderAbout(document.getElementById('about'));
  renderStack(document.getElementById('stack'));
  renderTrace(document.getElementById('trace'));
  renderContact(document.getElementById('contact'));
}
