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
  const arrow = el('span', 'proj-arrow', '\u2197');
  arrow.setAttribute('aria-hidden', 'true');
  return arrow;
}

/* Stack reads as a quiet inline line, not a wall of chips. */
function buildTags(stack) {
  const list = el('ul', 'proj-tags');
  list.setAttribute('aria-label', 'Stack');
  const items = Array.isArray(stack) ? stack : [];
  for (const item of items) {
    list.append(el('li', 'proj-tag', item));
  }
  return list;
}

function buildLink(project) {
  if (!isSafeUrl(project.link)) {
    const local = el('span', 'proj-row__nolink', 'local');
    local.setAttribute('aria-label', 'No public link');
    return local;
  }
  const link = el('a', 'proj-row__link');
  link.href = project.link;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.dataset.magnetic = '';
  link.setAttribute('aria-label', `${project.name} on GitHub (opens in a new tab)`);
  link.append('GitHub ', buildArrow());
  return link;
}

function buildMeta(project, featured) {
  const meta = el('p', 'proj-row__meta mono');
  if (featured) meta.append(el('span', 'proj-row__flag', 'Featured'));
  if (project.year) meta.append(el('span', 'proj-row__year', project.year));
  if (project.kind) meta.append(el('span', 'proj-row__kind', project.kind));
  if (project.status) {
    const status = el('span', 'proj-row__status', project.status);
    status.dataset.status = project.status;
    meta.append(status);
  }
  return meta;
}

function buildToggle(project, bodyId) {
  const toggle = el('button', 'proj-toggle');
  toggle.type = 'button';
  toggle.setAttribute('aria-expanded', 'false');
  toggle.setAttribute('aria-controls', bodyId);

  const label = el('span', 'proj-toggle__label', 'Details');
  label.append(el('span', 'visually-hidden', ` for ${project.name}`));
  const sign = el('span', 'proj-toggle__sign', '+');
  sign.setAttribute('aria-hidden', 'true');
  toggle.append(label, sign);
  return toggle;
}

function renderProject(project, index) {
  const id = safeId(project.id ?? `p-${index + 1}`);
  const featured = Boolean(project.featured);
  const bodyId = `proj-body-${id}`;
  const titleId = `proj-title-${id}`;

  const row = el('article', featured ? 'proj-row proj-row--featured' : 'proj-row');
  row.dataset.revealItem = '';
  row.style.setProperty('--i', String(index));
  row.dataset.projectId = id;
  if (project.status) row.dataset.status = project.status;

  const head = el('div', 'proj-row__head');

  const idx = el('span', 'proj-row__idx mono', String(index + 1).padStart(2, '0'));
  idx.setAttribute('aria-hidden', 'true');

  const main = el('div', 'proj-row__main');

  const name = el('h3', 'proj-row__name', project.name);
  name.id = titleId;

  main.append(name, buildMeta(project, featured));

  if (project.summary) main.append(el('p', 'proj-row__summary', project.summary));

  const actions = el('div', 'proj-row__actions');
  actions.append(buildLink(project));

  head.append(idx, main, actions);
  row.append(head);

  const body = el('div', 'proj-body');
  body.id = bodyId;
  if (project.description) body.append(el('p', 'proj-row__desc', project.description));
  if (project.insight) body.append(el('p', 'proj-row__desc', project.insight));
  body.append(buildTags(project.stack));
  row.append(body);

  if (!featured) {
    body.hidden = true;
    const toggle = buildToggle(project, bodyId);
    actions.append(toggle);
    toggle.addEventListener('click', () => {
      body.hidden = !body.hidden;
      row.classList.toggle('is-open', !body.hidden);
      toggle.setAttribute('aria-expanded', String(!body.hidden));
    });
  }

  return row;
}

function buildHead(index) {
  const head = el('div', 'wrap proj-head');
  head.dataset.reveal = '';

  const kicker = el('p', 'kicker proj-head__kicker', `${index} — Selected work`);
  kicker.dataset.revealItem = '';

  const title = el('h2', 'display h2 proj-head__title', 'Things I’ve built');
  title.id = 'projects-title';
  title.dataset.revealItem = '';
  title.style.setProperty('--i', '1');

  head.append(kicker, title);
  return head;
}

function buildFoot(projects) {
  const foot = el('div', 'wrap proj-foot');
  const publicCount = projects.filter((project) => isSafeUrl(project.link)).length;
  const entryWord = projects.length === 1 ? 'entry' : 'entries';

  const count = el('p', 'mono proj-foot__count', `${projects.length} ${entryWord} \u00b7 ${publicCount} public on GitHub`);

  const github =
    (site && site.identity && site.identity.links && isSafeUrl(site.identity.links.github) && site.identity.links.github) ||
    GITHUB_FALLBACK;

  const all = el('a', 'proj-foot__all');
  all.href = github;
  all.target = '_blank';
  all.rel = 'noopener noreferrer';
  all.dataset.magnetic = '';
  all.append('Everything on GitHub ', buildArrow());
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

  root.append(buildHead(root.dataset.index));

  const ledger = el('div', 'wrap proj-ledger');
  ledger.dataset.reveal = '';
  projects.forEach((project, index) => {
    ledger.append(renderProject(project, index));
  });
  root.append(ledger);

  root.append(buildFoot(projects));
}
