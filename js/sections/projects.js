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
  deck.setAttribute('aria-label', 'Project carousel. Scroll, swipe or use arrow keys to browse.');
  const previous = el('button', '', '←');
  const next = el('button', '', '→');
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
    el('p', 'deck-hint mono', 'Scroll or swipe to rotate · ← →'),
  ));

  let active = 0;
  function show(index) {
    if (!cards[index]) return;
    if (cards[active].contains(document.activeElement)) deck.focus({ preventScroll: true });
    active = index;
    cards.forEach((card, i) => {
      const offset = i - active;
      card.inert = offset !== 0;
      card.style.setProperty('--angle', `${offset * 360 / cards.length}deg`);
      card.style.opacity = Math.abs(offset) > 2 ? '0' : offset ? '.52' : '1';
      card.style.zIndex = cards.length - Math.abs(offset);
    });
    position.textContent = `${number(active + 1)} / ${number(cards.length)}`;
    previous.disabled = active === 0;
    next.disabled = active === cards.length - 1;
  }
  function move(step) { show(active + step); }
  previous.addEventListener('click', () => move(-1));
  next.addEventListener('click', () => move(1));
  function canAdvance(step) {
    const card = cards[active];
    return cards[active + step] && (step > 0
      ? card.scrollTop + card.clientHeight >= card.scrollHeight - 1
      : card.scrollTop <= 1);
  }

  // Accumulate trackpad deltas while letting long cards and page edges scroll normally.
  let distance = 0;
  let lastWheel = 0;
  let lockedUntil = 0;
  deck.addEventListener('wheel', event => {
    if (event.ctrlKey || !event.cancelable) return;
    const horizontal = Math.abs(event.deltaX) > Math.abs(event.deltaY);
    const delta = horizontal ? event.deltaX : event.deltaY;
    if (!delta) return;
    const step = Math.sign(delta);
    const now = performance.now();
    if (now < lockedUntil) {
      event.preventDefault();
      return;
    }
    if (horizontal ? !cards[active + step] : !canAdvance(step)) return;
    event.preventDefault();
    if (now - lastWheel > 160 || Math.sign(distance) !== step) distance = 0;
    lastWheel = now;
    distance += delta;
    if (event.deltaMode === 0 && Math.abs(distance) < 32) return;
    distance = 0;
    lockedUntil = now + 620;
    move(step);
  }, { passive: false });
  deck.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const step = { ArrowDown: 1, ArrowUp: -1, ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!step || !cards[active + step]) return;
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      if (!canAdvance(step)) {
        if (event.target === deck) {
          event.preventDefault();
          cards[active].scrollBy({ top: step * 80 });
        }
        return;
      }
    }
    event.preventDefault();
    move(step);
  });
  let startX;
  let startY;
  deck.addEventListener('touchstart', event => {
    startX = event.touches.length === 1 ? event.touches[0].clientX : null;
    startY = event.touches[0].clientY;
  }, { passive: true });
  deck.addEventListener('touchend', event => {
    if (startX === null) return;
    const dx = startX - event.changedTouches[0].clientX;
    const dy = startY - event.changedTouches[0].clientY;
    if (Math.abs(dx) > Math.max(40, Math.abs(dy))) move(Math.sign(dx));
  });
  show(0);
}
