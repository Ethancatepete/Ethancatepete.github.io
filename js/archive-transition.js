export function enterArchive(reveal = () => {}, documentTitle, returning = false) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    reveal();
    return;
  }
  const scene = document.createElement('div');
  scene.className = returning ? 'archive-flight returning' : 'archive-flight';
  scene.innerHTML = `
    <div class="archive-camera" aria-hidden="true">
      <div class="archive-desk"></div>
      <div class="archive-pc outer-pc">
        <div class="archive-glass">
          <div class="archive-pc inner-pc">
            <div class="archive-glass"><div class="archive-code"></div></div>
            <small>EC / 01</small>
          </div>
          <div class="archive-wake">Wake Up Ec...</div>
        </div>
        <small>EC &nbsp; / &nbsp; CRT–02</small><div class="archive-vents"></div>
      </div>
      <div class="archive-keys"></div>
    </div>
    <button type="button" class="archive-skip">Skip →</button>`;
  if (documentTitle) {
    const paper = document.createElement('div');
    paper.className = 'archive-paper';
    paper.setAttribute('aria-hidden', 'true');
    paper.textContent = documentTitle;
    scene.append(paper);
  }
  const code = scene.querySelector('.archive-code');
  const glyphs = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZアイウエオカキクケコサシスセソ';
  for (let i = 0; i < 48; i++) {
    const column = document.createElement('span');
    let text = '';
    for (let j = 0; j < 30; j++) text += glyphs[Math.floor(Math.random() * glyphs.length)];
    column.textContent = text;
    column.style.animationDelay = `${-Math.random() * 4}s`;
    column.style.animationDuration = `${1.6 + Math.random() * 2.4}s`;
    code.append(column);
  }
  function finish() {
    if (!scene.isConnected) return;
    scene.remove();
    reveal();
  }
  scene.querySelector('button').addEventListener('click', finish);
  function complete(event) {
    if (event.target === scene) finish();
  }
  scene.addEventListener('animationend', complete);
  scene.addEventListener('animationcancel', complete);
  document.body.append(scene);
  return scene;
}
