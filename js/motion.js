import { enterArchive } from './archive-transition.js';

/**
 * Motion primitives for "Who is Ec".
 *
 * initMotion() is called once by js/main.js after the sections have rendered.
 * It is idempotent and no-op-safe when called twice or when the DOM is missing.
 *
 * Responsibilities:
 *   - Navigation: freeze the scene until the expanding barrier covers it.
 *   - Reveal: IntersectionObserver adds .is-inview to [data-reveal] containers.
 *   - Magnetic: [data-magnetic] elements follow the pointer (max 6px, lerped).
 *   - Parallax: [data-parallax="strength"] elements translate on scroll.
 *   - Mouse clicks emit temporary sparks without replacing the system cursor.
 *
 * All visual states live in css/motion.css and are gated on `html.js-motion`,
 * so nothing is hidden when this module never runs.
 * Reduced motion is honoured at load and when the preference changes at runtime.
 */

const REDUCE_QUERY = '(prefers-reduced-motion: reduce)';
const FINE_QUERY = '(pointer: fine)';

const REVEAL_SELECTOR = '[data-reveal]';
const MAGNET_SELECTOR = '[data-magnetic]';
const PARALLAX_SELECTOR = '[data-parallax]';

const REVEAL_THRESHOLD = 0.12;
const REVEAL_MARGIN = '0px 0px -8% 0px';
// A container taller than this share of the viewport can never show
// REVEAL_THRESHOLD of itself at once (e.g. the mobile project ledger), so tall
// containers reveal as soon as they intersect at all.
const REVEAL_TALL_FRACTION = 0.6;

const MAGNET_MAX = 6;
const MAGNET_STRENGTH = 0.25;
const MAGNET_EASE = 0.16;

const PARALLAX_DEFAULT = 0.15;

const HAS_IO = typeof window !== 'undefined' && typeof window.IntersectionObserver === 'function';

let started = false;

function clamp(value, min, max) {
  return value < min ? min : value > max ? max : value;
}

const CODE = '01アイウエオカキクケコサシスセソタチツテトナニヌネノ<>/{}#';
const EXPAND_MS = 1150;
const RELEASE_MS = 700;
const ERRORS = [
  'read: EIO', 'open: ENOENT', 'mmap: ENOMEM', 'write: ENOSPC',
  'execve: EACCES', 'recv: ECONNRESET', 'fork: EAGAIN', 'close: EBADF',
  'stat: ELOOP', 'send: EPIPE', 'ioctl: ENOTTY', 'rename: EXDEV',
  'mount: EPERM', 'mkdir: EROFS', 'poll: EINTR', 'lseek: ESPIPE',
  'unlink: EBUSY', 'socket: EMFILE', 'bind: EINVAL',
];
const STEPS = [0, -12, 5, -5, 14, 2, 10];

// Cache the settled glyphs once. The growing clip reveals them without
// repainting thousands of individual characters every frame.
function makeCodeField(width, height, font, ink) {
  const field = document.createElement('canvas');
  field.width = width;
  field.height = height;
  const ctx = field.getContext('2d');
  ctx.fillStyle = ink;
  ctx.font = font;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  for (let x = 0; x < width; x += 14) {
    const offset = Math.random() * 12;
    for (let y = 8; y < height; y += 16) {
      const trail = (y / 16 + offset) % 12;
      ctx.globalAlpha = .32 + .62 * (1 - trail / 12) ** 2;
      ctx.fillText(CODE[Math.floor(Math.random() * CODE.length)], x, y);
    }
  }
  return field;
}

// Only visit the two spans where each text row intersects the moving shell.
function drawCode(ctx, x, y, radius, tick, width, height) {
  const band = Math.min(radius * .62, 112);
  if (band < 12) return;
  const inner = radius - band;
  for (let row = 8; row < height; row += 16) {
    const dy = row - y;
    if (Math.abs(dy) >= radius) continue;
    const outerX = Math.sqrt(radius * radius - dy * dy);
    const innerX = Math.sqrt(Math.max(0, inner * inner - dy * dy));
    for (let side = -1; side <= 1; side += 2) {
      const left = Math.max(0, x + (side < 0 ? -outerX : innerX));
      const right = Math.min(width, x + (side < 0 ? -innerX : outerX));
      for (let col = Math.ceil(left / 14); col * 14 < right; col++) {
        const px = col * 14;
        const age = (radius - Math.hypot(px - x, dy)) / band;
        const seed = (col * 71 + row * 13 + col * row) >>> 0;
        if (seed % 11 < age * 9) continue;
        ctx.globalAlpha = (1 - age) * .95;
        ctx.fillText(CODE[(seed + tick * 7) % CODE.length], px, row);
      }
    }
  }
  ctx.globalAlpha = 1;
}

