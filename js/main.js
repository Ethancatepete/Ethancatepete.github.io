import { initRain } from './rain.js';
import { init as initHero } from './sections/hero.js?v=github-tile';
import { init as initProjects } from './sections/projects.js';
import { init as initDossier } from './sections/dossier.js';
import { init as initLab } from './sections/lab.js';
import { init as initShell } from './shell.js';
import { initMotion } from './motion.js?v=single-crt';

const steps = [
  ['hero', initHero],
  ['rain', () => initRain(document.getElementById('matrix-rain'))],
  ['panel planet', () => initRain(document.getElementById('panel-planet'))],
  ['projects', initProjects],
  ['dossier', initDossier],
  ['lab', initLab],
  ['shell', initShell],
  ['motion', initMotion],
];

for (const [name, fn] of steps) {
  try {
    fn();
  } catch (err) {
    console.error(`[who-is-ec] ${name} failed to initialise`, err);
  }
}
