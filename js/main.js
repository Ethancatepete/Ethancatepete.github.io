import { initRain } from './rain.js';
import { init as initHero } from './sections/hero.js?v=refine';
import { init as initProjects } from './sections/projects.js?v=refine';
import { init as initLab } from './sections/lab.js?v=refine';
import { init as initShell } from './shell.js?v=refine';
import { initMotion } from './motion.js?v=ctf-wake';

const steps = [
  ['hero', initHero],
  ['rain', () => initRain(document.getElementById('matrix-rain'))],
  ['projects', initProjects],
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
