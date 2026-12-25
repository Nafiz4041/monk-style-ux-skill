// The whole film as data. The scene is a PURE FUNCTION of (position, month):
// same input, same picture, whichever way the visitor scrolled to get there.
// No DOM and no Three.js here, so Node can test it.

export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const smooth = (t) => { const x = clamp(t); return x * x * (3 - 2 * x); };

const hex = (h) => {                       // sRGB hex to linear RGB
  const n = parseInt(h.slice(1), 16);
  return [n >> 16 & 255, n >> 8 & 255, n & 255]
    .map((c) => { c /= 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; });
};

// One row per chapter. Every row has every key: a missing key is a bug, not a default.
export const FRAMES = [
  { id: 'dawn', time: 340,
    cam: [21, 3.4, 38], look: [0, 3.1, 0], fov: 27,
    top: hex('#5b9cc4'), horizon: hex('#ffd9bd'), fog: hex('#f6cfb4'), fogD: 0.0058,
    sunDir: [0.62, 0.1, -0.78], sun: hex('#ffab6b'), sunI: 2.8, glow: 0.85, cloud: 0.5,
    sky: hex('#a9bccb'), ground: hex('#8f8672'), hemi: 1.9, moonI: 0,
    deep: hex('#4d7a80'), chop: 0.35, lamp: 0.55, roof: 0, rain: 0, stars: 0, mist: 0.8, birds: 0.5, exposure: 1.1 },
  { id: 'morning', time: 540,
    cam: [18.5, 3.3, 11.5], look: [3.2, 2.5, 0], fov: 32,
    top: hex('#2f8fce'), horizon: hex('#e2f3f1'), fog: hex('#cfe8e8'), fogD: 0.0036,
    sunDir: [0.62, 0.55, 0.5], sun: hex('#fff0d2'), sunI: 3.4, glow: 0.3, cloud: 0.55,
    sky: hex('#bfe0ec'), ground: hex('#7d9a84'), hemi: 1.9, moonI: 0,
    deep: hex('#1f5f5a'), chop: 0.55, lamp: 0, roof: 0, rain: 0, stars: 0, mist: 0.12, birds: 0.7, exposure: 1.0 },
  { id: 'cabins', time: 780,
    cam: [11.5, 20, 21], look: [0.4, 1.4, -2.2], fov: 35,
    top: hex('#2f7fb4'), horizon: hex('#cfe6e4'), fog: hex('#bfdcda'), fogD: 0.0030,
    sunDir: [0.22, 0.9, 0.42], sun: hex('#fff7e6'), sunI: 3.3, glow: 0.1, cloud: 0.5,
    sky: hex('#cfe9f2'), ground: hex('#7a8f79'), hemi: 1.6, moonI: 0,
    deep: hex('#1c6a62'), chop: 0.4, lamp: 0, roof: 1, rain: 0, stars: 0, mist: 0, birds: 0, exposure: 0.98 },
  { id: 'rain', time: 970,
    cam: [-16.5, 2.5, 13], look: [-1.2, 2.7, 0], fov: 33,
    top: hex('#33434b'), horizon: hex('#7f9799'), fog: hex('#738b8e'), fogD: 0.0095,
    sunDir: [-0.4, 0.7, 0.45], sun: hex('#c9d6d8'), sunI: 0.7, glow: 0, cloud: 1,
    sky: hex('#9fb4b8'), ground: hex('#3f5148'), hemi: 1.5, moonI: 0,
    deep: hex('#2a4a48'), chop: 1, lamp: 0.55, roof: 0, rain: 1, stars: 0, mist: 0.45, birds: 0, exposure: 0.95 },
  { id: 'dusk', time: 1100,
    cam: [21, 1.9, 6.5], look: [-1, 3.3, -1.4], fov: 32,
    top: hex('#3f4a8f'), horizon: hex('#ff9d5c'), fog: hex('#ec8d62'), fogD: 0.0044,
    sunDir: [-0.975, 0.075, -0.1], sun: hex('#ff8a45'), sunI: 2.6, glow: 1, cloud: 0.6,
    sky: hex('#6d6fa3'), ground: hex('#a8604a'), hemi: 1.75, moonI: 0,
    deep: hex('#33334f'), chop: 0.4, lamp: 0.75, roof: 0, rain: 0, stars: 0.08, mist: 0.15, birds: 0.6, exposure: 1.0 },
  { id: 'night', time: 1290,
    cam: [9.5, 4.4, 24], look: [0.6, 3.3, 0], fov: 32,
    top: hex('#081229'), horizon: hex('#1f3554'), fog: hex('#182a43'), fogD: 0.0056,
    sunDir: [-0.96, -0.2, -0.2], sun: hex('#ff8a45'), sunI: 0, glow: 0, cloud: 0.15,
    sky: hex('#3d5a8c'), ground: hex('#26344f'), hemi: 1.1, moonI: 0.95,
    deep: hex('#0a1a2b'), chop: 0.2, lamp: 1.25, roof: 0, rain: 0, stars: 1, mist: 0.2, birds: 0, exposure: 1.1 },
  { id: 'season', time: 1980,              // noon, next month: the clock hides here
    cam: [37, 25, 50], look: [2, -1, -10], fov: 34,
    top: hex('#3b86b5'), horizon: hex('#d9e8e2'), fog: hex('#c8dedb'), fogD: 0.0026,
    sunDir: [0.5, 0.62, 0.55], sun: hex('#fff2d8'), sunI: 3.2, glow: 0.2, cloud: 0.5,
    sky: hex('#cbe6ee'), ground: hex('#7d8f66'), hemi: 1.45, moonI: 0,
    deep: hex('#1f625c'), chop: 0.4, lamp: 0, roof: 0, rain: 0, stars: 0, mist: 0, birds: 1, exposure: 1.0 },
  { id: 'again', time: 1780,
    cam: [-7.2, 5.35, 1.35], look: [12, 4.1, -2.4], fov: 42,
    top: hex('#5b98c0'), horizon: hex('#ffd2ad'), fog: hex('#f2cdb2'), fogD: 0.0060,
    sunDir: [0.96, 0.12, -0.22], sun: hex('#ffb880'), sunI: 2.8, glow: 1, cloud: 0.45,
    sky: hex('#b4c3d0'), ground: hex('#77705f'), hemi: 1.45, moonI: 0,
    deep: hex('#456467'), chop: 0.3, lamp: 0.3, roof: 0, rain: 0, stars: 0, mist: 0.6, birds: 0.8, exposure: 1.1 }
];

