/**
 * Motion primitives for "Who is Ec".
 *
 * initMotion() is called once by js/main.js after the sections have rendered.
 * It is idempotent and no-op-safe when called twice or when the DOM is missing.
 *
 * Responsibilities:
 *   - Reveal: IntersectionObserver adds .is-inview to [data-reveal] containers.
 *   - Magnetic: [data-magnetic] elements follow the pointer (max 6px, lerped).
 *   - Parallax: [data-parallax="strength"] elements translate on scroll.
 *   - Cursor: trailing dot + ring (fine pointers only, native cursor stays visible).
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
const HOVER_SELECTOR = '[data-cursor="grow"], a, button, [role="button"], input, select, textarea';

const REVEAL_THRESHOLD = 0.12;
const REVEAL_MARGIN = '0px 0px -8% 0px';
// A container taller than this share of the viewport can never show
// REVEAL_THRESHOLD of itself at once (e.g. the mobile project ledger), so tall
// containers reveal as soon as they intersect at all.
const REVEAL_TALL_FRACTION = 0.6;

const MAGNET_MAX = 6;
const MAGNET_STRENGTH = 0.25;
const MAGNET_EASE = 0.16;

const RING_EASE = 0.18;
const DOT_EASE = 0.5;

const PARALLAX_DEFAULT = 0.15;

const HAS_IO = typeof window !== 'undefined' && typeof window.IntersectionObserver === 'function';

let started = false;

function clamp(value, min, max) {
  return value < min ? min : value > max ? max : value;
}

export function initMotion() {
  if (started) return;
  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  if (typeof window.matchMedia !== 'function') return;
  started = true;

  const root = document.documentElement;
  const reduceQuery = window.matchMedia(REDUCE_QUERY);
  const fineQuery = window.matchMedia(FINE_QUERY);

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

  /* ------------------------------------------------------------------ *
   * Cursor
   * ------------------------------------------------------------------ */

  let cursor = null;

  function setupCursor() {
    if (!fineQuery.matches || cursor) return;

    const dot = document.createElement('div');
    dot.className = 'cursor-dot';
    dot.setAttribute('aria-hidden', 'true');

    const ring = document.createElement('div');
    ring.className = 'cursor-ring';
    ring.setAttribute('aria-hidden', 'true');

    document.body.append(ring, dot);

    const state = {
      dot,
      ring,
      tx: 0,
      ty: 0,
      dx: 0,
      dy: 0,
      rx: 0,
      ry: 0,
      visible: false,
    };
    cursor = state;

    const show = () => {
      if (state.visible) return;
      state.visible = true;
      dot.classList.add('is-visible');
      ring.classList.add('is-visible');
    };

    const hide = () => {
      if (!state.visible) return;
      state.visible = false;
      dot.classList.remove('is-visible');
      ring.classList.remove('is-visible');
      ring.classList.remove('is-hover', 'is-down');
    };

    const onMove = (event) => {
      if (reduced || event.pointerType === 'touch') return;
      state.tx = event.clientX;
      state.ty = event.clientY;
      if (!state.visible) {
        state.dx = state.rx = state.tx;
        state.dy = state.ry = state.ty;
        dot.style.setProperty('--cx', `${state.tx}px`);
        dot.style.setProperty('--cy', `${state.ty}px`);
        ring.style.setProperty('--cx', `${state.tx}px`);
        ring.style.setProperty('--cy', `${state.ty}px`);
        show();
      }
      schedule();
    };

    const onOver = (event) => {
      if (reduced) return;
      const target = event.target;
      const match = target instanceof Element ? target.closest(HOVER_SELECTOR) : null;
      ring.classList.toggle('is-hover', Boolean(match));
    };

    const onDown = () => {
      if (!reduced) ring.classList.add('is-down');
    };

    const onUp = () => ring.classList.remove('is-down');

    document.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerover', onOver, { passive: true });
    document.addEventListener('pointerdown', onDown, { passive: true });
    document.addEventListener('pointerup', onUp, { passive: true });
    document.addEventListener('pointercancel', onUp, { passive: true });
    root.addEventListener('pointerleave', hide, { passive: true });
    window.addEventListener('blur', hide);
  }

  function updateCursor() {
    if (!cursor || !cursor.visible) return false;
    const c = cursor;

    c.dx += (c.tx - c.dx) * DOT_EASE;
    c.dy += (c.ty - c.dy) * DOT_EASE;
    c.rx += (c.tx - c.rx) * RING_EASE;
    c.ry += (c.ty - c.ry) * RING_EASE;

    const dotSettled = Math.abs(c.tx - c.dx) < 0.1 && Math.abs(c.ty - c.dy) < 0.1;
    const ringSettled = Math.abs(c.tx - c.rx) < 0.1 && Math.abs(c.ty - c.ry) < 0.1;
    if (dotSettled) {
      c.dx = c.tx;
      c.dy = c.ty;
    }
    if (ringSettled) {
      c.rx = c.tx;
      c.ry = c.ty;
    }

    c.dot.style.setProperty('--cx', `${c.dx.toFixed(2)}px`);
    c.dot.style.setProperty('--cy', `${c.dy.toFixed(2)}px`);
    c.ring.style.setProperty('--cx', `${c.rx.toFixed(2)}px`);
    c.ring.style.setProperty('--cy', `${c.ry.toFixed(2)}px`);

    return !(dotSettled && ringSettled);
  }

  function resetCursor() {
    if (!cursor) return;
    cursor.visible = false;
    cursor.dot.classList.remove('is-visible');
    cursor.ring.classList.remove('is-visible', 'is-hover', 'is-down');
  }

  /* ------------------------------------------------------------------ *
   * Shared animation loop
   * ------------------------------------------------------------------ */

  function frame() {
    rafId = 0;
    if (reduced) return;

    const cursorMoving = updateCursor();
    const magnetsMoving = updateMagnets();
    if (parallaxDirty) updateParallax();

    if (cursorMoving || magnetsMoving) schedule();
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
    if (installed) return;
    installed = true;
    root.classList.add('js-motion');
    setupMagnets();
    setupParallax();
    setupCursor();
  }

  function applyReduced() {
    root.classList.add('has-reduced-motion');
    root.classList.remove('js-motion');
    revealAll();
    resetMagnets();
    resetParallax();
    resetCursor();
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
