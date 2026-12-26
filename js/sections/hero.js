export function init() {
  const overview = document.getElementById('overview');
  const spotlight = window.matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)');
  let activeTile;
  let pointerX, pointerY;

  function positionGlow() {
    if (!activeTile || !spotlight.matches) return;
    const rect = activeTile.getBoundingClientRect();
    activeTile.style.setProperty('--spot-x', `${pointerX - rect.left - activeTile.clientLeft}px`);
    activeTile.style.setProperty('--spot-y', `${pointerY - rect.top - activeTile.clientTop}px`);
  }

  function trackPointer(event) {
    if (!spotlight.matches || event.pointerType === 'touch') return;
    activeTile = event.target.closest('.tile');
    pointerX = event.clientX;
    pointerY = event.clientY;
    positionGlow();
  }

  overview.addEventListener('pointerover', trackPointer);
  overview.addEventListener('pointermove', trackPointer);
  overview.addEventListener('pointerleave', () => { activeTile = null; });
  window.addEventListener('scroll', positionGlow, { passive: true });
  window.addEventListener('resize', positionGlow);
  const clock = overview.querySelector('time');
  const format = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Hong_Kong', hour: '2-digit', minute: '2-digit' });
  function showTime() {
    clock.textContent = format.format(new Date());
    setTimeout(showTime, 60000 - Date.now() % 60000);
  }
  showTime();
}
