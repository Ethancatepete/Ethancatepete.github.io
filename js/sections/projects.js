import { site } from '../data.js';
import { emphasize } from '../emphasis.js';

function el(tag, className, ...children) {
  const node = document.createElement(tag);
  node.className = className;
  node.append(...children);
  return node;
}

const number = n => String(n).padStart(2, '0');

function renderProject(project, index) {
  const [name, subtitle] = project.name.split(' — ');
  const title = el('h3', '', name);
  title.id = `project-${project.id}`;
  const source = project.link ? el('a', '', 'GitHub ↗') : el('span', '', 'Local');
  if (project.link) {
    source.href = project.link;
    source.target = '_blank';
    source.rel = 'noopener noreferrer';
    source.setAttribute('aria-label', `${name} on GitHub (opens in a new tab)`);
  }
  const meta = el('p', 'project-meta mono');
  if (project.featured) meta.append(el('strong', '', 'Featured'), ' · ');
  meta.append(project.dates, el('span', 'project-status', project.status));
  const article = el('article', 'project-card',
    el('header', '', el('span', 'project-number mono', number(index + 1)), title, source),
    meta,
  );
  article.setAttribute('aria-labelledby', title.id);
  if (subtitle) article.append(el('p', 'project-subtitle', subtitle));
  article.append(el('p', 'project-description', ...emphasize(project.description)));
  const detail = el('p', 'project-description', ...emphasize(project.detail));
  article.append(project.featured ? detail : el('details', '', el('summary', 'mono', 'Details'), detail));
  const stack = el('ul', 'project-stack');
  stack.setAttribute('aria-label', 'Technology stack');
  for (const tech of project.stack) stack.append(el('li', '', tech));
  article.append(stack);
  return article;
}

export function init() {
  const root = document.getElementById('projects');
  const cards = site.projects.map(renderProject);
  const deck = el('div', 'project-deck', ...cards);
  deck.tabIndex = 0;
  deck.setAttribute('role', 'region');
  deck.setAttribute('aria-label', 'Projects. Scroll or use Up and Down to browse.');
  const previous = el('button', '', '↑');
  const next = el('button', '', '↓');
  previous.setAttribute('aria-label', 'Previous project');
  next.setAttribute('aria-label', 'Next project');
  const position = el('span', 'mono');
  position.setAttribute('aria-live', 'polite');
  const title = el('h2', 'h2', 'Things I’ve built');
  title.id = 'projects-title';
  root.setAttribute('aria-labelledby', title.id);
  root.replaceChildren(el('div', 'wrap selected-projects',
    el('p', 'kicker', `${root.dataset.index} — Selected work`),
    el('div', 'project-heading', title, el('div', 'deck-controls', position, previous, next)),
    deck,
    el('p', 'deck-hint mono', 'Scroll or swipe to browse · ↑ ↓'),
  ));

  let active = -1;
  function sync() {
    const middle = deck.scrollTop + deck.clientHeight / 2;
    const index = cards.findLastIndex(card => card.offsetTop <= middle);
    if (index === active) return;
    active = index;
    position.textContent = `${number(active + 1)} / ${number(cards.length)}`;
    previous.disabled = active === 0;
    next.disabled = active === cards.length - 1;
  }
  function move(step) {
    const target = cards[active + step];
    if (target) deck.scrollTo({ top: target.offsetTop });
  }
  previous.addEventListener('click', () => move(-1));
  next.addEventListener('click', () => move(1));
  function canAdvance(step) {
    const card = cards[active];
    if (!cards[active + step]) return false;
    return step > 0
      ? deck.scrollTop + deck.clientHeight >= card.offsetTop + card.offsetHeight - 1
      : deck.scrollTop <= card.offsetTop + 1;
  }

  // A wheel notch can be too short for native snap to select the next card.
  // Leave tall content, zoom gestures and the ends of the deck to the browser.
  let distance = 0;
  let lastWheel = 0;
  let lockedUntil = 0;
  deck.addEventListener('wheel', event => {
    if (event.ctrlKey || !event.cancelable || Math.abs(event.deltaX) >= Math.abs(event.deltaY)) return;
    const step = Math.sign(event.deltaY);
    const now = performance.now();
    if (now < lockedUntil) {
      event.preventDefault();
      return;
    }
    if (!canAdvance(step)) return;
    event.preventDefault();
    if (now - lastWheel > 160 || Math.sign(distance) !== step) distance = 0;
    lastWheel = now;
    distance += event.deltaY;
    if (event.deltaMode === 0 && Math.abs(distance) < 32) return;
    distance = 0;
    lockedUntil = now + 420;
    move(step);
  }, { passive: false });
  deck.addEventListener('keydown', event => {
    if (event.target !== deck || event.altKey || event.ctrlKey || event.metaKey) return;
    const step = event.key === 'ArrowDown' ? 1 : event.key === 'ArrowUp' ? -1 : 0;
    if (!step || !canAdvance(step)) return;
    event.preventDefault();
    move(step);
  });
  deck.addEventListener('scroll', sync, { passive: true });
  window.addEventListener('resize', sync);
  sync();
}
