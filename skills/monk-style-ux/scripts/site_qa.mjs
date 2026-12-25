#!/usr/bin/env node
// Opens a page in headless Chrome or Edge and gathers evidence for references/verification.md.
// Needs Node 22+ and an installed Chrome/Edge/Chromium. No packages, no network beyond the page itself.
//
//   node site_qa.mjs page.html                       all checks at 1440, 768 and 390 px
//   node site_qa.mjs http://localhost:5173 --out qa  a running dev server
//   options: --widths 1440x900,390x844  --stops 0,.25,.5,.75,1  --at "#cabins,#dates"  --settle 900
//            --ready "js expression"   wait (15 s at most) until it is true, for a 3D scene that starts after the first paint
//            --only shots               screenshots only        --shot out.png|.webp --size 1600x900  one still (add --each a,b to fill {} in both names)
//
// Exit code: 0 no failed check, 1 stopped early, 2 a check failed, 3 no browser found.
//
// It never submits forms or clicks anything. It measures; a person or a vision model still has to
// LOOK at the screenshots. A clean report does not mean the design is good.
import { spawn } from 'node:child_process';
import { createServer } from 'node:http';
import { existsSync, mkdtempSync, mkdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { basename, dirname, extname, join, resolve, sep } from 'node:path';
import { inflateSync } from 'node:zlib';

const args = process.argv.slice(2), opt = {}, rest = [];
for (let i = 0; i < args.length; i++) args[i].startsWith('--') ? opt[args[i].slice(2)] = args[++i] : rest.push(args[i]);
if (!rest[0]) { console.error('Usage: node site_qa.mjs <file.html or URL> [--out dir] [--widths 1440x900,390x844] [--stops 0,.5,1]'); process.exit(2); }
const size = (s) => { const [w, h] = s.split('x').map(Number); return { w, h: h || (w < 600 ? 844 : w < 1000 ? 1024 : 900) }; };
const sizes = (opt.widths || '1440x900,768x1024,390x844').split(',').map(size), stops = (opt.stops || '0,.2,.4,.6,.8,1').split(',').map(Number);
const out = resolve(opt.out || 'qa'), settle = +(opt.settle || 900), wait = (ms) => new Promise((r) => setTimeout(r, ms));

/* ---------- Page source ---------- */
let url = rest[0], server;
if (!/^https?:/.test(url)) {
  const [path, query = ''] = url.split('?'), file = resolve(path), root = dirname(file);
  if (!existsSync(file)) { console.error('Not found: ' + file); process.exit(2); }
  const types = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.json': 'application/json', '.woff2': 'font/woff2', '.glb': 'model/gltf-binary' };
  server = createServer((q, r) => {
    if (q.url === '/favicon.ico') { r.writeHead(204); return r.end(); }      // browsers ask for it by themselves
    const p = resolve(root, '.' + decodeURIComponent(new URL(q.url, 'http://x').pathname));
    if ((p !== root && !p.startsWith(root + sep)) || !existsSync(p) || statSync(p).isDirectory()) { r.writeHead(404); return r.end(); }
    r.writeHead(200, { 'content-type': types[extname(p)] || 'application/octet-stream' }); r.end(readFileSync(p));
  });
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  url = `http://127.0.0.1:${server.address().port}/${encodeURIComponent(basename(file))}${query && '?' + query}`;
}

/* ---------- Browser over the DevTools protocol ---------- */
const env = process.env, browser = [env.CHROME_PATH,
  ...[env.PROGRAMFILES, env['PROGRAMFILES(X86)'], env.LOCALAPPDATA].filter(Boolean).flatMap((d) => [join(d, 'Google/Chrome/Application/chrome.exe'), join(d, 'Microsoft/Edge/Application/msedge.exe')]),
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
  '/usr/bin/google-chrome', '/usr/bin/google-chrome-stable', '/usr/bin/chromium', '/usr/bin/chromium-browser', '/usr/bin/microsoft-edge'].find((p) => p && existsSync(p));
if (!browser) { console.error('No Chrome, Edge or Chromium found. Set CHROME_PATH. Mark every browser check UNVERIFIED.'); process.exit(3); }
const profile = mkdtempSync(join(tmpdir(), 'site-qa-'));
const child = spawn(browser, ['--headless=new', '--remote-debugging-port=0', '--user-data-dir=' + profile, '--no-first-run', '--no-default-browser-check', '--hide-scrollbars', '--mute-audio', '--disable-extensions', 'about:blank'], { stdio: 'ignore' });
const portFile = join(profile, 'DevToolsActivePort');
for (let i = 0; i < 100 && !existsSync(portFile); i++) await wait(100);
await wait(150);
const port = readFileSync(portFile, 'utf8').split('\n')[0];
const page = (await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()).find((t) => t.type === 'page');
const ws = new WebSocket(page.webSocketDebuggerUrl); await new Promise((r, j) => { ws.onopen = r; ws.onerror = j; });
let id = 0; const pending = new Map(), problems = new Set(); let onLoad = () => {};
ws.onmessage = ({ data }) => {
  const m = JSON.parse(data);
  if (m.id) { const p = pending.get(m.id); pending.delete(m.id); m.error ? p.j(Error(m.error.message)) : p.r(m.result); return; }
  if (m.method === 'Page.loadEventFired') onLoad();
  if (m.method === 'Runtime.exceptionThrown') problems.add('exception: ' + (m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text).slice(0, 300));
  if (m.method === 'Runtime.consoleAPICalled' && ['error', 'warning'].includes(m.params.type)) problems.add(`console ${m.params.type}: ` + m.params.args.map((a) => a.value ?? a.description ?? '').join(' ').slice(0, 300));
  if (m.method === 'Log.entryAdded' && m.params.entry.level === 'error') problems.add('browser: ' + m.params.entry.text.slice(0, 200) + ' ' + (m.params.entry.url || '').slice(0, 120));
};
const send = (method, params = {}) => new Promise((r, j) => { pending.set(++id, { r, j }); ws.send(JSON.stringify({ id, method, params })); });
const run = async (fn, ...a) => { const r = await send('Runtime.evaluate', { expression: `(${fn})(...${JSON.stringify(a)})`, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw Error(r.exceptionDetails.exception?.description || 'evaluate failed'); return r.result.value; };
const shoot = async (format = 'png') => Buffer.from((await send('Page.captureScreenshot', format === 'webp' ? { format, quality: 82 } : { format })).data, 'base64');
const open = async ({ w, h }, { reduced = false, js = true } = {}) => {
  await send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: w < 600 });
  await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: reduced ? 'reduce' : 'no-preference' }] });
  await send('Emulation.setScriptExecutionDisabled', { value: !js });
  const loaded = new Promise((r) => { onLoad = r; }); await send('Page.navigate', { url }); await Promise.race([loaded, wait(20000)]);
  await run(() => document.fonts.ready.then(() => 1)); await wait(opt.shot ? 500 : 1200);
  lcp = opt.shot || !js ? 0 : await run(() => new Promise((r) => { try { const o = new PerformanceObserver((q) => { r(q.getEntries().at(-1)?.startTime); o.disconnect(); }); o.observe({ type: 'largest-contentful-paint', buffered: true }); setTimeout(() => r(0), 300); } catch { r(0); } }));   // before any scrolling
};
let lcp = 0;
const go = async (y) => { await run((v) => { document.documentElement.style.scrollBehavior = 'auto'; scrollTo(0, v); }, y); await wait(settle); await run(() => document.getAnimations().forEach((a) => { if (a.effect?.getTiming().iterations === Infinity && a.timeline === document.timeline) { a.pause(); a.currentTime = 0; } })); };   // endless loops are parked so two passes can be compared

