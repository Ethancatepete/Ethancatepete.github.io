// A local section navigator. Commands are matched against page IDs, never executed.
export function initTerminal(trigger, closeMenu) {
  const dialog = document.querySelector('#terminal');
  const input = dialog.querySelector('input');
  const screen = dialog.querySelector('.term-screen');
  const log = dialog.querySelector('[role="log"]');
  const nav = dialog.querySelector('nav');
  const prompt = dialog.querySelector('label span');
  const intro = screen.querySelector('.term-intro');
  const commands = ['help', 'ls', 'pwd', 'cd', 'clear', 'exit', 'whoami', 'history'];
  const destinations = new Map();
  const history = [];
  let position = 0;
  let draft = '';

  for (const section of document.querySelectorAll('main [data-section]')) {
    const link = document.createElement('a');
    link.href = `#${section.id}`;
    link.textContent = section.id === 'hero' ? 'home' : section.id;
    link.title = section.dataset.label;
    link.addEventListener('click', event => {
      if (!event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) dialog.close();
    });
    nav.append(link);
    for (const key of [link.textContent, section.id, section.dataset.label.toLowerCase()]) {
      destinations.set(key, link);
    }
  }

  function updatePrompt() {
    const current = document.querySelector('.nav__link[aria-current]');
    prompt.textContent = current ? `~/${current.hash.slice(1)}` : '~';
  }

  function clear() {
    intro.hidden = true;
    log.replaceChildren();
  }

  function open() {
    if (dialog.open) return dialog.close();
    closeMenu();
    updatePrompt();
    position = history.length;
    dialog.show();
    trigger.setAttribute('aria-expanded', 'true');
    input.focus({ preventScroll: true });
    screen.scrollTop = screen.scrollHeight;
  }

  const route = document.querySelector('.nav__list');
  new MutationObserver(updatePrompt).observe(route, {
    subtree: true, attributes: true, attributeFilter: ['aria-current'],
  });
  trigger.setAttribute('aria-expanded', 'false');
  dialog.addEventListener('close', () => trigger.setAttribute('aria-expanded', 'false'));
  screen.addEventListener('click', event => {
    if (event.target === screen && !window.getSelection().toString()) input.focus();
  });
  trigger.addEventListener('click', open);
  dialog.querySelector('header button').addEventListener('click', () => dialog.close());
  document.addEventListener('keydown', event => {
    if (dialog.open && event.key === 'Escape') {
      dialog.close();
      trigger.focus({ preventScroll: true });
      return;
    }
    if (event.key !== '`' || event.repeat || event.ctrlKey || event.altKey || event.metaKey || dialog.open) return;
    if (event.target.isContentEditable || event.target.matches('input, textarea, select')) return;
    event.preventDefault();
    open();
  });

  input.addEventListener('keydown', event => {
    if (event.ctrlKey && event.key === 'l') {
      event.preventDefault();
      clear();
      return;
    }
    if (event.key === 'Tab' && !event.shiftKey && input.value.trim()) {
      const value = input.value.toLowerCase();
      const paths = [...nav.children].map(link => `cd ${link.textContent}`);
      const matches = [...commands, ...paths].filter(s => s.startsWith(value) && s !== value);
      if (matches.length > 1) print(matches.join('  '));
      if (matches.length !== 1) return;
      event.preventDefault();
      input.value = matches[0];
      return;
    }
    if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return;
    event.preventDefault();
    if (position === history.length) draft = input.value;
    position = Math.max(0, Math.min(history.length, position + (event.key === 'ArrowUp' ? -1 : 1)));
    input.value = history[position] ?? draft;
  });

  function print(text, className = '') {
    const line = document.createElement('p');
    line.className = className;
    line.textContent = text;
    log.append(line);
    if (log.childElementCount > 60) log.firstElementChild.remove();
    screen.scrollTop = screen.scrollHeight;
  }

  dialog.querySelector('form').addEventListener('submit', event => {
    event.preventDefault();
    const command = input.value.trim();
    input.value = '';
    input.focus();
    if (!command) return;
    history.push(command);
    position = history.length;
    print(`ec@orbit ${prompt.textContent} ❯ ${command}`, 'term-command');
    const [verb, ...args] = command.toLowerCase().split(/\s+/);
    switch (verb) {
      case 'help': print('ls          list sections\ncd <name>   jump to a section\ncd ~        return home\npwd         current section\nwhoami      profile\nhistory     recent commands\nclear       clear screen\nexit        close panel'); break;
      case 'whoami': print(document.querySelector('.hero-lede').innerText); break;
      case 'history': print(history.slice(-20).join('\n')); break;
      case 'ls': print([...nav.children].map(a => `${a.textContent.padEnd(10)} ${a.title}`).join('\n')); break;
      case 'pwd': print(prompt.textContent); break;
      case 'clear': clear(); break;
      case 'exit': dialog.close(); return;
      case 'cd': {
        const path = args.join(' ').replace(/^~?\//, '').replace(/\/$/, '');
        const link = destinations.get(['', '~', '..'].includes(path) ? 'home' : path);
        if (link) {
          link.click();
          return;
        }
        print(`No such section: ${path}. Try ls.`);
        break;
      }
      default: print('Unknown command. Type help for commands.');
    }
  });
}
