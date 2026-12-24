/* Who is Ec — global Matrix digital rain.
   Renders onto the fixed #matrix-rain canvas behind all page content.
   Moderate density: ~28–40px column pitch, dim trails under a bright leading
   glyph, ~30 fps, pauses when hidden, renders a single static frame under
   prefers-reduced-motion / html.has-reduced-motion. */

const KATAKANA = 'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン';
const LATIN = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const DIGITS = '0123456789';
const GLYPHS = KATAKANA + KATAKANA + DIGITS + LATIN;

const FALLBACK = {
  accent: [57, 255, 20],
  fg: [0, 255, 0],
  bg: [0, 0, 0],
};

const FRAME_MS = 1000 / 30; // ~30 fps throttle
const INIT_FLAG = '__ecRain';

/* Column pitch: ~28px at 1440, clamped to 28–40px at every width. */
const TARGET_COLUMNS = 52;
const SPACING_MIN = 28;
const SPACING_MAX = 40;
const FONT_RATIO = 0.54;
const FONT_MIN = 13;
const FONT_MAX = 18;
const LINE_RATIO = 1.16;

const TRAIL_MIN = 3;
const TRAIL_MAX = 24;
const SPARSE_CHANCE = 0.3;
const SPARSE_TRAIL_MAX = 8;
const SPEED_SPARSE_MIN = 4;
const SPEED_SPARSE_MAX = 8;
const SPEED_MIN = 8;
const SPEED_MAX = 20;

function metrics(width, height) {
  const w = Math.max(1, width);
  const h = Math.max(1, height);
  const spacing = clamp(w / TARGET_COLUMNS, SPACING_MIN, SPACING_MAX);
  const fontSize = Math.round(clamp(spacing * FONT_RATIO, FONT_MIN, FONT_MAX));
  const lineH = Math.max(1, Math.round(fontSize * LINE_RATIO));
  return { spacing, fontSize, lineH, rows: Math.max(1, Math.floor(h / lineH)) };
}

/* Visible row count for a viewport — shared with the hero's RAIN annotation so
   the readout matches what is actually drawn. */
export function rainRows(width, height) {
  return metrics(width, height).rows;
}

function clamp(v, lo, hi) {
  return v < lo ? lo : v > hi ? hi : v;
}

function rand(min, max) {
  return min + Math.random() * (max - min);
}

function randInt(min, max) {
  return Math.floor(rand(min, max + 1));
}

function pickGlyph() {
  return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
}

