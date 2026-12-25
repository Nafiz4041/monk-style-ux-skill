// Builds one offline HTML file. For a real deployment, use your bundler and serve files separately.
import { build } from 'esbuild';
import { readFile, writeFile, access } from 'node:fs/promises';
const out = process.argv[2] || 'Kuasha.html', b64 = async (p) => (await readFile(p)).toString('base64');
const js = (await build({ entryPoints: ['src/main.mjs'], bundle: true, write: false, format: 'iife', target: 'es2022', minify: true, legalComments: 'none' })).outputFiles[0].text.replace(/<\/script/gi, '<\\/script');
const face = async (fam, file, range, stretch) => `@font-face{font-family:"${fam}";src:url(data:font/woff2;base64,${await b64('node_modules/@fontsource-variable/' + file)}) format("woff2");font-weight:100 800;${stretch ? 'font-stretch:75% 125%;' : ''}font-display:swap;unicode-range:${range}}`;
const fonts = await face('Anek Latin', 'anek-latin/files/anek-latin-latin-wdth-normal.woff2', 'U+0000-00FF,U+2000-206F,U+2212', true)
  + await face('Anek Bangla', 'anek-bangla/files/anek-bangla-bengali-wght-normal.woff2', 'U+0951-0952,U+0964-0965,U+0980-09FE', false);
let html = await readFile('index.html', 'utf8');
for (const m of new Set(html.match(/posters\/[\w-]+\.webp/g))) {
  try { await access(m); html = html.replaceAll(m, 'data:image/webp;base64,' + await b64(m)); } catch { console.warn('missing', m); }
}
const css = (await readFile('style.css', 'utf8')).replace(/\n\s*/g, '');
const three = await readFile('node_modules/three/LICENSE', 'utf8');
html = html.replace('<!--STYLE-->', () => `<style>${fonts}${css}</style>`)
  .replace('<!--SCRIPT-->', () => `<script>${js}</script>\n<!--\nThree.js: ${three}\nAnek Latin and Anek Bangla: Copyright The Anek Project Authors, SIL Open Font License 1.1 (openfontlicense.org)\n-->`);
await writeFile(out, html); console.log(out, (html.length / 1048576).toFixed(2) + ' MB', 'js', (js.length / 1024 | 0) + ' KB');
