export function enterArchive(reveal = () => {}, documentTitle) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    reveal();
    return;
  }
  const scene = document.createElement('div');
  scene.className = 'archive-flight';
  scene.setAttribute('aria-hidden', 'true');
  scene.innerHTML = `
    <div class="archive-camera">
      <div class="archive-pc outer-pc">
        <div class="archive-glass">
          <div class="archive-pc inner-pc">
            <div class="archive-glass"><div class="archive-code"></div><strong>Ec<span>_</span></strong></div>
            <small>01 / MATRIX</small>
          </div>
        </div>
        <small>02 / ARCHIVE</small>
      </div>
    </div>`;
  const code = scene.querySelector('.archive-code');
  if (documentTitle) {
    scene.classList.add('archive-departure');
    const screen = scene.querySelector('.inner-pc strong');
    screen.textContent = documentTitle;
    const paper = document.createElement('div');
    paper.className = 'archive-paper';
    paper.textContent = documentTitle;
    scene.append(paper);
  }
  for (let i = 0; i < 40; i++) {
    const column = document.createElement('span');
    column.textContent = Math.random().toString(2).slice(2, 34);
    column.style.animationDelay = `${-Math.random() * 3}s`;
    code.append(column);
  }
  document.body.append(scene);
  let switched = false;
  function finish() {
    if (!switched) reveal();
    switched = true;
    scene.remove();
  }
  scene.addEventListener('animationend', event => {
    if (event.target === scene) finish();
    else if (event.animationName === 'archive-pull' && !switched) {
      switched = true;
      reveal();
    }
  });
  scene.addEventListener('animationcancel', event => {
    if (event.target === scene && scene.isConnected) finish();
  });
  return scene;
}
