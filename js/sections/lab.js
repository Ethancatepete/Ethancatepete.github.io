import { site } from '../data.js';

const CYOU_FALLBACK = 'https://github.com/Ethancatepete/CYOU';

/* Rule strings follow the classic B/S notation. */
const PRESETS = {
  life: { label: "Conway's Life (B3/S23)", birth: [3], survive: [2, 3] },
  seeds: { label: 'Seeds (B2/S)', birth: [2], survive: [] },
  highlife: { label: 'HighLife (B36/S23)', birth: [3, 6], survive: [2, 3] },
  daynight: { label: 'Day & Night (B3678/S34678)', birth: [3, 6, 7, 8], survive: [3, 4, 6, 7, 8] },
};

const DEFAULT_PRESET = 'life';
const DEFAULT_SPEED = 10;
const MIN_SPEED = 1;
const MAX_SPEED = 30;
const CELL_TARGET = 9; // CSS px before fractional fit
const DPR_CAP = 2;
const SEED_DENSITY = 0.28;

/* Readable "EC" glyph, 5 rows; E and C drawn side by side with a one-cell gap. */
const GLYPH = [
  '1110111',
  '1000100',
  '1100100',
  '1000100',
  '1110111',
];

const reduceQuery = typeof window.matchMedia === 'function'
  ? window.matchMedia('(prefers-reduced-motion: reduce)')
  : null;

function prefersReducedMotion() {
  return Boolean(
    (reduceQuery && reduceQuery.matches) ||
    document.documentElement.classList.contains('has-reduced-motion')
  );
}

function getToken(name, fallback, el) {
  const value = getComputedStyle(el || document.documentElement).getPropertyValue(name);
  const trimmed = value ? value.trim() : '';
  return trimmed || fallback;
}