// Colours are stored linear but BLENDED on a perceptual curve. Blending linear light lets 5% of a bright
// sunset tint a whole night scene.
const COLOR = new Set(['top', 'horizon', 'fog', 'sun', 'sky', 'ground', 'deep']);
const mixColor = (a, b, t) => a.map((v, i) => lerp(v ** (1 / 2.4), b[i] ** (1 / 2.4), t) ** 2.4);
const mix = (a, b, t, k) => COLOR.has(k) ? mixColor(a, b, t) : Array.isArray(a) ? a.map((v, i) => lerp(v, b[i], t)) : lerp(a, b, t);

export function sample(position) {
  const p = clamp(position, 0, FRAMES.length - 1);
  const i = Math.min(Math.floor(p), FRAMES.length - 2);
  const t = smooth(p - i);
  const a = FRAMES[i], b = FRAMES[i + 1], out = { id: t < 0.5 ? a.id : b.id };
  for (const k of Object.keys(a)) if (k !== 'id') out[k] = mix(a[k], b[k], t, k);
  out.roof = smooth((out.roof - 0.12) / 0.8);           // fully shut before the rain is readable, fully open while choosing
  return out;
}

// Months run July (0) to June (11) so one scroll reads as "high water, then it leaves".
export const MONTHS = ['July', 'August', 'September', 'October', 'November', 'December',
  'January', 'February', 'March', 'April', 'May', 'June'];
// 1 = monsoon high water, 0 = lowest. Illustrative shape: floods May to September, falls from October.
const LEVEL = [1, 1, 0.92, 0.7, 0.42, 0.2, 0.06, 0, 0.04, 0.18, 0.55, 0.86];
export const waterAt = (month) => {
  const m = clamp(month, 0, 11), i = Math.min(Math.floor(m), 10);
  return lerp(LEVEL[i], LEVEL[i + 1], smooth(m - i));
};
export const HIGH = 0, LOW = -2.75;         // metres in the scene
export const waterY = (level) => lerp(LOW, HIGH, level);

export const clock = (minutes) => {
  const m = ((Math.round(minutes / 5) * 5) % 1440 + 1440) % 1440;
  return String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0');
};

// Scroll to position, as straight lines between knots. A chapter HOLDS while its text is being
// read (drifting a little, so the picture never freezes) and travels during the one viewport in
// which the next chapter slides in. tops = document offset of each chapter, end = end of the last hold.
export const DRIFT = 0.1;
export function positionAt(scroll, tops, view, end) {
  const last = tops.length - 1, xs = [], ys = [];
  tops.forEach((top, i) => {
    xs.push(i ? top : 0); ys.push(i ? i - DRIFT : 0);
    xs.push(i < last ? Math.max(top, tops[i + 1] - view) : end); ys.push(i < last ? i + DRIFT : last);
  });
  if (scroll <= xs[0]) return ys[0];
  for (let k = 1; k < xs.length; k++) if (scroll <= xs[k]) {
    const w = xs[k] - xs[k - 1]; return w > 0 ? lerp(ys[k - 1], ys[k], (scroll - xs[k - 1]) / w) : ys[k];
  }
  return last;
}
