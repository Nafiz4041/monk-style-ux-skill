import { FRAMES, MONTHS, positionAt, sample, clock, waterAt, clamp, lerp } from './timeline.mjs';
import { quote, phoneProblem, taka, CABIN_NAME, MAX_GUESTS } from './booking.mjs';
import { createWorld } from './world.mjs';

const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const root = document.documentElement, canvas = $('#world');
const reduced = matchMedia('(prefers-reduced-motion: reduce)'), phone = matchMedia('(max-width: 760px)');
const selected = new Set();
const shot = new URLSearchParams(location.search).get('shot');
let world = null, manualMonth = 0, still = reduced.matches;

/* ---------- Choices: one Set, shown in three places (labels, story list, form) ---------- */
let guests = 2;
function paintChoices() {
  const q = quote(selected, guests);
  $$('[data-cabin]').forEach((el) => { const on = selected.has(el.dataset.cabin); el.matches('input') ? el.checked = on : el.setAttribute('aria-pressed', on); });
  $('#guests').textContent = guests;
  $('#less').disabled = guests <= 1; $('#more').disabled = guests >= MAX_GUESTS;
  $('#total').textContent = selected.size ? taka(q.total) : '৳0';
  $('#picked').textContent = selected.size ? [...selected].map((id) => CABIN_NAME[id]).join(', ') : 'No cabin chosen yet';
  $('#go-form').textContent = selected.size ? `Request ${selected.size === 1 ? CABIN_NAME[[...selected][0]] : selected.size + ' cabins'}` : 'Request dates';
  if ($('#cabin-error').textContent) $('#cabin-error').textContent = q.problem;
  wake();
}
const toggle = (id) => { selected.has(id) ? selected.delete(id) : selected.add(id); paintChoices(); };
$$('button[data-cabin]').forEach((b) => b.addEventListener('click', () => toggle(b.dataset.cabin)));
$$('input[data-cabin]').forEach((b) => b.addEventListener('change', () => toggle(b.dataset.cabin)));
$('#less').addEventListener('click', () => { guests = Math.max(1, guests - 1); paintChoices(); });
$('#more').addEventListener('click', () => { guests = Math.min(MAX_GUESTS, guests + 1); paintChoices(); });

$('#form').addEventListener('submit', (e) => {
  e.preventDefault();
  const name = $('#name'), tel = $('#phone'), q = quote(selected, guests);
  const errors = [['#cabin-error', q.problem, $('input[data-cabin]')], ['#name-error', name.value.trim() ? '' : 'Enter your name.', name], ['#phone-error', phoneProblem(tel.value), tel]];
  errors.forEach(([id, msg, field]) => { $(id).textContent = msg; if (field !== $('input[data-cabin]')) field.setAttribute('aria-invalid', !!msg); });
  const first = errors.find(([, msg]) => msg);
  if (first) { $('#done').hidden = true; first[2].focus(); return; }
  $('#done').hidden = false;
  $('#done-text').textContent = `${name.value.trim()}, ${$('#picked').textContent} for ${guests} ${guests === 1 ? 'guest' : 'guests'} in ${$('#when').value}, ${taka(q.total)} in total.`;
  $('#done').focus();
});

/* ---------- Scroll: the only clock ---------- */
const chapters = $$('[data-chapter]'), seasonEl = $('#season'), cover = $('#practical'), closing = $('#again');
const pins = chapters.map((c) => $('.pin', c)), links = $$('#rail a'), slider = $('#month');
let view = innerHeight, tops = [], end = 0, closingTop = 0, coverTop = 0, seasonRange = [0, 1];
function measure() {
  view = canvas.clientHeight || innerHeight;
  const y = scrollY; tops = chapters.map((c) => c.getBoundingClientRect().top + y);
  coverTop = cover.getBoundingClientRect().top + y; closingTop = closing.getBoundingClientRect().top + y; end = Math.max(tops.at(-1) + 1, coverTop - view);
  seasonRange = [tops.at(-1), end];
  world?.resize(canvas.clientWidth, view, devicePixelRatio); wake();
}
const monthAt = (y) => clamp((y - seasonRange[0]) / (seasonRange[1] - seasonRange[0]) * 1.08) * 11;
function target() {
  const y = scrollY;
  if (y >= coverTop - 2 && closingTop - y < view * 2.5) return { p: FRAMES.length - 1, month: 0 };    // cut to second dawn while the page covers the canvas
  let p = positionAt(y, tops, view, end); if (reduced.matches) p = Math.round(p);
  return { p, month: reduced.matches ? manualMonth : monthAt(y) };
}
const seasonLine = (m) => {
  const l = waterAt(m);
  return l > .85 ? 'High water. Open sea to the hills, warm enough to swim.' : l > .5 ? (m > 9 ? 'The rivers fill and the sea comes back.' : 'The water starts to go. Clear skies, long evenings.')
    : l > .12 ? (m > 8 ? 'Still low. Fishermen wait for the hills to send rain.' : 'Fields surface. We keep to the deep channel.') : 'Rice and mustard where you swam in July.';
};
slider.addEventListener('input', () => {              // the slider moves the page, so scroll stays the single source of truth
  manualMonth = +slider.value;
  if (!reduced.matches) scrollTo({ top: seasonRange[0] + (seasonRange[1] - seasonRange[0]) * Math.min(1, manualMonth / 11 / 1.08), behavior: 'instant' });
  wake();
});

slider.addEventListener('change', () => {             // a month the boat sails is carried into the form
  const o = [...$('#when').options].find((x) => x.value === MONTHS[+slider.value]); if (o) $('#when').value = o.value;
});