function smoothStep(value) {
  const t = clamp(value, 0, 1);
  return t * t * (3 - 2 * t);
}

function drawGlitch(ctx, width, height, elapsed, errorFont) {
  const tick = Math.floor(elapsed / 180);
  const columns = Math.max(1, Math.floor(width / 160));
  const rows = Math.max(1, Math.round(height / 104));
  const cellWidth = width / columns;
  const cellHeight = height / rows;
  ctx.font = errorFont;
  ctx.globalAlpha = smoothStep(elapsed / 120) * smoothStep((EXPAND_MS * .75 - elapsed) / 300);
  for (let row = 0; row < rows; row++) {
    const y = (row + .5) * cellHeight;
    for (let col = 0; col < columns; col++) {
      const index = row * columns + col;
      const jitter = (tick + col * 3 + row) % 5 - 2;
      const px = (col + .5) * cellWidth + jitter * 2;
      const py = y + STEPS[(row * 3 + col) % STEPS.length] + jitter;
      const code = ERRORS[(index * 7) % ERRORS.length];
      ctx.fillStyle = '#39000b';
      ctx.fillText(code, px + 1, py + 2, cellWidth - 16);
      ctx.fillStyle = '#ff4056';
      ctx.fillText(code, px, py, cellWidth - 16);
    }
  }
}

function drawWave(ctx, x, y, radius, ink) {
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.strokeStyle = ink;
  ctx.lineWidth = 7;
  ctx.shadowColor = ink;
  ctx.shadowBlur = 14;
  ctx.stroke();
  ctx.shadowBlur = 0;
  ctx.strokeStyle = 'white';
  ctx.lineWidth = 3;
  ctx.stroke();
}

