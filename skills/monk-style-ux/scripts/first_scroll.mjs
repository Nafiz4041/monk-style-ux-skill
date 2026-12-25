#!/usr/bin/env node
// Finds the freezes a visitor feels on the FIRST scroll through a page. A second pass hides them, because by then
// every shader is compiled, every picture is unpacked and every layout is known.
// Needs Node 22+ and an installed Chrome/Edge/Chromium. No packages.
//
//   node first_scroll.mjs page.html                                    1536x730 at 125% (a common laptop window)
//   node first_scroll.mjs http://localhost:5173 --size 390x844 --scale 3 --seconds 14
//   options: --from 0 --to 1        part of the page to scroll through (0 top, 1 bottom)
//            --ready "js"           start once this is true (15 s at most). Leave it out to scroll like an impatient visitor
//            --wait 1500            pause before scrolling when --ready is not given
//            --late 100             a pause longer than this many ms is a freeze
//
// Exit code: 0 no freeze, 1 stopped early, 2 a freeze was found, 3 no browser found.
//
// It runs in a hidden browser on THIS computer. A clean result is not proof for a cheap phone, and even speed says nothing about beauty.
import { spawn } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const args = process.argv.slice(2), opt = {}, rest = [];
for (let i = 0; i < args.length; i++) args[i].startsWith('--') ? opt[args[i].slice(2)] = args[++i] : rest.push(args[i]);
if (!rest[0]) { console.error('Usage: node first_scroll.mjs <file.html or URL> [--size 1536x730] [--scale 1.25] [--seconds 12] [--from 0 --to 1] [--ready "js"]'); process.exit(1); }
const [W, H] = (opt.size || '1536x730').split('x').map(Number), scale = +(opt.scale || 1.25), seconds = +(opt.seconds || 12), from = +(opt.from || 0), to = +(opt.to ?? 1), late = +(opt.late || 100);
if (![W, H, scale, seconds, from, to, late].every(Number.isFinite)) { console.error('A number in the options could not be read.'); process.exit(1); }
const zz = (ms) => new Promise((r) => setTimeout(r, ms));
let url = rest[0]; if (!/^(https?|file):/.test(url)) { const [p, q] = url.split('?'); if (!existsSync(p)) { console.error('Not found: ' + p); process.exit(1); } url = pathToFileURL(resolve(p)).href + (q ? '?' + q : ''); }

const env = process.env, exe = [env.CHROME_PATH,
  ...[env.PROGRAMFILES, env['PROGRAMFILES(X86)'], env.LOCALAPPDATA].filter(Boolean).flatMap((d) => [join(d, 'Google/Chrome/Application/chrome.exe'), join(d, 'Microsoft/Edge/Application/msedge.exe')]),
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
  '/usr/bin/google-chrome', '/usr/bin/google-chrome-stable', '/usr/bin/chromium', '/usr/bin/chromium-browser', '/usr/bin/microsoft-edge'].find((p) => p && existsSync(p));
if (!exe) { console.error('No Chrome, Edge or Chromium found. Set CHROME_PATH. Mark the first-scroll check UNVERIFIED.'); process.exit(3); }
const profile = mkdtempSync(join(tmpdir(), 'first-scroll-')), child = spawn(exe, ['--headless=new', '--remote-debugging-port=0', '--user-data-dir=' + profile, '--no-first-run', '--no-default-browser-check', '--mute-audio', '--disable-extensions', '--ignore-gpu-blocklist', `--window-size=${W},${H}`, 'about:blank'], { stdio: 'ignore' });
const finish = async (code) => { child.kill(); await zz(400); try { rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }); } catch { /* the browser still holds a file; the system clears its temp folder */ } process.exit(code); };
const limit = setTimeout(() => { console.error('Stopped: it took too long.'); finish(1); }, (seconds * 3 + 60) * 1000);