/* ---------- PNG pixels, so contrast is measured on what is really painted (photo, video, canvas) ---------- */
function decode(buf) {
  let p = 8, w, h, ch, idat = [];
  while (p < buf.length) { const n = buf.readUInt32BE(p), t = buf.toString('latin1', p + 4, p + 8), d = buf.subarray(p + 8, p + 8 + n); if (t === 'IHDR') { w = d.readUInt32BE(0); h = d.readUInt32BE(4); ch = d[9] === 6 ? 4 : 3; } if (t === 'IDAT') idat.push(d); p += 12 + n; }
  const raw = inflateSync(Buffer.concat(idat)), s = w * ch, px = Buffer.alloc(s * h);
  for (let y = 0; y < h; y++) { const f = raw[y * (s + 1)]; for (let x = 0; x < s; x++) {
    const v = raw[y * (s + 1) + 1 + x], a = x >= ch ? px[y * s + x - ch] : 0, b = y ? px[(y - 1) * s + x] : 0, c = x >= ch && y ? px[(y - 1) * s + x - ch] : 0;
    const q = a + b - c, A = Math.abs(q - a), B = Math.abs(q - b), C = Math.abs(q - c);
    px[y * s + x] = v + (f === 1 ? a : f === 2 ? b : f === 3 ? (a + b) >> 1 : f === 4 ? (A <= B && A <= C ? a : B <= C ? b : c) : 0); } }
  return { w, h, at: (x, y) => { const i = (Math.min(h - 1, Math.max(0, y | 0)) * w + Math.min(w - 1, Math.max(0, x | 0))) * ch; return [px[i], px[i + 1], px[i + 2]]; } };
}
const lum = (c) => { const [r, g, b] = c.map((v) => { v /= 255; return v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }); return .2126 * r + .7152 * g + .0722 * b; };
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + .05) / (y + .05); };