function initSectionNavigation(reduceQuery) {
  let pending = null;

  function cancel() {
    if (!pending) return;
    cancelAnimationFrame(pending.frame);
    pending.overlay.remove();
    document.body.style.removeProperty('clip-path');
    document.body.classList.remove('time-stopped');
    pending = null;
  }

  function jump(target) {
    const hash = `#${target.id}`;
    if (location.hash !== hash) history.pushState(null, '', hash);
    target.scrollIntoView({ block: 'start', behavior: 'instant' });
    target.tabIndex = -1;
    target.focus({ preventScroll: true });
  }

  const dialog = document.getElementById('note-reader');
  function openNote(note, animate) {
    const frame = document.createElement('iframe');
    frame.title = 'Notebook PDF reader';
    frame.src = note.href;
    dialog.replaceChildren(frame);
    dialog.oncancel = event => {
      event.preventDefault();
      if (dialog.querySelector('.returning')) return;
      const title = frame.contentDocument?.querySelector('h1')?.textContent || note.textContent;
      const flight = enterArchive(() => dialog.close(), title, true);
      if (flight) {
        dialog.append(flight);
        flight.querySelector('button').focus({ preventScroll: true });
      }
    };
    dialog.onclose = () => {
      dialog.querySelector('.returning')?.remove();
      frame.remove();
      const focusNote = () => note.focus({ preventScroll: true });
      if (history.state?.reader) {
        window.addEventListener('popstate', () => requestAnimationFrame(focusNote), { once: true });
        history.back();
      } else focusNote();
    };
    function reveal() {
      pending = null;
      if (animate) history.pushState({ reader: note.search }, '');
      dialog.showModal();
      frame.focus();
    }
    if (!animate) return reveal();
    const overlay = enterArchive(reveal, note.textContent);
    if (overlay) pending = { overlay, frame: 0 };
  }

  function restoreReader() {
    cancel();
    const note = [...document.querySelectorAll('.ctf-index a')].find(a => a.search === history.state?.reader);
    if (note && dialog.open) dialog.querySelector('.returning')?.remove();
    else if (note) openNote(note, false);
    else if (!note && dialog.open) dialog.dispatchEvent(new Event('cancel', { cancelable: true }));
  }
  if (history.state?.reader) restoreReader();
  window.addEventListener('popstate', restoreReader);
  window.addEventListener('pagehide', cancel);
  document.addEventListener('click', (event) => {
    if (event.defaultPrevented || event.button !== 0 || event.altKey || event.ctrlKey ||
        event.metaKey || event.shiftKey) return;
    const note = event.target.closest('.ctf-index a');
    if (note) {
      event.preventDefault();
      cancel();
      openNote(note, true);
      return;
    }
    const link = event.target.closest('a[href^="#"]:not([download]):not([target])');
    if (!link) return;
    cancel();
    const target = document.getElementById(link.hash.slice(1));
    if (!target?.matches('main [data-section]') || reduceQuery.matches) return;
    if (target.id === 'ctf') {
      event.preventDefault();
      const overlay = enterArchive(() => {
        pending = null;
        jump(target);
      });
      if (overlay) pending = { overlay, frame: 0 };
      return;
    }

    const overlay = document.createElement('canvas');
    const ctx = overlay.getContext('2d');
    if (!ctx) return;
    overlay.className = 'time-barrier';
    const x = event.detail ? event.clientX : innerWidth / 2;
    const y = event.detail ? event.clientY : innerHeight / 2;
    const scale = Math.min(devicePixelRatio, 2);
    overlay.width = Math.ceil(innerWidth * scale);
    overlay.height = Math.ceil(innerHeight * scale);
    ctx.scale(scale, scale);
    const reach = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)) + 6;
    overlay.setAttribute('aria-hidden', 'true');
    // Keep the glyphs outside the hole cut in the outgoing page.
    document.documentElement.append(overlay);
    const style = getComputedStyle(overlay);
    const ink = style.color;
    ctx.font = `500 13px ${style.fontFamily}`;
    const errorFont = `700 15px ${style.fontFamily}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = ink;
    const field = makeCodeField(innerWidth, innerHeight, ctx.font, ink);
    const start = performance.now();
    event.preventDefault();
    document.body.classList.add('time-stopped');
    pending = { overlay, frame: 0 };
    const background = getComputedStyle(document.documentElement).backgroundColor;
    function sync(now) {
      const elapsed = Math.max(0, now - start);
      if (elapsed >= EXPAND_MS || reduceQuery.matches) {
        // Hold the last code field still and reveal the new section underneath.
        // Matching the empty page background prevents a flash at the jump.
        ctx.clearRect(0, 0, field.width, field.height);
        ctx.drawImage(field, 0, 0);
        overlay.style.backgroundColor = background;
        document.body.style.removeProperty('clip-path');
        jump(target);
        if (reduceQuery.matches) return cancel();
        pending.frame = requestAnimationFrame(release);
        return;
      }
      const progress = elapsed / EXPAND_MS;
      const radius = reach * (progress * .65 + smoothStep(progress) * .35);
      if (radius > 0) {
        const cy = y + scrollY;
        const diameter = radius * 2;
        const arc = `a${radius} ${radius} 0 1 0`;
        const hole = `M${x - radius} ${cy} ${arc} ${diameter} 0 ${arc} ${-diameter} 0Z`;
        const viewport = `M0 ${scrollY}h${innerWidth}v${innerHeight}H0Z`;
        document.body.style.clipPath = `path(evenodd, '${viewport} ${hole}')`;
      }
      ctx.clearRect(0, 0, overlay.width / scale, overlay.height / scale);
      ctx.save();
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.clip();
      ctx.drawImage(field, 0, 0);
      const tearTime = elapsed - EXPAND_MS * .25;
      if (tearTime > 0) drawGlitch(ctx, field.width, field.height, tearTime, errorFont);
      ctx.restore();
      drawCode(ctx, x, y, radius, Math.floor(elapsed / 55), field.width, field.height);
      drawWave(ctx, x, y, radius, ink);
      pending.frame = requestAnimationFrame(sync);
    }

    function release(now) {
      const progress = (now - start - EXPAND_MS) / RELEASE_MS;
      if (progress >= 1 || reduceQuery.matches) return cancel();
      overlay.style.opacity = 1 - smoothStep(progress);
      pending.frame = requestAnimationFrame(release);
    }
    pending.frame = requestAnimationFrame(sync);
  });
}

export function initMotion() {
  if (started) return;
  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  if (typeof window.matchMedia !== 'function') return;
  started = true;

  const root = document.documentElement;
  const reduceQuery = window.matchMedia(REDUCE_QUERY);
  const fineQuery = window.matchMedia(FINE_QUERY);
  initSectionNavigation(reduceQuery);

  let reduced = reduceQuery.matches;
  let installed = false;
  let rafId = 0;

  /* ------------------------------------------------------------------ *
   * Reveal
   * ------------------------------------------------------------------ */

  const revealHandlers = (entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('is-inview');
      unobserveReveal(entry.target);
    }
  };
  const revealOptions = (threshold) => ({ threshold, rootMargin: REVEAL_MARGIN });
  const revealShortObserver = HAS_IO
    ? new window.IntersectionObserver(revealHandlers, revealOptions(REVEAL_THRESHOLD))
    : null;
  const revealTallObserver = HAS_IO
    ? new window.IntersectionObserver(revealHandlers, revealOptions(0))
    : null;

  function revealObserverFor(el) {
    const vh = window.innerHeight || root.clientHeight || 0;
    const tall = vh > 0 && el.getBoundingClientRect().height > vh * REVEAL_TALL_FRACTION;
    return tall ? revealTallObserver : revealShortObserver;
  }

  function unobserveReveal(el) {
    if (revealShortObserver) revealShortObserver.unobserve(el);
    if (revealTallObserver) revealTallObserver.unobserve(el);
  }

  function revealInViewport() {
    const vh = window.innerHeight || root.clientHeight || 0;
    const limit = vh * 0.92;
    document.querySelectorAll(REVEAL_SELECTOR).forEach((el) => {
      if (el.classList.contains('is-inview')) return;
      const observer = revealObserverFor(el);
      if (!observer) {
        el.classList.add('is-inview');
        return;
      }
      const rect = el.getBoundingClientRect();
      const alreadyInView = rect.bottom > 0 && rect.top < limit;
      if (alreadyInView) {
        el.classList.add('is-inview');
        unobserveReveal(el);
      } else {
        observer.observe(el);
      }
    });
  }

  function revealAll() {
    document.querySelectorAll(REVEAL_SELECTOR).forEach((el) => {
      el.classList.add('is-inview');
      unobserveReveal(el);
    });
  }

  /* ------------------------------------------------------------------ *
   * Magnetic
   * ------------------------------------------------------------------ */

  /** @type {{ el: Element, tx: number, ty: number, x: number, y: number, active: boolean }[]} */
  const magnets = [];
  const magnetBound = new WeakSet();

  function setupMagnets() {
    if (!fineQuery.matches) return;
    document.querySelectorAll(MAGNET_SELECTOR).forEach((el) => {
      if (magnetBound.has(el)) return;
      magnetBound.add(el);

      const state = { el, tx: 0, ty: 0, x: 0, y: 0, active: false };
      magnets.push(state);

      el.addEventListener(
        'pointermove',
        (event) => {
          if (reduced || event.pointerType === 'touch') return;
          const rect = el.getBoundingClientRect();
          if (!rect.width || !rect.height) return;
          const dx = event.clientX - (rect.left + rect.width / 2);
          const dy = event.clientY - (rect.top + rect.height / 2);
          state.tx = clamp(dx * MAGNET_STRENGTH, -MAGNET_MAX, MAGNET_MAX);
          state.ty = clamp(dy * MAGNET_STRENGTH, -MAGNET_MAX, MAGNET_MAX);
          state.active = true;
          schedule();
        },
        { passive: true }
      );

      const release = () => {
        if (state.tx === 0 && state.ty === 0 && !state.active) return;
        state.tx = 0;
        state.ty = 0;
        state.active = true;
        schedule();
      };

      el.addEventListener('pointerleave', release, { passive: true });
      el.addEventListener('pointercancel', release, { passive: true });
      el.addEventListener('blur', release);
    });
  }

  function updateMagnets() {
    let moving = false;
    for (const m of magnets) {
      if (!m.active) continue;
      m.x += (m.tx - m.x) * MAGNET_EASE;
      m.y += (m.ty - m.y) * MAGNET_EASE;

      const settled = Math.abs(m.tx - m.x) < 0.05 && Math.abs(m.ty - m.y) < 0.05;
      if (settled) {
        m.x = m.tx;
        m.y = m.ty;
        m.active = false;
        if (m.x === 0 && m.y === 0) {
          m.el.style.removeProperty('--mx');
          m.el.style.removeProperty('--my');
          continue;
        }
      } else {
        moving = true;
      }

      m.el.style.setProperty('--mx', `${m.x.toFixed(2)}px`);
      m.el.style.setProperty('--my', `${m.y.toFixed(2)}px`);
    }
    return moving;
  }

  function resetMagnets() {
    for (const m of magnets) {
      m.tx = 0;
      m.ty = 0;
      m.x = 0;
      m.y = 0;
      m.active = false;
      m.el.style.removeProperty('--mx');
      m.el.style.removeProperty('--my');
    }
  }

  /* ------------------------------------------------------------------ *
   * Parallax
   * ------------------------------------------------------------------ */

  const parallaxActive = new Set();
  const parallaxStrength = new WeakMap();
  const parallaxCurrent = new WeakMap();
  let parallaxObserver = null;
  let parallaxDirty = true;

  function parallaxValue(el) {
    let value = parallaxStrength.get(el);
    if (value === undefined) {
      const raw = parseFloat(el.getAttribute('data-parallax') || '');
      value = Number.isFinite(raw) ? raw : PARALLAX_DEFAULT;
      parallaxStrength.set(el, value);
    }
    return value;
  }

  function setupParallax() {
    const els = document.querySelectorAll(PARALLAX_SELECTOR);
    if (!els.length) return;

    if (HAS_IO) {
      parallaxObserver = new window.IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              parallaxActive.add(entry.target);
            } else {
              parallaxActive.delete(entry.target);
              parallaxCurrent.delete(entry.target);
              entry.target.style.removeProperty('--py');
            }
          }
          parallaxDirty = true;
          schedule();
        },
        { rootMargin: '10% 0px' }
      );
      els.forEach((el) => parallaxObserver.observe(el));
    } else {
      els.forEach((el) => parallaxActive.add(el));
    }

    parallaxDirty = true;
    schedule();
  }

  function updateParallax() {
    parallaxDirty = false;
    if (!parallaxActive.size) return;

    const vh = window.innerHeight || root.clientHeight || 0;
    const pending = [];

    for (const el of parallaxActive) {
      const rect = el.getBoundingClientRect();
      const current = parallaxCurrent.get(el) || 0;
      // getBoundingClientRect includes the translate we applied, so subtract it
      // to recover the element's untransformed centre.
      const center = rect.top + rect.height / 2 - current;
      const offset = (center - vh / 2) * parallaxValue(el);
      pending.push([el, offset]);
    }

    for (const [el, offset] of pending) {
      parallaxCurrent.set(el, offset);
      el.style.setProperty('--py', `${offset.toFixed(2)}px`);
    }
  }

  function resetParallax() {
    for (const el of parallaxActive) {
      parallaxCurrent.delete(el);
      el.style.removeProperty('--py');
    }
    parallaxDirty = true;
  }

  function setupBursts() {
    const burst = (event) => {
      if (reduced || event.detail === 0 || event.pointerType === 'touch') return;
      const sparks = document.createElement('div');
      sparks.className = 'click-burst';
      sparks.setAttribute('aria-hidden', 'true');
      sparks.style.left = `${event.clientX}px`;
      sparks.style.top = `${event.clientY}px`;
      for (let i = 0; i < 16; i++) {
        const spark = document.createElement('i');
        spark.style.setProperty('--angle', `${(i + Math.random() * .7) / 16}turn`);
        spark.style.setProperty('--distance', `${32 + Math.random() * 52}px`);
        sparks.append(spark);
      }
      document.body.append(sparks);
      const fade = sparks.getAnimations?.().find(a => a.animationName === 'spark-fade');
      if (fade) fade.finished.then(() => sparks.remove(), () => sparks.remove());
      else sparks.remove();
    };

    document.addEventListener('click', burst, { passive: true });
  }


  /* ------------------------------------------------------------------ *
   * Shared animation loop
   * ------------------------------------------------------------------ */

  function frame() {
    rafId = 0;
    if (reduced) return;

    const magnetsMoving = updateMagnets();
    if (parallaxDirty) updateParallax();

    if (magnetsMoving) schedule();
  }

  function schedule() {
    if (rafId || reduced) return;
    rafId = window.requestAnimationFrame(frame);
  }

  /* ------------------------------------------------------------------ *
   * Wiring
   * ------------------------------------------------------------------ */

  const onScroll = () => {
    if (reduced || !parallaxActive.size) return;
    parallaxDirty = true;
    schedule();
  };

  const onResize = () => {
    if (reduced) return;
    parallaxDirty = true;
    schedule();
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onResize, { passive: true });

  function install() {
    root.classList.add('js-motion');
    if (installed) return;
    installed = true;
    setupMagnets();
    setupParallax();
    setupBursts();
  }

  function applyReduced() {
    root.classList.add('has-reduced-motion');
    root.classList.remove('js-motion');
    revealAll();
    resetMagnets();
    resetParallax();
  }

  function onReduceChange() {
    reduced = reduceQuery.matches;
    if (reduced) {
      applyReduced();
      return;
    }
    root.classList.remove('has-reduced-motion');
    install();
    revealInViewport();
    parallaxDirty = true;
    schedule();
  }

  if (typeof reduceQuery.addEventListener === 'function') {
    reduceQuery.addEventListener('change', onReduceChange);
  } else if (typeof reduceQuery.addListener === 'function') {
    reduceQuery.addListener(onReduceChange);
  }

  if (reduced) {
    applyReduced();
  } else {
    install();
    revealInViewport();
  }
}
