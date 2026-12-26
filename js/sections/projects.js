function el(tag, className, ...children) {
  const node = document.createElement(tag);
  node.className = className;
  node.append(...children);
  return node;
}

const number = n => String(n).padStart(2, '0');

export function init() {
  const root = document.getElementById('projects');
  const deck = root.querySelector('.project-deck');
  const cards = [...deck.children];
  deck.tabIndex = 0;
  deck.setAttribute('role', 'region');
  deck.setAttribute('aria-label', 'Project carousel. Swipe sideways or use left and right arrows.');
  const previous = el('button', 'previous');
  const next = el('button', 'next');
  for (const button of [previous, next]) {
    button.innerHTML = '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 10h14m-6-6 6 6-6 6"/></svg>';
  }
  previous.setAttribute('aria-label', 'Previous project');
  next.setAttribute('aria-label', 'Next project');
  const position = el('span', 'mono');
  position.setAttribute('aria-live', 'polite');
  root.querySelector('.project-heading').append(el('div', 'deck-controls', position, previous, next));
  deck.after(el('p', 'deck-hint mono', 'Swipe sideways or use the arrows'));
  deck.classList.add('carousel');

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
  let distance = 0;
  let lastWheel = 0;
  let lockedUntil = 0;
  deck.addEventListener('wheel', event => {
    if (event.ctrlKey || !event.cancelable) return;
    if (Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
    const delta = event.deltaX;
    if (!delta) return;
    const step = Math.sign(delta);
    const now = performance.now();
    if (now < lockedUntil) {
      event.preventDefault();
      return;
    }
    if (!cards[active + step]) return;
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
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!step || !cards[active + step]) return;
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