export function init() {
  const root = document.getElementById('lab');
  if (!root) return;

  root.setAttribute('aria-labelledby', 'lab-title');

  let cyouUrl = CYOU_FALLBACK;
  try {
    const project = site && Array.isArray(site.projects)
      ? site.projects.find((p) => p && p.id === 'cyou')
      : null;
    if (project && typeof project.link === 'string' && project.link) cyouUrl = project.link;
  } catch (err) {
    /* fall back to the canonical repository URL */
  }

  const presetOptions = Object.keys(PRESETS)
    .map((key) => `<option value="${key}"${key === DEFAULT_PRESET ? ' selected' : ''}>${PRESETS[key].label}</option>`)
    .join('');

  root.innerHTML = `
    <div class="wrap">
      <header class="lab-head" data-reveal>
        <p class="kicker" data-reveal-item style="--i:0">05 — Lab</p>
        <h2 id="lab-title" class="h2 lab-title" data-reveal-item style="--i:1">A universe, in a canvas</h2>
        <p class="lede lab-lede" data-reveal-item style="--i:2">A live two-dimensional cellular automaton, seeded like CYOU — my Rust cellular-automata sandbox. Paint cells, pick a rule, and let it run.</p>
      </header>

      <div class="lab-panel" data-reveal>
        <span class="lab-mark lab-mark--tl" aria-hidden="true"></span>
        <span class="lab-mark lab-mark--tr" aria-hidden="true"></span>
        <div class="lab-ui" role="group" aria-label="Simulation controls" data-reveal-item style="--i:0">
          <div class="lab-field">
            <label class="lab-label mono" for="lab-preset">Rule</label>
            <select class="lab-select mono" id="lab-preset">${presetOptions}</select>
          </div>

          <div class="lab-field lab-field--buttons" role="group" aria-label="Run controls">
            <button type="button" class="btn btn--ghost lab-btn" id="lab-play" aria-pressed="true">Pause</button>
            <button type="button" class="btn btn--ghost lab-btn" id="lab-step">Step</button>
            <button type="button" class="btn btn--ghost lab-btn" id="lab-clear">Clear</button>
            <button type="button" class="btn btn--ghost lab-btn" id="lab-random">Seed</button>
          </div>

          <div class="lab-field lab-field--speed">
            <label class="lab-label mono" for="lab-speed">Speed</label>
            <span class="lab-field__row">
              <input class="lab-range" id="lab-speed" type="range" min="${MIN_SPEED}" max="${MAX_SPEED}" step="1" value="${DEFAULT_SPEED}" aria-valuetext="${DEFAULT_SPEED} generations per second">
              <output class="lab-out mono" id="lab-speed-out" for="lab-speed">${DEFAULT_SPEED}/s</output>
            </span>
          </div>

          <div class="lab-field lab-field--gen">
            <span class="lab-label mono" aria-hidden="true">Gen</span>
            <span class="lab-gen mono" id="lab-gen" aria-label="Generation 0">0000</span>
          </div>
        </div>

        <div class="lab-stage" data-reveal-item="clip" style="--i:1">
          <canvas class="lab-canvas" id="lab-canvas" role="img"
            aria-label="Interactive cellular automaton grid. Click or drag cells to paint them."></canvas>
          <span class="lab-mark lab-mark--bl" aria-hidden="true"></span>
          <span class="lab-mark lab-mark--br" aria-hidden="true"></span>
        </div>

        <p class="lab-caption mono" data-reveal-item style="--i:2">
          Inspired by <a class="lab-link" href="${cyouUrl}" target="_blank" rel="noopener noreferrer">CYOU</a> — my cellular-automata sandbox, built in Rust.
        </p>
      </div>
    </div>
  `;

  const canvas = root.querySelector('#lab-canvas');
  const ctx = canvas && typeof canvas.getContext === 'function' ? canvas.getContext('2d') : null;
  const playBtn = root.querySelector('#lab-play');
  const stepBtn = root.querySelector('#lab-step');
  const clearBtn = root.querySelector('#lab-clear');
  const randomBtn = root.querySelector('#lab-random');
  const presetSel = root.querySelector('#lab-preset');
  const speedInput = root.querySelector('#lab-speed');
  const speedOut = root.querySelector('#lab-speed-out');
  const genEl = root.querySelector('#lab-gen');

  if (!ctx || !playBtn || !stepBtn || !clearBtn || !randomBtn || !presetSel || !speedInput) {
    if (canvas) canvas.setAttribute('data-unavailable', 'true');
    return;
  }

  /* ------------------------------------------------------------------ state */

  let cols = 0;
  let rows = 0;
  let cells = new Uint8Array(0);
  let next = new Uint8Array(0);
  let xm = new Int32Array(0);
  let xp = new Int32Array(0);
  let ym = new Int32Array(0);
  let yp = new Int32Array(0);
  let birthTable = new Uint8Array(9);
  let surviveTable = new Uint8Array(9);

  let presetKey = DEFAULT_PRESET;
  let generation = 0;
  let speed = DEFAULT_SPEED;
  let playing = false;
  let onScreen = true;
  let rafId = 0;
  let lastTime = 0;
  let accumulator = 0;

  let colors = { grid: 'rgba(0, 255, 0, 0.07)', cell: '#020a02', live: '#39ff14', bg: '#000000' };

  let dpr = 1;
  let resizeTimer = 0;

  function applyRules() {
    const preset = PRESETS[presetKey] || PRESETS[DEFAULT_PRESET];
    birthTable.fill(0);
    surviveTable.fill(0);
    for (const n of preset.birth) if (n >= 0 && n <= 8) birthTable[n] = 1;
    for (const n of preset.survive) if (n >= 0 && n <= 8) surviveTable[n] = 1;
  }

  function readColors() {
    colors = {
      grid: getToken('--lab-grid', 'rgba(0, 255, 0, 0.07)', canvas),
      cell: getToken('--lab-cell', '#020a02', canvas),
      live: getToken('--lab-live', '#39ff14', canvas),
      bg: getToken('--bg', '#000000', canvas),
    };
  }

  /* ----------------------------------------------------------------- engine */

  function step() {
    if (!cols || !rows) return 0;
    let alive = 0;
    for (let y = 0; y < rows; y++) {
      const row = y * cols;
      const up = ym[y] * cols;
      const down = yp[y] * cols;
      for (let x = 0; x < cols; x++) {
        const i = row + x;
        const left = xm[x];
        const right = xp[x];
        const n = cells[up + left] + cells[up + x] + cells[up + right]
          + cells[row + left] + cells[row + right]
          + cells[down + left] + cells[down + x] + cells[down + right];
        const value = cells[i] ? surviveTable[n] : birthTable[n];
        next[i] = value;
        alive += value;
      }
    }
    const swap = cells;
    cells = next;
    next = swap;
    generation += 1;
    return alive;
  }

  function clear() {
    cells.fill(0);
    next.fill(0);
    generation = 0;
  }

  function randomFill(density) {
    const d = typeof density === 'number' ? Math.min(1, Math.max(0, density)) : SEED_DENSITY;
    for (let i = 0; i < cells.length; i++) cells[i] = Math.random() < d ? 1 : 0;
    next.fill(0);
    generation = 0;
  }

  function setCell(x, y, value) {
    if (x < 0 || y < 0 || x >= cols || y >= rows) return false;
    const i = y * cols + x;
    if (cells[i] === value) return false;
    cells[i] = value;
    return true;
  }

  function toggleCell(x, y) {
    if (x < 0 || y < 0 || x >= cols || y >= rows) return false;
    cells[y * cols + x] = cells[y * cols + x] ? 0 : 1;
    return true;
  }

  function placeGlyph(cx, cy) {
    const gh = GLYPH.length;
    const gw = GLYPH[0].length;
    const ox = Math.round(cx - gw / 2);
    const oy = Math.round(cy - gh / 2);
    for (let y = 0; y < gh; y++) {
      const line = GLYPH[y];
      for (let x = 0; x < gw; x++) {
        if (line[x] === '1') setCell(ox + x, oy + y, 1);
      }
    }
  }

  function placePattern(pattern, ox, oy) {
    for (let y = 0; y < pattern.length; y++) {
      const line = pattern[y];
      for (let x = 0; x < line.length; x++) {
        if (line[x] === '1') setCell(ox + x, oy + y, 1);
      }
    }
  }

  const R_PENTOMINO = ['.11', '11.', '.1.'];

  function seedPattern() {
    cells.fill(0);
    next.fill(0);
    generation = 0;
    if (!cols || !rows) return;

    // The "EC" monogram, centred, scaled up on roomier grids so it reads clearly.
    const scale = Math.max(1, Math.min(3, Math.floor(Math.min(cols / 56, rows / 20))));
    const glyphW = GLYPH[0].length * scale;
    const glyphH = GLYPH.length * scale;
    const gx = Math.round((cols - glyphW) / 2);
    const gy = Math.round((rows - glyphH) / 2);
    for (let y = 0; y < GLYPH.length; y++) {
      for (let x = 0; x < GLYPH[y].length; x++) {
        if (GLYPH[y][x] !== '1') continue;
        for (let sy = 0; sy < scale; sy++) {
          for (let sx = 0; sx < scale; sx++) {
            setCell(gx + x * scale + sx, gy + y * scale + sy, 1);
          }
        }
      }
    }

    // An R-pentomino and a pair of gliders as live signals around the mark.
    placePattern(R_PENTOMINO, cols - 14, Math.max(2, gy - 3));
    placePattern(['.1.', '..1', '111'], 5, rows - 10);
    placePattern(['111', '.1.', '..1'], cols - 12, rows - 9);
  }

  /* ----------------------------------------------------------------- render */

  let lastAlive = -1;
  let lastGenShown = -1;

  function resizeBuffers(newCols, newRows) {
    const oldCols = cols;
    const oldRows = rows;
    const oldCells = cells;

    cols = newCols;
    rows = newRows;
    cells = new Uint8Array(cols * rows);
    next = new Uint8Array(cols * rows);

    xm = new Int32Array(cols);
    xp = new Int32Array(cols);
    ym = new Int32Array(rows);
    yp = new Int32Array(rows);
    for (let x = 0; x < cols; x++) {
      xm[x] = (x - 1 + cols) % cols;
      xp[x] = (x + 1) % cols;
    }
    for (let y = 0; y < rows; y++) {
      ym[y] = (y - 1 + rows) % rows;
      yp[y] = (y + 1) % rows;
    }

    // Carry over the overlapping region so a resize keeps the running world.
    if (oldCols > 0 && oldRows > 0) {
      const copyCols = Math.min(oldCols, cols);
      const copyRows = Math.min(oldRows, rows);
      for (let y = 0; y < copyRows; y++) {
        const src = y * oldCols;
        const dst = y * cols;
        for (let x = 0; x < copyCols; x++) cells[dst + x] = oldCells[src + x];
      }
    }
    lastAlive = -1;
  }

  let seeded = false;

  function resizeCanvas() {
    const grid = measureGrid();
    if (!grid) return;
    const { pixelW, pixelH, targetCols, targetRows } = grid;

    const sizeChanged = canvas.width !== pixelW || canvas.height !== pixelH;
    const gridChanged = targetCols !== cols || targetRows !== rows;
    if (!sizeChanged && !gridChanged) return;

    canvas.width = pixelW;
    canvas.height = pixelH;

    if (gridChanged) resizeBuffers(targetCols, targetRows);

    if (!seeded) {
      seeded = true;
      seedPattern();
      if (prefersReducedMotion()) step();
    }
    render();
  }

  function render() {
    if (!cols || !rows) return;
    const cw = canvas.width;
    const ch = canvas.height;
    if (!cw || !ch) return;

    // Clear first: the translucent grid hairline must not accumulate across
    // frames, or it brightens until it competes with the live cells.
    ctx.clearRect(0, 0, cw, ch);
    ctx.fillStyle = colors.grid;
    ctx.fillRect(0, 0, cw, ch);

    const cellW = cw / cols;
    const cellH = ch / rows;
    // A single device pixel keeps the grid hairline thin at every DPR.
    const gap = 1;

    ctx.fillStyle = colors.cell;
    for (let y = 0; y < rows; y++) {
      const y0 = Math.floor(y * cellH);
      const y1 = Math.floor((y + 1) * cellH);
      const h = Math.max(1, y1 - y0 - gap);
      for (let x = 0; x < cols; x++) {
        if (cells[y * cols + x]) continue;
        const x0 = Math.floor(x * cellW);
        const x1 = Math.floor((x + 1) * cellW);
        ctx.fillRect(x0, y0, Math.max(1, x1 - x0 - gap), h);
      }
    }

    ctx.fillStyle = colors.live;
    let alive = 0;
    for (let y = 0; y < rows; y++) {
      const y0 = Math.floor(y * cellH);
      const y1 = Math.floor((y + 1) * cellH);
      const h = Math.max(1, y1 - y0 - gap);
      for (let x = 0; x < cols; x++) {
        if (!cells[y * cols + x]) continue;
        alive++;
        const x0 = Math.floor(x * cellW);
        const x1 = Math.floor((x + 1) * cellW);
        ctx.fillRect(x0, y0, Math.max(1, x1 - x0 - gap), h);
      }
    }
    lastAlive = alive;
    updateGen();
  }

  function updateGen() {
    if (genEl && lastGenShown !== generation) {
      lastGenShown = generation;
      genEl.textContent = String(generation).padStart(4, '0');
      genEl.setAttribute('aria-label', `Generation ${generation}`);
    }
  }

  /* --------------------------------------------------------------- geometry */

  function measureGrid() {
    const rect = canvas.getBoundingClientRect();
    const cssW = rect.width;
    const cssH = rect.height;
    if (cssW < 2 || cssH < 2) return null;

    dpr = Math.min(window.devicePixelRatio || 1, DPR_CAP);
    const pixelW = Math.max(1, Math.round(cssW * dpr));
    const pixelH = Math.max(1, Math.round(cssH * dpr));

    // Aim for ~9 CSS px cells, shrinking the count on narrow screens.
    const targetCols = Math.max(12, Math.round(cssW / CELL_TARGET));
    const targetRows = Math.max(8, Math.round(cssH / CELL_TARGET));
    return { pixelW, pixelH, targetCols, targetRows };
  }

  /* ---------------------------------------------------------------- loop */

  function isVisible() {
    return onScreen && !document.hidden;
  }

  function cancelLoop() {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
  }

  function ensureLoop() {
    const shouldRun = playing && isVisible();
    if (shouldRun) {
      if (!rafId) {
        lastTime = 0;
        accumulator = 0;
        rafId = requestAnimationFrame(tick);
      }
    } else {
      cancelLoop();
    }
  }

  function tick(now) {
    rafId = 0;
    if (!playing || !isVisible()) return;
    if (!lastTime) lastTime = now;
    const delta = Math.min(now - lastTime, 250);
    lastTime = now;
    accumulator += delta;
    const interval = 1000 / clampSpeed(speed);
    let ran = false;
    while (accumulator >= interval) {
      step();
      accumulator -= interval;
      ran = true;
    }
    if (ran) render();
    rafId = requestAnimationFrame(tick);
  }

  function clampSpeed(value) {
    const n = Math.round(Number(value));
    if (!Number.isFinite(n)) return DEFAULT_SPEED;
    return Math.min(MAX_SPEED, Math.max(MIN_SPEED, n));
  }

  function setPlaying(value) {
    playing = Boolean(value);
    playBtn.setAttribute('aria-pressed', String(playing));
    playBtn.textContent = playing ? 'Pause' : 'Play';
    accumulator = 0;
    lastTime = 0;
    ensureLoop();
  }

  /* ----------------------------------------------------------- interaction */

  function cellFromEvent(event) {
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height || !cols || !rows) return null;
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    if (px < 0 || py < 0 || px >= 1 || py >= 1) return null;
    return {
      x: Math.min(cols - 1, Math.floor(px * cols)),
      y: Math.min(rows - 1, Math.floor(py * rows)),
    };
  }

  let painting = false;
  let paintMode = 1; // 1 = draw alive, 0 = erase
  let lastPaint = null;

  function applyPaint(cell) {
    if (!cell) return;
    if (lastPaint && lastPaint.x === cell.x && lastPaint.y === cell.y) return;
    lastPaint = cell;
    if (paintMode === 1) setCell(cell.x, cell.y, 1);
    else setCell(cell.x, cell.y, 0);
    render();
  }

  function paintLine(from, to) {
    // Bresenham between successive pointer positions so fast drags stay connected.
    let x0 = from.x;
    let y0 = from.y;
    const x1 = to.x;
    const y1 = to.y;
    const dx = Math.abs(x1 - x0);
    const dy = Math.abs(y1 - y0);
    const sx = x0 < x1 ? 1 : -1;
    const sy = y0 < y1 ? 1 : -1;
    let err = dx - dy;
    let guard = dx + dy + 2;
    while (guard-- > 0) {
      if (paintMode === 1) setCell(x0, y0, 1);
      else setCell(x0, y0, 0);
      if (x0 === x1 && y0 === y1) break;
      const e2 = 2 * err;
      if (e2 > -dy) {
        err -= dy;
        x0 += sx;
      }
      if (e2 < dx) {
        err += dx;
        y0 += sy;
      }
    }
    render();
  }

  canvas.addEventListener('pointerdown', (event) => {
    if (event.button !== undefined && event.button !== 0 && event.button !== 2) return;
    const cell = cellFromEvent(event);
    if (!cell) return;
    event.preventDefault();
    painting = true;
    paintMode = event.button === 2 || event.altKey ? 0 : 1;
    lastPaint = cell;
    if (event.button === 2 || event.altKey) {
      setCell(cell.x, cell.y, 0);
    } else {
      toggleCell(cell.x, cell.y);
    }
    render();
    try {
      canvas.setPointerCapture(event.pointerId);
    } catch (err) {
      /* capture is best-effort */
    }
  });

  canvas.addEventListener('pointermove', (event) => {
    if (!painting) return;
    const cell = cellFromEvent(event);
    if (!cell) {
      lastPaint = null;
      return;
    }
    if (lastPaint && (lastPaint.x !== cell.x || lastPaint.y !== cell.y)) {
      paintLine(lastPaint, cell);
    }
    lastPaint = cell;
  });

  function endPaint(event) {
    if (!painting) return;
    painting = false;
    lastPaint = null;
    if (event && event.pointerId !== undefined) {
      try {
        if (canvas.hasPointerCapture(event.pointerId)) canvas.releasePointerCapture(event.pointerId);
      } catch (err) {
        /* ignore */
      }
    }
  }

  canvas.addEventListener('pointerup', endPaint);
  canvas.addEventListener('pointercancel', endPaint);
  canvas.addEventListener('lostpointercapture', () => {
    painting = false;
    lastPaint = null;
  });
  canvas.addEventListener('contextmenu', (event) => event.preventDefault());

  playBtn.addEventListener('click', () => setPlaying(!playing));

  stepBtn.addEventListener('click', () => {
    step();
    render();
  });

  clearBtn.addEventListener('click', () => {
    clear();
    render();
  });

  randomBtn.addEventListener('click', () => {
    randomFill(SEED_DENSITY);
    render();
  });

  presetSel.addEventListener('change', () => {
    if (PRESETS[presetSel.value]) presetKey = presetSel.value;
    applyRules();
  });

  function syncSpeed() {
    speed = clampSpeed(speedInput.value);
    if (speedOut) speedOut.textContent = `${speed}/s`;
    speedInput.setAttribute('aria-valuetext', `${speed} generations per second`);
    accumulator = 0;
  }
  speedInput.addEventListener('input', syncSpeed);

  /* ---------------------------------------------------- visibility + theme */

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        onScreen = entry.isIntersecting;
      }
      ensureLoop();
    }, { rootMargin: '80px 0px', threshold: 0 });
    io.observe(canvas);
  }

  document.addEventListener('visibilitychange', ensureLoop);

  let themeObserver = null;
  if ('MutationObserver' in window) {
    themeObserver = new MutationObserver(() => {
      readColors();
      render();
      if (prefersReducedMotion()) {
        // Motion preference toggled on: stop autoplay so the grid holds still.
        if (playing) setPlaying(false);
      }
      ensureLoop();
    });
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'class'] });
  }

  if (reduceQuery) {
    const onReduceChange = () => ensureLoop();
    if (typeof reduceQuery.addEventListener === 'function') reduceQuery.addEventListener('change', onReduceChange);
    else if (typeof reduceQuery.addListener === 'function') reduceQuery.addListener(onReduceChange);
  }

  let resizeObserver = null;
  if ('ResizeObserver' in window) {
    resizeObserver = new ResizeObserver(() => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => resizeCanvas(), 120);
    });
    resizeObserver.observe(canvas);
  } else {
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => resizeCanvas(), 120);
    });
  }

  /* ------------------------------------------------------------- start-up */

  applyRules();
  readColors();
  const initialSpeed = clampSpeed(speedInput.value);
  speed = initialSpeed;
  if (speedOut) speedOut.textContent = `${speed}/s`;
  speedInput.setAttribute('aria-valuetext', `${speed} generations per second`);

  resizeCanvas();
  playBtn.setAttribute('aria-pressed', 'false');
  playBtn.textContent = 'Play';

  if (!prefersReducedMotion()) {
    setPlaying(true);
  } else {
    setPlaying(false);
  }

  root.__labCleanup = () => {
    cancelLoop();
    clearTimeout(resizeTimer);
    if (resizeObserver) resizeObserver.disconnect();
    if (themeObserver) themeObserver.disconnect();
  };
}
