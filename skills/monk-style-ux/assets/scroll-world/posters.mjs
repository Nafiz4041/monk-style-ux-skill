// Renders every still on the page from the 3D scene itself. Run after changing the scene, then build again.
import { spawnSync } from 'node:child_process';
const run = (names, size) => spawnSync(process.execPath, ['../../scripts/site_qa.mjs', 'Kuasha.html?shot={}', '--shot', 'posters/{}.webp', '--each', names, '--size', size], { stdio: 'inherit' }).status && process.exit(1);
run('dawn,morning,cabins,rain,dusk,night,season-low,again', '1600x900');
run('shapla,hijol,koroch,kodom', '720x540');
