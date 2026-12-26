import { initRain } from './rain.js';
import { init as initHero } from './sections/hero.js?v=classic-c574bcf';
import { init as initProjects } from './sections/projects.js?v=classic-c574bcf';
import { init as initDossier } from './sections/dossier.js?v=classic-c574bcf';
import { init as initLab } from './sections/lab.js?v=classic-c574bcf';
import { init as initShell } from './shell.js?v=classic-c574bcf';
import { initMotion } from './motion.js?v=orbit-crt';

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
