import { site } from '../data.js?v=9af8043';
import { emphasize } from '../emphasis.js';

function el(tag, className, ...children) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  node.append(...children);
  return node;
}

function item(node, index = 0) {
  node.setAttribute('data-reveal-item', '');
  node.style.setProperty('--i', String(index));
  return node;
}

function renderSection(id, content) {
  const root = document.getElementById(id);
  if (!root) return;

  const { index, label } = root.dataset;
  const title = el('h2', 'kicker', `${index} — ${label}`);
  title.id = `${id}-title`;
  root.setAttribute('aria-labelledby', title.id);

  const layout = el('div', 'wrap dossier-layout', item(title), content());
  layout.setAttribute('data-reveal', '');
  root.replaceChildren(layout);
}

function about() {
  const { statement, bio } = site.identity;
  return el('div', 'about__body',
    item(el('p', 'about__statement display', statement), 1),
    ...bio.map((paragraph, i) => item(el('p', 'about__bio', paragraph), i + 2)),
  );
}

function stack() {
  return el('dl', 'stack__ledger', ...site.stack.map(({ group, items }, i) => {
    const list = el('ul', 'stack__items', ...items.map(name => el('li', 'stack__item', name)));
    return item(el('div', 'stack__row',
      el('dt', 'stack__group mono', group),
      el('dd', 'stack__def', list),
    ), i + 1);
  }));
}

function experience() {
  const list = el('div', 'roles');
  for (const job of site.experience) {
    const card = el('article', 'role',
      el('header', 'role__header',
        el('p', 'role__org', job.organisation),
        el('h3', 'role__title', job.role),
        el('p', 'role__dates', job.dates),
      ),
      el('p', 'role__impact', el('strong', '', job.metric), job.outcome),
      el('dl', 'role__work', ...job.highlights.map(([label, detail]) =>
        el('div', '', el('dt', '', label), el('dd', '', ...emphasize(detail))),
      )),
    );
    list.append(card);
  }
  const additional = el('div', 'experience-list',
    el('h3', 'display', 'Research, teaching & competitions'),
    ...site.additionalExperience.map(({ title, context, text, art }) => {
      const graphic = el('div', 'experience-art');
      graphic.innerHTML = `<svg aria-hidden="true"><use href="./assets/panels.svg#${art}"></use></svg>`;
      return el('article', '',
        el('header', '', graphic, el('p', 'mono', context), el('h4', '', title)),
        el('p', '', ...emphasize(text)),
      );
    }),
  );
  return el('div', 'experience', list, additional);
}

function contactLink({ href, label }, i) {
  const anchor = el('a', `btn ${i === 0 ? 'btn--solid' : 'btn--ghost'} contact__link`, label);
  anchor.href = href;
  anchor.setAttribute('data-magnetic', '');
  if (/^https?:\/\//i.test(href)) {
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    const arrow = el('span', 'contact__arrow', '↗');
    arrow.setAttribute('aria-hidden', 'true');
    anchor.append(arrow, el('span', 'visually-hidden', ' (opens in new tab)'));
  }
  return item(anchor, i + 3);
}

function contact() {
  const { heading, note, links } = site.contact;
  return el('div', 'contact__inner',
    item(el('p', 'contact__title display h2', heading), 1),
    item(el('p', 'contact__note lede', note), 2),
    el('div', 'contact__links', ...links.map(contactLink)),
  );
}

export function init() {
  renderSection('about', about);
  renderSection('stack', stack);
  renderSection('experience', experience);
  renderSection('contact', contact);
}
