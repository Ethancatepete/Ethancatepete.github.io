import { site } from '../data.js';
import { rainRows } from '../rain.js';

const GITHUB_FALLBACK = 'https://github.com/Ethancatepete';

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined && text !== null) node.textContent = String(text);
  return node;
}

function isSafeUrl(url) {
  if (typeof url !== 'string' || !url.trim()) return false;
  try {
    const parsed = new URL(url, window.location.href);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

function prefersReduced() {
  try {
    return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  } catch {
    return false;
  }
}

export function init() {
  const root = document.getElementById('hero');
  if (!root || root.dataset.heroReady === 'true') return;
  root.dataset.heroReady = 'true';
  root.setAttribute('aria-labelledby', 'hero-title');

  const identity = (site && site.identity) || {};
  const handle = identity.handle || 'Ethancatepete';
  const since = identity.since != null ? identity.since : '';
  const tagline = identity.tagline || '';
  const github = isSafeUrl(identity.links && identity.links.github)
    ? identity.links.github
    : GITHUB_FALLBACK;

  const frag = document.createDocumentFragment();

  /* ---------- Margin annotations ---------- */
  const fig = el('p', 'hero-annot hero-annot--fig mono', 'FIG. 00 — LIVING SIGNAL');
  fig.setAttribute('aria-hidden', 'true');
  frag.appendChild(fig);

  function statusText() {
    const rows = Math.max(1, rainRows(window.innerWidth || 800, window.innerHeight || 800));
    return prefersReduced() ? `RAIN: STATIC · ROWS ${rows}` : `RAIN: ACTIVE · ROWS ${rows}`;
  }

  const status = el('p', 'hero-annot hero-annot--status mono', statusText());
  status.setAttribute('aria-hidden', 'true');
  frag.appendChild(status);

  /* Keep the readout in step with the viewport (rain row count) and with the
     reduced-motion preference. */
  let statusTimer = 0;
  window.addEventListener(
    'resize',
    () => {
      clearTimeout(statusTimer);
      statusTimer = setTimeout(() => {
        status.textContent = statusText();
      }, 140);
    },
    { passive: true }
  );
  try {
    const motionQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
    if (motionQuery) {
      const onMotionChange = () => {
        status.textContent = statusText();
      };
      if (motionQuery.addEventListener) motionQuery.addEventListener('change', onMotionChange);
      else if (motionQuery.addListener) motionQuery.addListener(onMotionChange);
    }
  } catch {
    /* matchMedia unavailable — the static label is fine. */
  }

  const scroll = el('a', 'hero-scroll mono');
  scroll.href = '#projects';
  scroll.setAttribute('aria-label', 'Scroll to the index of work');
  const scrollLabel = el('span', 'hero-scroll-label', 'SCROLL');
  scrollLabel.setAttribute('aria-hidden', 'true');
  scroll.appendChild(scrollLabel);
  const scrollLine = el('span', 'hero-scroll-line');
  scrollLine.setAttribute('aria-hidden', 'true');
  scroll.appendChild(scrollLine);
  frag.appendChild(scroll);

  /* ---------- Main column ---------- */
  const wrap = el('div', 'wrap hero-inner');

  const head = el('div', 'hero-head');
  head.appendChild(el('p', 'kicker hero-kicker', '00 — Signal'));

  const prompt = el('p', 'hero-prompt mono');
  const promptId = el('span', 'hero-prompt-id', 'ec@who:~$');
  promptId.setAttribute('aria-hidden', 'true');
  prompt.appendChild(promptId);
  prompt.appendChild(document.createTextNode(' '));
  prompt.appendChild(el('span', 'hero-prompt-cmd', 'whoami'));
  head.appendChild(prompt);
  wrap.appendChild(head);

  /* Title — textContent is exactly "Who is Ec"; decorative cursor is empty. */
  const title = el('h1', 'hero-title');
  title.id = 'hero-title';
  // Accessible name is exactly "Who is Ec" (the two-line, uppercased visual is
  // decorative layout); textContent stays "Who is Ec" as well.
  title.setAttribute('aria-label', 'Who is Ec');

  const lineTop = el('span', 'hero-line hero-line--top');
  lineTop.appendChild(el('span', 'hero-line-inner', 'Who is '));
  title.appendChild(lineTop);

  const lineName = el('span', 'hero-line hero-line--name');
  lineName.appendChild(el('span', 'hero-line-inner', 'Ec'));
  const cursor = el('span', 'hero-cursor');
  cursor.setAttribute('aria-hidden', 'true');
  lineName.appendChild(cursor);
  title.appendChild(lineName);
  wrap.appendChild(title);

  const rule = el('hr', 'rule hero-rule');
  wrap.appendChild(rule);

  /* ---------- Metadata strip ---------- */
  const meta = el('p', 'hero-meta mono');
  const metaParts = [handle, since !== '' ? `SINCE ${since}` : null, 'SYSTEMS / SIMULATIONS / SIGNALS'].filter(Boolean);
  metaParts.forEach((part, i) => {
    if (i > 0) {
      const dot = el('span', 'hero-meta-sep', '·');
      dot.setAttribute('aria-hidden', 'true');
      meta.appendChild(dot);
    }
    meta.appendChild(el('span', 'hero-meta-item', part));
  });
  wrap.appendChild(meta);

  /* ---------- Tagline ---------- */
  const lede = el('p', 'lede hero-lede', tagline);
  wrap.appendChild(lede);

  /* ---------- CTAs ---------- */
  const cta = el('div', 'hero-cta');

  const work = el('a', 'btn btn--solid hero-cta-link', 'Index the work ↓');
  work.href = '#projects';
  work.setAttribute('data-magnetic', '');
  work.setAttribute('data-cursor', 'grow');
  cta.appendChild(work);

  const gh = el('a', 'btn btn--ghost hero-cta-link', 'GitHub ↗');
  gh.href = github;
  gh.target = '_blank';
  gh.rel = 'noopener noreferrer';
  gh.setAttribute('data-magnetic', '');
  gh.setAttribute('data-cursor', 'grow');
  cta.appendChild(gh);

  wrap.appendChild(cta);
  frag.appendChild(wrap);

  root.replaceChildren(frag);
}