try {
  const file = join(profile, 'DevToolsActivePort'); for (let i = 0; i < 100 && !existsSync(file); i++) await zz(100); await zz(200);
  const tab = (await (await fetch(`http://127.0.0.1:${readFileSync(file, 'utf8').split('\n')[0]}/json/list`)).json()).find((t) => t.type === 'page');
  const ws = new WebSocket(tab.webSocketDebuggerUrl), wait = new Map(), errors = new Set(); let id = 0; await new Promise((r, j) => { ws.onopen = r; ws.onerror = j; });
  ws.onmessage = ({ data }) => { const m = JSON.parse(data); if (m.id) { wait.get(m.id)?.(m); wait.delete(m.id); } else if (m.method === 'Runtime.exceptionThrown') errors.add(m.params.exceptionDetails.exception?.description?.split('\n')[0] || m.params.exceptionDetails.text); };
  const send = (method, params = {}) => new Promise((r) => { wait.set(++id, r); ws.send(JSON.stringify({ id, method, params })); });
  const run = async (expression) => { const { result, error } = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true }); if (error || result.exceptionDetails) throw Error(error?.message || result.exceptionDetails.exception?.description || result.exceptionDetails.text); return result.result.value; };
  await send('Runtime.enable'); await send('Page.enable'); await send('Emulation.setDeviceMetricsOverride', { width: W, height: H, deviceScaleFactor: scale, mobile: W < 600 });
  await send('Page.navigate', { url }); for (let i = 0; i < 150; i++) { await zz(100); if (await run("location.href !== 'about:blank' && document.readyState === 'complete'").catch(() => false)) break; }
  if (opt.ready) { let ok = false; for (let i = 0; i < 150 && !ok; i++) { ok = await run(`!!(${opt.ready})`).catch(() => false); if (!ok) await zz(100); } if (!ok) console.log('NOTE  --ready never became true; scrolling anyway'); } else await zz(+(opt.wait || 1500));

  const pass = async (a, b) => JSON.parse(await run(`(async () => {
    document.documentElement.style.scrollBehavior = 'auto'; const top = () => document.documentElement.scrollHeight - innerHeight, L = []; scrollTo(0, top() * ${a}); await new Promise((r) => setTimeout(r, 700));
    const name = () => { const h = [...document.querySelectorAll('h1,h2,h3,section[id]')].map((e) => [e, e.getBoundingClientRect(), getComputedStyle(e)]).filter(([, r, s]) => r.height && r.bottom > 0 && r.top < innerHeight && s.visibility !== 'hidden' && +s.opacity > .2)[0]; return h ? (h[0].id && h[0].tagName === 'SECTION' ? '#' + h[0].id : h[0].textContent.trim().slice(0, 40)) : ''; };
    let p = performance.now(), s = p; await new Promise((done) => { const f = (n) => { const d = n - p; p = n; const q = Math.min(1, (n - s) / ${seconds * 1000}); if (n - s > 60) L.push([d, scrollY / Math.max(1, top()), d > 34 ? name() : '']); scrollTo(0, top() * (${a} + (${b} - ${a}) * q)); q < 1 ? requestAnimationFrame(f) : done(); }; requestAnimationFrame(f); });
    const d = L.map((x) => x[0]).sort((x, y) => x - y); return JSON.stringify({ n: L.length, mid: d[d.length >> 1], p99: d[Math.floor(d.length * .99)], worst: d.at(-1), late: L.filter((x) => x[0] > 34) }); })()`));
  if (await run('document.documentElement.scrollHeight - innerHeight') < 40) { console.log('NOTE  the page does not scroll at this size; nothing to test'); await finish(0); }
  const show = (n, r) => { console.log(`${n.padEnd(12)} ${r.n} pictures, middle ${r.mid.toFixed(1)} ms, slowest 1% ${r.p99.toFixed(1)} ms, worst ${r.worst.toFixed(0)} ms`); for (const [ms, at, where] of r.late.slice(0, 12)) console.log(`   ${ms > late ? 'FREEZE' : 'late  '} ${ms.toFixed(0).padStart(5)} ms at ${(at * 100).toFixed(1)}% ${where && '"' + where + '"'}`); if (r.late.length > 12) console.log(`   and ${r.late.length - 12} more`); };
  console.log(`${W}x${H} at ${scale}, ${seconds} s per pass`); const first = await pass(from, to), again = await pass(from, to), back = await pass(to, from); show('first time', first); show('second time', again); show('backwards', back);
  const f1 = first.late.filter((x) => x[0] > late).length, f2 = again.late.filter((x) => x[0] > late).length;
  if (f1 && !f2) console.log('FAIL  Freezes on the first pass only: something is prepared at the moment it is first seen (shader, picture, layout, sound). Prepare it earlier, unseen.');
  else if (f1 || f2) console.log('FAIL  Freezes on more than one pass: the drawing itself is too heavy there, or the computer was busy. Run it once more alone.');
  else console.log('PASS  No pause longer than ' + late + ' ms.');
  if (errors.size) console.log('Script errors: ' + [...errors].slice(0, 5).join(' | ')); clearTimeout(limit); ws.close(); await finish(f1 || f2 ? 2 : 0);
} catch (e) { console.error('Stopped early: ' + e.message); await finish(1); }