/* ---------- Functions that run inside the page ---------- */
const inPageText = () => {                            // every visible text line in the viewport, with its real opacity
  const cv = document.createElement('canvas').getContext('2d', { willReadFrequently: true }), list = [], seen = new Set();
  const rgb = (c) => { cv.clearRect(0, 0, 1, 1); cv.fillStyle = c; cv.fillRect(0, 0, 1, 1); return [...cv.getImageData(0, 0, 1, 1).data]; };
  const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walk.nextNode()) {
    const t = walk.currentNode, el = t.parentElement; if (!t.data.trim() || !el || el.closest('script,style,noscript,[hidden]') || seen.has(el)) continue; seen.add(el); if ((el.checkVisibility && !el.checkVisibility()) || (el.offsetWidth <= 1 && el.offsetHeight <= 1)) continue;      // inside a closed <details>, or screen-reader-only text
    const s = getComputedStyle(el); if (s.visibility !== 'visible' || s.display === 'none') continue;
    let o = 1, masked = false; for (let e = el; e; e = e.parentElement) { const q = getComputedStyle(e); o *= +q.opacity; if (q.maskImage && q.maskImage !== 'none') masked = true; }
    const r = document.createRange(); r.selectNodeContents(t);
    for (const b of [...r.getClientRects()].slice(0, 3)) {
      if (b.width < 3 || b.height < 3 || b.top < 0 || b.left < 0 || b.bottom > innerHeight || b.right > innerWidth) continue;
      const mid = document.elementsFromPoint(b.x + b.width / 2, b.y + b.height / 2), k = mid.findIndex((e) => e === el || el.contains(e) || e.contains(el));
      if (k > 0 && getComputedStyle(mid[0]).backgroundColor !== 'rgba(0, 0, 0, 0)') continue;      // covered by something else
      const pinned = (e) => { for (; e; e = e.parentElement) if (/fixed|sticky/.test(getComputedStyle(e).position)) return e; };
      if ([b.y + 1, b.bottom - 1].some((y) => { const top = document.elementsFromPoint(b.x + b.width / 2, y)[0], bar = top && pinned(top); return bar && !bar.contains(el) && getComputedStyle(bar).backgroundColor !== 'rgba(0, 0, 0, 0)'; })) continue;      // half under a pinned bar, only while scrolling
      const c = rgb(s.color), fs = parseFloat(s.fontSize);
      list.push({ text: t.data.trim().replace(/\s+/g, ' ').slice(0, 48), tag: el.tagName.toLowerCase(), box: [b.x, b.y, b.width, b.height], color: c.slice(0, 3), alpha: c[3] / 255 * o, o: +o.toFixed(3), masked: masked || !c[3], large: fs >= 24 || (fs >= 18.66 && +s.fontWeight >= 700), off: !!el.closest(':disabled,[aria-disabled=true],[inert]') });
    }
  }
  return list;
};
const inPageAudit = () => {
  const vis = (e) => { const r = e.getBoundingClientRect(), s = getComputedStyle(e); return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && s.display !== 'none'; };
  const name = (e) => (e.getAttribute('aria-label') || (e.getAttribute('aria-labelledby') || '').split(' ').map((i) => document.getElementById(i)?.textContent || '').join('') || [...(e.labels || [])].map((l) => l.textContent).join('') || e.textContent || e.title || [...e.querySelectorAll('img')].map((i) => i.alt).join('') || (e.type === 'submit' ? e.value : '') || '').trim();
  const tell = (e) => e.outerHTML.replace(/data:[^"')]+/g, 'data:…').replace(/\s+/g, ' ').slice(0, 110), f = [], all = (q) => [...document.querySelectorAll(q)];
  if (!document.documentElement.lang) f.push('No lang attribute on <html>');
  if (!document.title.trim()) f.push('No page title');
  if (!document.querySelector('meta[name=viewport]')) f.push('No viewport meta tag');
  if (all('h1').length !== 1) f.push(`${all('h1').length} h1 elements (expected 1)`);
  let prev = 0; all('h1,h2,h3,h4,h5,h6').filter(vis).forEach((h) => { const n = +h.tagName[1]; if (prev && n > prev + 1) f.push(`Heading jumps h${prev} to h${n}: ${h.textContent.trim().slice(0, 50)}`); prev = n; });
  all('img:not([alt])').forEach((e) => f.push('Image without alt: ' + tell(e)));
  all('a[href],button,input:not([type=hidden]),select,textarea,[role=button]').filter(vis).forEach((e) => {
    if (!name(e)) f.push('Control without a name: ' + tell(e));
    const r = e.getBoundingClientRect(), inText = e.tagName === 'A' && getComputedStyle(e).display === 'inline' && e.closest('p,li,dd');
    if ((r.width < 24 || r.height < 24) && !inText && !e.closest('label')) f.push(`Target ${r.width | 0}×${r.height | 0} px, under 24: ` + tell(e));
  });
  const ids = all('[id]').map((e) => e.id); [...new Set(ids.filter((x, i) => ids.indexOf(x) !== i))].forEach((x) => f.push('Duplicate id: ' + x));
  all('a[href^="#"]').forEach((a) => { const t = a.getAttribute('href').slice(1); if (t && !document.getElementById(t)) f.push('Broken anchor: #' + t); });
  all('img').forEach((i) => { if (i.complete && !i.naturalWidth && i.getAttribute('src')) f.push('Image failed to load: ' + tell(i)); });
  if (/lorem ipsum|dolor sit amet/i.test(document.body.innerText)) f.push('Lorem ipsum on the page');
  const fonts = {}; all('h1,h2,h3,p,li,button,a').filter(vis).slice(0, 300).forEach((e) => { const own = [...e.childNodes].filter((n) => n.nodeType === 3).map((n) => n.data).join('').trim(); if (!own) return; const k = getComputedStyle(e).fontFamily.split(',')[0].replace(/"/g, ''); (fonts[k] ||= new Set()).add(getComputedStyle(e).fontWeight + '|' + own.slice(0, 40)); });      // ask for the weight and the letters really used: a Bangla-only bold font has no regular Latin
  const missing = Object.keys(fonts).filter((k) => !/^(system-ui|sans-serif|serif|monospace|-apple-system)$/.test(k) && [...fonts[k]].some((v) => { const [w, x] = v.split(/\|(.*)/s); return !document.fonts.check(`${w} 16px "${k}"`, x || 'a'); }));
  if (missing.length) f.push('Fonts named but not loaded: ' + missing.join(', '));
  return { findings: f, fonts, words: document.body.innerText.trim().split(/\s+/).length };
};
const inPagePose = () => [...document.querySelectorAll('h1,h2,h3,p,a,button,img,li,dt,dd,summary,canvas')].map((e) => { const r = e.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight || !r.width) return null; let o = 1; for (let x = e; x; x = x.parentElement) o *= +getComputedStyle(x).opacity; return [e.tagName + ':' + (e.id || e.textContent.trim().slice(0, 30)), Math.round(r.x), Math.round(r.y), +o.toFixed(2)]; });

/* ---------- Run ---------- */
const report = { url: rest[0], when: new Date().toISOString(), browser: basename(browser), checks: [] }, add = (check, result, detail = []) => report.checks.push({ check, result, detail: [].concat(detail) });
try {
  await Promise.all(['Page', 'Runtime', 'Log'].map((d) => send(d + '.enable')));
  if (opt.shot) {                                     // --each a,b,c fills {} in the URL and the file name, in one browser
    const base = url;
    for (const n of (opt.each || '').split(',')) { url = base.replaceAll('{}', n).replaceAll('%7B%7D', n); const f = opt.shot.replaceAll('{}', n); await open(size(opt.size || '1600x900')); mkdirSync(dirname(resolve(f)), { recursive: true }); writeFileSync(f, await shoot(f.endsWith('.webp') ? 'webp' : 'png')); console.log('saved ' + f); }
  }
  else {
    mkdirSync(out, { recursive: true });
    for (const s of sizes) {
      const tag = `${s.w}px`; problems.clear(); await open(s); const firstPaint = lcp;
      if (opt.ready) { let ok = false; for (let i = 0; i < 75 && !(ok = !!await run((q) => (0, eval)(q), opt.ready)); i++) await wait(200); if (!ok) add(`${tag} --ready was never true: a late scene was NOT tested`, 'fail', [opt.ready]); }
      const max = await run(() => document.documentElement.scrollHeight - innerHeight);
      const spots = [...stops.map((f) => ({ y: Math.round(max * f), n: String(Math.round(f * 100)).padStart(3, '0') })),
        ...await run((q) => q.map((x) => { const e = document.querySelector(x); return e && { y: Math.round(e.getBoundingClientRect().top + scrollY), n: x.replace(/\W/g, '') }; }).filter(Boolean), (opt.at || '').split(',').filter(Boolean))].sort((a, b) => a.y - b.y);
      const down = {}, low = new Map();
      if (opt.only !== 'shots') { await go(0); await run(() => { window.__qaStart = [...document.querySelectorAll('body *')].filter((e) => e.tagName !== 'IMG' && !e.closest('svg') && e.getBoundingClientRect().top > innerHeight).map((e) => { const s = getComputedStyle(e); return [e, +s.opacity, s.transform, s.translate, s.clipPath]; }); }); }
      for (const p of spots) {
        await go(p.y); writeFileSync(join(out, `${s.w}-${p.n}.png`), await shoot()); if (opt.only === 'shots') continue;
        down[p.n] = await run(inPagePose);
        const text = await run(inPageText);
        await run(() => { const e = document.createElement('style'); e.id = 'qa-clear'; e.textContent = '*,*::before,*::after{color:transparent!important;-webkit-text-fill-color:transparent!important;text-shadow:none!important;text-decoration-color:transparent!important;transition:none!important}'; document.head.append(e); });
        await wait(60); const img = decode(await shoot()); await run(() => document.getElementById('qa-clear').remove());
        for (const t of text) {
          if (t.o < .9 || t.off) continue;            // mid-fade or disabled text is not a resting state
          const [x, y, w, h] = t.box, rs = [];
          for (let i = 0; i < 24; i++) for (let j = 0; j < 5; j++) { const bg = img.at(x + w * (i + .5) / 24, y + h * (j + .5) / 5); rs.push(ratio(t.color.map((c, k) => c * t.alpha + bg[k] * (1 - t.alpha)), bg)); }
          rs.sort((a, b) => a - b); const worst = rs[Math.floor(rs.length * .1)], need = t.large ? 3 : 4.5;
          if (worst < need) { const k = t.tag + ':' + t.text; if (!low.has(k) || low.get(k).worst > worst) low.set(k, { worst, masked: t.masked, line: `${worst.toFixed(2)}:1 (needs ${need}) at ${p.n}: <${t.tag}> ${t.text}` }); }
        }
      }
      if (opt.only === 'shots') continue;
      const drift = [];
      for (const p of [...spots].reverse()) {
        await go(p.y); const up = await run(inPagePose), was = down[p.n];
        up.forEach((u, i) => { const d = was[i]; if (!u !== !d) drift.push(`${p.n}: ${(u || d)[0]} appears in one direction only`); else if (u && (Math.abs(u[1] - d[1]) > 3 || Math.abs(u[2] - d[2]) > 3 || Math.abs(u[3] - d[3]) > .05)) drift.push(`${p.n}: ${u[0]} moved ${d.slice(1)} to ${u.slice(1)}`); });
        if (p === spots[Math.floor(spots.length / 2)]) writeFileSync(join(out, `${s.w}-${p.n}-up.png`), await shoot());
      }
      await go(0);
      const once = await run(() => window.__qaStart.filter(([e, o, t, l, c]) => { if (!e.isConnected || e.getBoundingClientRect().top <= innerHeight) return false; const s = getComputedStyle(e); return Math.abs(+s.opacity - o) > .1 || s.transform !== t || s.translate !== l || s.clipPath !== c; }).filter(([e]) => { let o = 1; for (let x = e; x; x = x.parentElement) o *= +getComputedStyle(x).opacity; return o > .1 && getComputedStyle(e).visibility === 'visible'; }).map(([e]) => `<${e.tagName.toLowerCase()}> ${(e.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 40)}`));
      add(`${tag} scroll animations reset, so they play again`, once.length ? 'fail' : 'pass', once.slice(0, 12));
      add(`${tag} same layout scrolling down and back up`, drift.length ? 'fail' : 'pass', drift.slice(0, 12));
      const lines = (m) => [...low.values()].filter((x) => x.masked === m).sort((a, b) => a.worst - b.worst).slice(0, 20).map((x) => x.line);
      add(`${tag} contrast measured on painted pixels`, lines(false).length ? 'fail' : 'pass', lines(false));
      if (lines(true).length) add(`${tag} low contrast under a CSS mask, or transparent text painted elsewhere: fine at a faded edge, wrong at rest. Look at the picture`, 'info', lines(true));
      const wide = await run(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      add(`${tag} no sideways scrolling`, wide > 0 ? 'fail' : 'pass', wide > 0 ? `${wide} px too wide` : []);
      const a = await run(inPageAudit); add(`${tag} structure, names, targets, fonts`, a.findings.length ? 'fail' : 'pass', a.findings.slice(0, 25)); report.fonts = a.fonts; report.words = a.words;
      add(`${tag} no console errors`, problems.size ? 'fail' : 'pass', [...problems].slice(0, 10));
      await go(0);
      const perf = await run(async (dist) => { const t = []; let l = performance.now(), n = 0; await new Promise((r) => { const f = () => { const x = performance.now(); t.push(x - l); l = x; scrollTo(0, dist * n / 90); ++n < 90 ? requestAnimationFrame(f) : r(); }; requestAnimationFrame(f); }); t.sort((x, y) => x - y);
        const get = (type) => new Promise((r) => { try { const o = new PerformanceObserver((q) => { r(q.getEntries()); o.disconnect(); }); o.observe({ type, buffered: true }); setTimeout(() => r([]), 300); } catch { r([]); } });
        const cls = (await get('layout-shift')).filter((e) => !e.hadRecentInput).reduce((q, e) => q + e.value, 0); return { median: t[45], p95: t[85], cls }; }, max);
      add(`${tag} lab numbers from this computer, not field data`, 'info', `frame ${perf.median.toFixed(1)} ms median, ${perf.p95.toFixed(1)} ms p95 while scrolling · LCP ${firstPaint ? Math.round(firstPaint) + ' ms' : 'n/a'} · CLS ${perf.cls.toFixed(3)}`);
    }
    if (opt.only !== 'shots') {
      const s = sizes.at(-1), text = () => run(async () => { const bad = []; for (const h of document.querySelectorAll('h1,h2,h3')) { if (!h.getClientRects().length) continue; h.scrollIntoView({ block: 'center', behavior: 'instant' }); await new Promise((r) => setTimeout(r, 350)); let o = 1; for (let e = h; e; e = e.parentElement) o *= +getComputedStyle(e).opacity; if (o < .9) bad.push(`opacity ${o.toFixed(2)}: ${h.textContent.trim().slice(0, 50)}`); } return { bad, moving: document.getAnimations().filter((a) => a.playState === 'running' && a.effect?.getTiming().iterations === Infinity).length, words: document.body.innerText.trim().split(/\s+/).length }; });
      await open(s, { reduced: true }); let r = await text(); writeFileSync(join(out, 'reduced-motion.png'), await shoot());
      add('Reduced motion: every heading readable, nothing looping', r.bad.length || r.moving ? 'fail' : 'pass', [...r.bad, ...(r.moving ? [r.moving + ' endless animations still running'] : [])]);
      await open(s, { js: false }); await wait(300);
      const nojs = await run(() => ({ words: document.body.innerText.trim().split(/\s+/).length, dim: [...document.querySelectorAll('h1,h2,h3')].filter((h) => { let o = 1; for (let e = h; e; e = e.parentElement) o *= +getComputedStyle(e).opacity; return h.getClientRects().length && o < .5; }).map((h) => h.textContent.trim().slice(0, 50)) }));
      writeFileSync(join(out, 'no-javascript.png'), await shoot());
      add('No JavaScript: content still there', nojs.words < report.words * .7 || nojs.dim.length ? 'fail' : 'pass', [`${nojs.words} of ${report.words} words`, ...nojs.dim.map((x) => 'hidden: ' + x)]);
    }
    if (opt.only !== 'shots') writeFileSync(join(out, 'report.json'), JSON.stringify(report, null, 2));
    for (const c of report.checks) { console.log(c.result.toUpperCase().padEnd(5), c.check); c.detail.forEach((d) => console.log('        ' + d)); }
    console.log(`\nScreenshots${opt.only === 'shots' ? '' : ' and report.json'}: ${out}\nNow look at every screenshot. Numbers cannot tell you whether it is any good.`);
    if (report.checks.some((c) => c.result === 'fail')) process.exitCode = 2;
  }
} catch (e) { console.error('QA stopped: ' + e.message + '\nAnything not listed above is UNVERIFIED.'); process.exitCode = 1; }
finally { ws.close(); const gone = new Promise((r) => child.once('exit', r)); child.kill(); server?.close(); server?.closeAllConnections?.(); await Promise.race([gone, wait(3000)]); await wait(300); try { rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 300 }); } catch { /* the browser still holds a file; the temp folder is harmless */ } }
process.exit(process.exitCode ?? 0); // a browser socket must not keep a finished check open
