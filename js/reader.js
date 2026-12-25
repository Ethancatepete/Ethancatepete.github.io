const links = [...document.querySelectorAll('nav a')];
const note = new URLSearchParams(location.search).get('note');
const selected = links.find(link => link.search === `?note=${note}`);
if (selected) {
  selected.setAttribute('aria-current', 'page');
  selected.scrollIntoView({ inline: 'nearest', block: 'nearest' });
  const title = selected.textContent;
  document.querySelector('h1').textContent = title;
  const direct = document.getElementById('direct');
  direct.href = `./assets/notes/${note}.pdf`;
  direct.hidden = false;
  const viewer = document.createElement('object');
  viewer.type = 'application/pdf';
  viewer.data = `${direct.href}#toolbar=0&view=Fit`;
  viewer.setAttribute('aria-label', `${title} — public PDF summary`);
  viewer.textContent = 'Use Open PDF to read this note in your device’s PDF viewer.';
  document.querySelector('.monitor').append(viewer);
}
