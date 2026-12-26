import { enterArchive } from './archive-transition.js?v=single-crt';

const links = [...document.querySelectorAll('nav a')];
const files = links.map(link => link.pathname.split('/').pop().replace(/\.pdf$/, ''));
links.forEach((link, i) => { link.href = `?note=${files[i]}`; });
const input = document.querySelector('#command');
const log = document.querySelector('#log');
const direct = document.querySelector('#direct');
const commands = ['help', 'ls', 'open', 'next', 'prev', 'pdf', 'history', 'clear', 'back'];
const past = [];
let cursor = 0;
let active;

function print(text) {
  const line = document.createElement('div');
  line.textContent = text;
  log.append(line);
  log.scrollTop = log.scrollHeight;
}
const monitor = document.querySelector('.monitor');
const motion = matchMedia('(prefers-reduced-motion: no-preference)');
let pendingViewer;

function swapViewer() {
  monitor.classList.remove('power-down');
  monitor.replaceChildren(pendingViewer);
  pendingViewer = null;
  if (motion.matches) monitor.classList.add('power-up');
}

monitor.addEventListener('animationend', event => {
  if (event.target !== monitor) return;
  if (event.animationName === 'shutdown' && pendingViewer) swapViewer();
  if (event.animationName === 'boot') monitor.classList.remove('power-up');
});
motion.addEventListener('change', () => {
  if (pendingViewer) swapViewer();
  monitor.classList.remove('power-up');
});

function select(index, push = true) {
  if (!links[index]) return print('No such note. Type ls for filenames.');
  if (index === active) return;
  active = index;
  const selected = links[index];
  for (const link of links) link.removeAttribute('aria-current');
  selected.setAttribute('aria-current', 'page');
  selected.scrollIntoView({ inline: 'nearest', block: 'nearest' });
  if (push && location.search !== selected.search) {
    if (window.frameElement) history.replaceState(null, '', selected.href);
    else history.pushState(null, '', selected.href);
  }
  document.querySelector('h1').textContent = selected.textContent;
  direct.href = `./assets/notes/${files[index]}.pdf`;
  direct.hidden = false;
  const viewer = document.createElement('object');
  viewer.type = 'application/pdf';
  viewer.data = `${direct.href}#toolbar=0&view=Fit`;
  viewer.setAttribute('aria-label', `${selected.textContent} — PDF`);
  viewer.textContent = 'Use Open PDF to read this note in your device’s PDF viewer.';
  pendingViewer = viewer;
  if (!monitor.firstChild || !motion.matches) return swapViewer();
  monitor.classList.remove('power-up');
  monitor.classList.add('power-down');
}

function load() {
  const note = new URLSearchParams(location.search).get('note');
  if (note && !files.includes(note)) {
    location.replace('./#ctf');
    return;
  }
  select(note ? files.indexOf(note) : 0, false);
}
links.forEach((link, index) => link.addEventListener('click', event => {
  if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  select(index);
}));
window.addEventListener('popstate', load);
load();
const dialog = window.frameElement?.closest('#note-reader');
const back = document.querySelector('#back');
if (!dialog) enterArchive();
if (dialog) {
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    event.preventDefault();
    dialog.close();
  });
}
back.addEventListener('click', event => {
  if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  if (dialog) {
    dialog.close();
    return;
  }
  if (document.querySelector('.returning')) return;
  document.querySelector('.archive-flight')?.remove();
  enterArchive(() => location.assign(back.href), links[active].textContent, true);
});

document.querySelector('#console').addEventListener('submit', event => {
  event.preventDefault();
  const line = input.value.trim();
  if (!line) return;
  input.value = '';
  input.focus();
  past.push(line);
  cursor = past.length;
  print(`$ ${line}`);
  const [command, arg = ''] = line.toLowerCase().split(/\s+/);
  switch (command) {
    case 'help': print('ls · open <number or filename> · next · prev · pdf · history · clear · back'); break;
    case 'ls': print(files.map((name, i) => `${i === active ? '>' : ' '} ${i + 1}  ${name}.pdf`).join('\n')); break;
    case 'open': select(/^\d+$/.test(arg) ? Number(arg) - 1 : files.indexOf(arg.replace(/\.pdf$/, ''))); break;
    case 'next': select(active + 1); break;
    case 'prev': select(active - 1); break;
    case 'pdf': direct.click(); break;
    case 'history': print(past.join('\n')); break;
    case 'clear': log.replaceChildren(); break;
    case 'back': document.querySelector('#back').click(); break;
    default: print('Unknown archive command. Type help.');
  }
});
input.addEventListener('keydown', event => {
  if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
    event.preventDefault();
    cursor = Math.max(0, Math.min(past.length, cursor + (event.key === 'ArrowUp' ? -1 : 1)));
    input.value = past[cursor] || '';
  } else if (event.key === 'Tab' && !event.shiftKey && input.value) {
    const options = input.value.startsWith('open ') ? files.map(file => `open ${file}`) : commands;
    const hits = options.filter(option => option.startsWith(input.value));
    if (hits.length === 1 && hits[0] !== input.value) {
      event.preventDefault();
      input.value = hits[0];
    }
  }
});