/* ---------- Frame loop ---------- */
const now = { p: 0, month: 0, t: 14 }; let raf = 0, last = 0, settled = false, inView = true, lastLabel = '';
function wake() { if (!raf && world && !shot && !document.hidden) { last = 0; raf = requestAnimationFrame(frame); } }
function dom() {
  const s = sample(now.p), i = Math.min(FRAMES.length - 2, Math.round(now.p));
  chapters.forEach((c, k) => {
    const r = c.getBoundingClientRect(), enter = clamp((view - r.top) / view), leave = clamp(1 - (view - r.bottom) / view);
    pins[k].style.setProperty('--o', reduced.matches ? 1 : (k ? clamp((enter - .55) / .4) : 1) * clamp((leave - .45) / .5));
  });
  const inSeason = now.p > 5.5;
  root.dataset.chapter = FRAMES[i].id;
  const label = inSeason ? MONTHS[Math.round(now.month)] : clock(s.time);
  if (label !== lastLabel) {
    lastLabel = label; $('#clock').textContent = label;
    if (inSeason) { const m = Math.round(now.month); $('#season-line').textContent = seasonLine(m); if (document.activeElement !== slider || !reduced.matches) slider.value = m; slider.setAttribute('aria-valuetext', `${MONTHS[m]}. ${seasonLine(m)}`); }
  }
  links.forEach((a, k) => a.toggleAttribute('aria-current', k === i));
  $('#rail').style.setProperty('--p', clamp(now.p / (FRAMES.length - 2)));
  const show = !phone.matches && s.roof > .8;
  $('#labels').classList.toggle('on', show); $('#labels').inert = !show;
  if (show) $$('#labels button').forEach((b) => { const [x, y] = world.anchor(b.dataset.cabin); b.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,-50%)`; });
}
function frame(ts) {
  raf = 0; const dt = last ? ts - last : 16; last = ts;
  const goal = target(), k = reduced.matches || Math.abs(goal.p - now.p) > 1.6 ? 1 : 1 - Math.exp(-Math.min(dt, 80) * .0085);
  now.p = lerp(now.p, goal.p, k); now.month = lerp(now.month, goal.month, k);
  if (Math.abs(goal.p - now.p) < 1e-4) now.p = goal.p; if (Math.abs(goal.month - now.month) < 1e-3) now.month = goal.month;
  settled = now.p === goal.p && now.month === goal.month;
  if (!still) now.t += Math.min(dt, 50) / 1000;
  world.render({ position: now.p, month: now.month, time: now.t, selected, still });
  dom(); if (!still) world.govern(dt);
  if (!root.classList.contains('gl')) { root.classList.add('gl'); }
  if (inView && (!still || !settled) && !document.hidden) raf = requestAnimationFrame(frame);
}
new IntersectionObserver((es) => { es.forEach((e) => e.target.dataset.on = e.isIntersecting); inView = [$('#story'), closing].some((el) => el.dataset.on === 'true'); if (inView) wake(); }).observe($('#story'));
const ioClose = new IntersectionObserver((es) => { closing.dataset.on = es[0].isIntersecting; inView = [$('#story'), closing].some((el) => el.dataset.on === 'true'); if (inView) wake(); }, { rootMargin: '60% 0px' }); ioClose.observe(closing);
addEventListener('scroll', wake, { passive: true }); addEventListener('resize', measure); document.addEventListener('visibilitychange', wake);
document.fonts?.ready.then(measure); new ResizeObserver(measure).observe($('main'));

/* ---------- Pause: moving water never stops by itself, so the visitor can stop it ---------- */
const pause = $('#pause');
const paintPause = () => { pause.textContent = still ? 'Play water' : 'Pause water'; };
pause.addEventListener('click', () => { still = !still; paintPause(); wake(); });
reduced.addEventListener('change', () => { still = reduced.matches; paintPause(); measure(); });

/* ---------- Start. If WebGL is missing or fails, the rendered stills already on the page remain ---------- */
function fail() { cancelAnimationFrame(raf); raf = 0; world = null; root.classList.remove('gl'); root.classList.add('no-gl'); }
async function start() {
  // Paint the page and its still FIRST. Building the scene and compiling shaders can take seconds on a cold start.
  if (!shot) {
    await Promise.race([$('#dawn .still').decode().catch(() => {}), new Promise((r) => setTimeout(r, 1500))]);
    await new Promise((r) => { const go = () => setTimeout(r, 0); document.hidden ? go() : requestAnimationFrame(() => requestAnimationFrame(go)); });
  }
  const made = createWorld(canvas, { small: phone.matches });
  canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); fail(); });
  if (!shot) await Promise.race([made.ready(), new Promise((r) => setTimeout(r, 6000))]);
  if (made.renderer.getContext().isContextLost()) throw new Error('context lost while starting');
  world = made;
  if (shot) {                                         // ?shot=rain renders one clean still (posters, cards, social image)
    root.classList.add('shot', 'gl'); const sel = CABIN_NAME[shot], k = FRAMES.findIndex((f) => f.id === (sel ? 'cabins' : shot.split('-')[0]));
    const view1 = () => { world.resize(innerWidth, innerHeight, 1); world.render({ position: Math.max(0, k), month: shot === 'season-low' ? 7 : 0, time: 14, selected, still: true, shift: sel ? 'cabin:' + shot : null }); };
    view1(); addEventListener('resize', view1);
  } else measure();
}
measure(); paintPause(); paintChoices();
start().catch((err) => { console.warn('3D unavailable, using stills:', err.message); fail(); });
// Exact, repeatable poses for tests: compare a frame on the way down with the same frame on the way up.
window.__world = { pose: (y) => { const p = positionAt(y, tops, view, end); return { p, ...sample(p), month: monthAt(y) }; }, now, get scale() { return world?.scale; }, info: () => world?.info(), get still() { return still; } };