/* Parse a CSS colour (hex or `r g b` / `rgb(...)`) into an [r, g, b] triple. */
function parseColor(value, fallback) {
  if (!value) return fallback;
  const text = String(value).trim();
  const hex = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(text);
  if (hex) {
    const h = hex[1];
    if (h.length === 3) {
      return [
        parseInt(h[0] + h[0], 16),
        parseInt(h[1] + h[1], 16),
        parseInt(h[2] + h[2], 16),
      ];
    }
    return [
      parseInt(h.slice(0, 2), 16),
      parseInt(h.slice(2, 4), 16),
      parseInt(h.slice(4, 6), 16),
    ];
  }
  const triple = /^(\d{1,3})\s+(\d{1,3})\s+(\d{1,3})$/.exec(text);
  if (triple) {
    return [clamp(+triple[1], 0, 255), clamp(+triple[2], 0, 255), clamp(+triple[3], 0, 255)];
  }
  const fn = /^rgba?\(\s*(\d{1,3})[,\s]+(\d{1,3})[,\s]+(\d{1,3})/.exec(text);
  if (fn) {
    return [clamp(+fn[1], 0, 255), clamp(+fn[2], 0, 255), clamp(+fn[3], 0, 255)];
  }
  return fallback;
}

function mix(a, b, t) {
  return [
    Math.round(a[0] + (b[0] - a[0]) * t),
    Math.round(a[1] + (b[1] - a[1]) * t),
    Math.round(a[2] + (b[2] - a[2]) * t),
  ];
}

function rgba(c, alpha) {
  return `rgba(${c[0]},${c[1]},${c[2]},${alpha.toFixed(3)})`;
}

function headColor(accent, bg) {
  // Leading glyph: hot white-green phosphor on the dark theme, deep ink on the
  // pale "phosphor paper" theme where a light head would vanish.
  const pale = bg[0] + bg[1] + bg[2] > 382;
  return pale ? mix(accent, [0, 0, 0], 0.18) : mix(accent, [255, 255, 255], 0.7);
}

function readPalette() {
  let style;
  try {
    style = getComputedStyle(document.documentElement);
  } catch {
    return { accent: FALLBACK.accent, fg: FALLBACK.fg, bg: FALLBACK.bg, head: headColor(FALLBACK.accent, FALLBACK.bg), font: 'monospace' };
  }
  const get = (name) => style.getPropertyValue(name);
  const accent = parseColor(get('--accent'), FALLBACK.accent);
  const fg = parseColor(get('--fg'), FALLBACK.fg);
  const bg = parseColor(get('--bg'), FALLBACK.bg);
  const font = get('--font-mono').trim() || 'monospace';
  return {
    accent,
    fg,
    bg,
    head: headColor(accent, bg),
    font,
  };
}

function prefersReduced() {
  const html = document.documentElement;
  if (html.classList.contains('has-reduced-motion')) return true;
  try {
    return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  } catch {
    return false;
  }
}

export function initRain(canvas) {
  const NOOP = { start() {}, stop() {}, destroy() {} };
  if (!canvas || typeof canvas.getContext !== 'function') return NOOP;
  if (canvas[INIT_FLAG]) return NOOP;

  let ctx;
  try {
    ctx = canvas.getContext('2d', { alpha: true });
  } catch {
    ctx = null;
  }
  if (!ctx) return NOOP;

  canvas[INIT_FLAG] = true;

  let palette = readPalette();
  let columns = [];
  let spacing = 34;
  let fontSize = 16;
  let lineH = 19;
  let cssW = 0;
  let cssH = 0;
  let dpr = 1;
  let rafId = 0;
  let lastTime = 0;
  let accumulator = 0;
  let running = false;
  let destroyed = false;
  let visible = true;
  let resizeTimer = 0;

  /* ---------- Sizing ---------- */
  function measure() {
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(1, Math.round(rect.width || window.innerWidth || 1));
    const h = Math.max(1, Math.round(rect.height || window.innerHeight || 1));
    const nextDpr = clamp(window.devicePixelRatio || 1, 1, 2);
    cssW = w;
    cssH = h;
    dpr = nextDpr;

    canvas.width = Math.round(cssW * dpr);
    canvas.height = Math.round(cssH * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const m = metrics(cssW, cssH);
    spacing = m.spacing;
    fontSize = m.fontSize;
    lineH = m.lineH;

    ctx.font = `500 ${fontSize}px ${palette.font}`;
    ctx.textBaseline = 'top';
    ctx.textAlign = 'center';
  }

  function visibleRows() {
    return Math.floor(cssH / lineH) + 1;
  }

  /* ---------- Columns ---------- */
  function rollTrail(col, sparse) {
    col.trailLen = sparse ? randInt(TRAIL_MIN, SPARSE_TRAIL_MAX) : randInt(SPARSE_TRAIL_MAX, TRAIL_MAX);
    col.speed = sparse ? rand(SPEED_SPARSE_MIN, SPEED_SPARSE_MAX) : rand(SPEED_MIN, SPEED_MAX);
    col.alpha = sparse ? rand(0.5, 0.75) : rand(0.75, 1);
    col.glyphs.length = col.trailLen;
    for (let g = 0; g < col.trailLen; g += 1) col.glyphs[g] = pickGlyph();
  }

  /* A column's head sits at integer `row` (grows downward) plus `frac` (0..1)
     for smooth sub-row motion. `row` may start negative so glyphs enter from
     above the viewport instead of popping in at the top edge. */
  function makeColumn(index, rows) {
    const sparse = Math.random() < SPARSE_CHANCE;
    const col = {
      x: (index + 0.5) * spacing,
      row: randInt(-rows, Math.round(rows * 0.85)),
      frac: Math.random(),
      trailLen: 0,
      speed: SPEED_MIN,
      glyphs: [],
      alpha: 1,
    };
    rollTrail(col, sparse);
    return col;
  }

  function buildColumns() {
    const rows = visibleRows();
    const count = Math.max(1, Math.floor(cssW / spacing));
    const next = new Array(count);
    for (let i = 0; i < count; i += 1) {
      const prev = columns[i];
      if (prev) {
        // Preserve the column's character but re-anchor to the new geometry.
        prev.x = (i + 0.5) * spacing;
        if (prev.row > rows) prev.row = randInt(-rows, 0);
        prev.glyphs.length = prev.trailLen;
        for (let g = 0; g < prev.trailLen; g += 1) {
          if (!prev.glyphs[g]) prev.glyphs[g] = pickGlyph();
        }
        next[i] = prev;
      } else {
        next[i] = makeColumn(i, rows);
      }
    }
    columns = next;
  }

  function resize() {
    if (destroyed) return;
    measure();
    buildColumns();
    if (prefersReduced() || !running) renderStatic();
  }

  /* ---------- Drawing ---------- */
  function drawColumn(col, rows) {
    const { trailLen, glyphs, x, frac } = col;
    for (let i = 0; i < trailLen; i += 1) {
      const row = col.row - i;
      if (row < 0 || row > rows) continue;
      const y = (row + frac) * lineH;
      if (y < 0 || y >= cssH) continue;
      let alpha;
      if (i === 0) {
        alpha = Math.min(1, col.alpha + 0.05);
      } else {
        const fade = 1 - i / trailLen;
        alpha = Math.pow(fade, 1.5) * 0.78 * col.alpha;
      }
      // Fade glyphs in over their first row inside the viewport: rows above the
      // top edge are never drawn, so no glyph is ever clipped by the edge.
      if (y < lineH) alpha *= y / lineH;
      if (alpha < 0.02) continue;
      ctx.fillStyle = rgba(i === 0 ? palette.head : palette.accent, alpha);
      ctx.fillText(glyphs[i], x, y);
    }
  }

  function render(rows) {
    ctx.clearRect(0, 0, cssW, cssH);
    for (let c = 0; c < columns.length; c += 1) drawColumn(columns[c], rows);
  }

  function renderStatic() {
    if (destroyed) return;
    measure();
    buildColumns();
    const rows = visibleRows();
    for (let c = 0; c < columns.length; c += 1) {
      const col = columns[c];
      // A static frame still shows full columns distributed over the viewport.
      col.row = randInt(0, rows);
      col.frac = 0;
    }
    render(rows);
  }

  /* ---------- Simulation ---------- */
  function step(dt, rows) {
    for (let c = 0; c < columns.length; c += 1) {
      const col = columns[c];
      col.frac += col.speed * dt;
      while (col.frac >= 1) {
        col.frac -= 1;
        col.row += 1;
        // Advance one row: new leading glyph, drop the tail.
        for (let g = col.trailLen - 1; g > 0; g -= 1) col.glyphs[g] = col.glyphs[g - 1];
        col.glyphs[0] = pickGlyph();
      }
      // Occasional glyph mutation in the trail.
      for (let g = 0; g < col.trailLen; g += 1) {
        if (Math.random() < 0.012) col.glyphs[g] = pickGlyph();
      }
      // Recycle a column once its trail has left the bottom; it re-enters
      // after a short gap above the viewport so columns never pulse in unison.
      if (col.row - col.trailLen > rows + 1) {
        col.row = -randInt(2, Math.max(3, Math.round(rows * 0.35)));
        col.frac = 0;
        rollTrail(col, Math.random() < SPARSE_CHANCE);
      }
    }
  }

  function frame(now) {
    rafId = 0;
    if (destroyed || !running) return;
    if (document.hidden || !visible || prefersReduced()) {
      lastTime = now;
      rafId = requestAnimationFrame(frame);
      return;
    }
    if (!lastTime) lastTime = now;
    let dt = (now - lastTime) / 1000;
    lastTime = now;
    if (dt > 0.25) dt = 0.25; // tab was throttled
    accumulator += dt * 1000;

    if (accumulator >= FRAME_MS) {
      const elapsed = Math.min(accumulator, FRAME_MS * 3) / 1000;
      accumulator = 0;
      const rows = visibleRows();
      step(elapsed, rows);
      render(rows);
    }
    rafId = requestAnimationFrame(frame);
  }

  function start() {
    if (destroyed) return;
    running = true;
    if (prefersReduced()) {
      renderStatic();
      return;
    }
    if (!rafId) {
      lastTime = 0;
      rafId = requestAnimationFrame(frame);
    }
  }

  function stop() {
    cancelAnimationFrame(rafId);
    rafId = 0;
    running = false;
  }

  function destroy() {
    stop();
    destroyed = true;
    clearTimeout(resizeTimer);
    if (resizeObs) resizeObs.disconnect();
    if (io) io.disconnect();
    if (themeObs) themeObs.disconnect();
    if (mq) {
      if (mq.removeEventListener) mq.removeEventListener('change', onMotionChange);
      else if (mq.removeListener) mq.removeListener(onMotionChange);
    }
    window.removeEventListener('resize', onResize);
    document.removeEventListener('visibilitychange', onVisibility);
    try {
      delete canvas[INIT_FLAG];
    } catch {
      canvas[INIT_FLAG] = false;
    }
  }

  /* ---------- Observers ---------- */
  function onResize() {
    if (resizeTimer) clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      resizeTimer = 0;
      resize();
    }, 140);
  }

  function onVisibility() {
    if (document.hidden) {
      // rAF throttles itself, but drop the frame timer so dt does not spike.
      lastTime = 0;
      accumulator = 0;
    }
  }

  function onTheme() {
    palette = readPalette();
    measure();
    buildColumns();
    if (prefersReduced() || !running) renderStatic();
    else if (running && !rafId) {
      lastTime = 0;
      rafId = requestAnimationFrame(frame);
    }
  }

  function onMotionChange() {
    if (prefersReduced()) {
      stop();
      renderStatic();
    } else if (!destroyed) {
      // Resume from the current state.
      running = true;
      if (!rafId) {
        lastTime = 0;
        rafId = requestAnimationFrame(frame);
      }
    }
  }

  window.addEventListener('resize', onResize, { passive: true });
  document.addEventListener('visibilitychange', onVisibility);

  let resizeObs = null;
  if (typeof ResizeObserver === 'function') {
    resizeObs = new ResizeObserver(onResize);
    resizeObs.observe(canvas);
  }

  let io = null;
  if (typeof IntersectionObserver === 'function') {
    io = new IntersectionObserver(
      (entries) => {
        for (let i = 0; i < entries.length; i += 1) visible = entries[i].isIntersecting;
      },
      { threshold: 0 }
    );
    io.observe(canvas);
  }

  let themeObs = null;
  if (typeof MutationObserver === 'function') {
    themeObs = new MutationObserver((mutations) => {
      for (let i = 0; i < mutations.length; i += 1) {
        const name = mutations[i].attributeName;
        if (name === 'data-theme') onTheme();
        else if (name === 'class') onMotionChange();
      }
    });
    themeObs.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme', 'class'],
    });
  }

  let mq = null;
  try {
    mq = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
    if (mq) {
      if (mq.addEventListener) mq.addEventListener('change', onMotionChange);
      else if (mq.addListener) mq.addListener(onMotionChange);
    }
  } catch {
    mq = null;
  }

  /* ---------- Boot ---------- */
  measure();
  buildColumns();
  if (prefersReduced()) renderStatic();
  else start();

  return { start, stop, destroy };
}
