import { site } from '../data.js';

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined && text !== null) node.textContent = String(text);
  return node;
}

export function init() {
  const root = document.getElementById('hero');
  if (!root || root.dataset.heroReady === 'true') return;
  root.dataset.heroReady = 'true';
  root.setAttribute('aria-labelledby', 'hero-title');

  const wrap = el('div', 'wrap hero-inner');

  /* ---------- Title ---------- */
  const title = el('h1', 'hero-title');
  title.id = 'hero-title';
  title.append('Who is ', el('span', 'hero-name', 'Ec'));
  const caret = el('span', 'hero-caret');
  caret.setAttribute('aria-hidden', 'true');
  title.appendChild(caret);
  wrap.appendChild(title);

  const lede = el('div', 'hero-lede');
  const handle = el('a', 'hero-handle', `@${site.identity.handle}`);
  handle.href = `https://github.com/${site.identity.handle}`;
  lede.append(
    el('p', 'hero-lede-line', 'CTF player and security enthusiast.'),
    el('p', 'hero-lede-line', 'I’m interested in AI safety and security.'),
    handle
  );
  wrap.appendChild(lede);

  /* ---------- Actions ---------- */
  const cta = el('div', 'hero-cta');

  const work = el('a', 'btn btn--solid hero-cta-link', 'Projects');
  work.href = '#projects';
  work.setAttribute('data-magnetic', '');
  cta.appendChild(work);

  const ctf = el('a', 'btn btn--ghost hero-cta-link', 'CTF writeups');
  ctf.href = '#ctf';
  ctf.setAttribute('data-magnetic', '');
  cta.appendChild(ctf);

  wrap.appendChild(cta);
  const trail = el('div', 'hero-trail');
  trail.setAttribute('aria-hidden', 'true');
  wrap.appendChild(trail);

  root.replaceChildren(wrap);
}
