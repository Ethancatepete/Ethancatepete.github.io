import { site } from '../data.js';

const GITHUB_FALLBACK = 'https://github.com/Ethancatepete';

/**
 * Build an element with an optional class list and plain-text content.
 * All dynamic values go through textContent — never innerHTML.
 */
function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined && text !== null) node.textContent = String(text);
  return node;
}

function safeId(value) {
  const cleaned = String(value ?? '')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return cleaned || 'project';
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

function buildArrow() {
  const arrow = el('span', 'proj-row__arrow', '\u2197');
  arrow.setAttribute('aria-hidden', 'true');
  return arrow;
}

function buildTags(stack) {
  const list = el('ul', 'proj-tags');
  list.setAttribute('aria-label', 'Stack');
  const items = Array.isArray(stack) ? stack : [];
  for (const item of items) {
    list.append(el('li', 'tag proj-tag', item));
  }
  return list;
}

function buildLink(project) {
  if (!isSafeUrl(project.link)) {
    const local = el('span', 'proj-row__nolink mono', 'local');
    local.setAttribute('aria-label', 'No public link');
    return local;
  }
  const link = el('a', 'proj-row__link');
  link.href = project.link;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.dataset.cursor = 'grow';
  link.dataset.magnetic = '';
  link.setAttribute('aria-label', `${project.name} on GitHub (opens in a new tab)`);
  link.append(buildArrow());
  return link;
}

function buildMeta(project, featured) {
  const meta = el('div', 'proj-row__meta mono');
  if (featured) meta.append(el('span', 'proj-row__flag mono', 'Featured'));
  meta.append(el('span', 'proj-row__year', project.year));
  meta.append(el('span', 'proj-row__kind', project.kind));
  const status = el('span', 'proj-row__status', project.status);
  status.dataset.status = project.status || 'experiment';
  meta.append(status);
  return meta;
}

function buildToggle(project, bodyId) {
  const toggle = el('button', 'proj-toggle');
  toggle.type = 'button';
  toggle.setAttribute('aria-expanded', 'false');
  toggle.setAttribute('aria-controls', bodyId);
  toggle.dataset.cursor = 'grow';

  const label = el('span', 'proj-toggle__label', 'Details');
  label.append(el('span', 'visually-hidden', ` for ${project.name}`));
  const sign = el('span', 'proj-toggle__sign', '+');
  sign.setAttribute('aria-hidden', 'true');
  toggle.append(label, sign);
  return toggle;
}

function buildSpecimen(project) {
  const strip = el('dl', 'proj-specimen');

  const cell = (key, valueNode) => {
    const wrap = el('div', 'proj-specimen__cell');
    wrap.append(el('dt', 'proj-specimen__key mono', key));
    const dd = el('dd', 'proj-specimen__val');
    dd.append(valueNode);
    wrap.append(dd);
    return wrap;
  };

  strip.append(cell('Kind', document.createTextNode(String(project.kind ?? '\u2014'))));
  strip.append(cell('Year', document.createTextNode(String(project.year ?? '\u2014'))));
  strip.append(cell('Status', document.createTextNode(String(project.status ?? '\u2014'))));

  const stackCell = el('div', 'proj-specimen__cell proj-specimen__cell--stack');
  stackCell.append(el('dt', 'proj-specimen__key mono', 'Stack'));
  const stackVal = el('dd', 'proj-specimen__val');
  stackVal.append(buildTags(project.stack));
  stackCell.append(stackVal);
  strip.append(stackCell);

  return strip;
}

function renderProject(project, index) {
  const id = safeId(project.id ?? `p-${index + 1}`);
  const featured = Boolean(project.featured);
  const bodyId = `proj-body-${id}`;
  const titleId = `proj-title-${id}`;

  const row = el('article', featured ? 'proj-row proj-row--featured' : 'proj-row');
  row.dataset.revealItem = '';
  row.style.setProperty('--i', String(index));
  row.dataset.cursor = 'grow';
  row.dataset.projectId = id;
  if (project.status) row.dataset.status = project.status;

  const head = el('div', 'proj-row__head');

  const idx = el('span', 'proj-row__idx mono', `P.${String(index + 1).padStart(2, '0')}`);
  idx.setAttribute('aria-hidden', 'true');

  const name = el('h3', 'display proj-row__name', project.name);
  name.id = titleId;

  const actions = el('div', 'proj-row__actions');
  actions.append(buildLink(project));

  let toggle = null;
  if (!featured) {
    toggle = buildToggle(project, bodyId);
    actions.append(toggle);
  }

  head.append(idx, name, buildMeta(project, featured), actions);

  const summary = el('p', 'proj-row__summary', project.summary);

  row.append(head, summary);

  if (featured) {
    row.append(el('p', 'proj-row__desc', project.description));
    row.append(buildSpecimen(project));
  } else {
    const body = el('div', 'proj-body');
    body.id = bodyId;

    const inner = el('div', 'proj-body__inner');
    const content = el('div', 'proj-body__content');
    content.append(el('p', 'proj-row__desc', project.description), buildTags(project.stack));

    inner.append(content);
    body.append(inner);
    row.append(body);

    toggle.addEventListener('click', () => {
      const open = row.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
    });
  }

  return row;
}

function buildHead() {
  const head = el('div', 'wrap proj-head');
  head.dataset.reveal = '';

  const kicker = el('p', 'kicker proj-head__kicker', '01 \u2014 Index');
  kicker.dataset.revealItem = '';

  const title = el('h2', 'h2 proj-head__title', 'Things I built to find out what happens');
  title.id = 'projects-title';
  title.dataset.revealItem = '';
  title.style.setProperty('--i', '1');

  const lede = el(
    'p',
    'lede proj-head__lede',
    'A ruled index of systems, simulations and studies \u2014 two specimens pulled out, the rest filed as a ledger.',
  );
  lede.dataset.revealItem = '';
  lede.style.setProperty('--i', '2');

  const rule = el('div', 'rule proj-head__rule');
  rule.dataset.revealItem = 'rule';
  rule.style.setProperty('--i', '3');

  head.append(kicker, title, lede, rule);
  return head;
}

function buildFoot(projects) {
  const foot = el('div', 'wrap proj-foot');
  const publicCount = projects.filter((project) => isSafeUrl(project.link)).length;
  const entryWord = projects.length === 1 ? 'entry' : 'entries';

  const count = el('p', 'mono proj-foot__count', `${projects.length} ${entryWord} \u2014 ${publicCount} public on GitHub`);

  const github =
    (site && site.identity && site.identity.links && isSafeUrl(site.identity.links.github) && site.identity.links.github) ||
    GITHUB_FALLBACK;

  const all = el('a', 'proj-foot__all');
  all.href = github;
  all.target = '_blank';
  all.rel = 'noopener noreferrer';
  all.dataset.cursor = 'grow';
  all.dataset.magnetic = '';
  all.append('Everything on GitHub ');
  const arrow = el('span', 'proj-foot__arrow', '\u2197');
  arrow.setAttribute('aria-hidden', 'true');
  all.append(arrow);
  all.setAttribute('aria-label', 'Everything on GitHub (opens in a new tab)');

  foot.append(count, all);
  return foot;
}

export function init() {
  const root = document.getElementById('projects');
  if (!root) return;

  const projects = Array.isArray(site && site.projects) ? site.projects : [];

  root.setAttribute('aria-labelledby', 'projects-title');
  root.textContent = '';

  root.append(buildHead());

  const ledger = el('div', 'wrap proj-ledger');
  ledger.dataset.reveal = '';
  projects.forEach((project, index) => {
    ledger.append(renderProject(project, index));
  });
  root.append(ledger);

  root.append(buildFoot(projects));
}
