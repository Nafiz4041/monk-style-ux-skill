import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

// Seeded random: the world is identical on every visit, so a composition can be trusted.
export function rng(seed) {
  let s = seed >>> 0;
  return () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ s >>> 15, 1 | s);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
}
const h2 = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
export function noise(x, y) {
  const i = Math.floor(x), j = Math.floor(y); let u = x - i, v = y - j;
  u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v);
  return (h2(i, j) * (1 - u) + h2(i + 1, j) * u) * (1 - v) + (h2(i, j + 1) * (1 - u) + h2(i + 1, j + 1) * u) * v;
}

// Collects boxes and other solids per material and merges them: hundreds of parts, few draw calls.
export class Builder {
  constructor() { this.parts = new Map(); }
  add(mat, geo, matrix) {
    let g = geo.index ? geo.toNonIndexed() : geo.clone();
    for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'uv'].includes(k)) g.deleteAttribute(k);
    if (matrix) g.applyMatrix4(matrix);
    if (!this.parts.has(mat)) this.parts.set(mat, []);
    this.parts.get(mat).push(g);
    return this;
  }
  // Box with UVs in metres, so plank widths stay the same on every part.
  box(mat, w, h, d, x, y, z, rot = [0, 0, 0]) {
    const g = new THREE.BoxGeometry(w, h, d), uv = g.attributes.uv, n = g.attributes.normal;
    for (let i = 0; i < uv.count; i++) {
      const ax = Math.abs(n.getX(i)) > .5, ay = Math.abs(n.getY(i)) > .5;
      uv.setXY(i, uv.getX(i) * (ax ? d : w) * .28, uv.getY(i) * (ay ? d : h) * .72);
    }
    return this.add(mat, g, new THREE.Matrix4().compose(
      new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(...rot)), new THREE.Vector3(1, 1, 1)));
  }
  rod(mat, r, a, b, seg = 7) {
    const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), dir = B.clone().sub(A), len = dir.length();
    const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
    return this.add(mat, new THREE.CylinderGeometry(r, r, len, seg), new THREE.Matrix4().compose(A.lerp(B, .5), q, new THREE.Vector3(1, 1, 1)));
  }
  build({ cast = true, receive = true } = {}) {
    const g = new THREE.Group();
    for (const [mat, list] of this.parts) {
      const m = new THREE.Mesh(mergeGeometries(list), mat); m.castShadow = cast; m.receiveShadow = receive; g.add(m);
    }
    return g;
  }
}

export function canvasTexture(w, h, draw, repeat = true) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}
// Near-white planks: multiplied by a material colour, so one texture serves every painted part.
export const plankTexture = () => canvasTexture(256, 512, (c, w, h) => {
  const r = rng(4), n = 8;
  for (let i = 0; i < n; i++) {
    const l = 205 + r() * 45; c.fillStyle = `rgb(${l},${l - 3},${l - 8})`; c.fillRect(0, i * h / n, w, h / n);
    for (let k = 0; k < 26; k++) { c.fillStyle = `rgba(60,40,25,${r() * .1})`; c.fillRect(r() * w * .5, i * h / n + r() * h / n, w * (.3 + r() * .7), 1 + r()); }
    c.fillStyle = 'rgba(20,14,10,.55)'; c.fillRect(0, i * h / n, w, 3);
    c.fillStyle = 'rgba(20,14,10,.3)'; c.fillRect(r() * w, i * h / n, 1, h / n);
  }
});
export const glowTexture = () => canvasTexture(128, 128, (c) => {
  const g = c.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.12, 'rgba(255,255,255,.6)'); g.addColorStop(.4, 'rgba(255,255,255,.13)'); g.addColorStop(1, 'rgba(255,255,255,0)');
  c.fillStyle = g; c.fillRect(0, 0, 128, 128);
}, false);
export const puffTexture = () => canvasTexture(256, 128, (c, w, h) => {
  const r = rng(9);
  for (let i = 0; i < 46; i++) {
    const x = w * (.16 + .68 * r()), y = h * (.38 + .26 * r()), s = 12 + r() * 30;
    const g = c.createRadialGradient(x, y, 0, x, y, s); g.addColorStop(0, 'rgba(255,255,255,.10)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    c.fillStyle = g; c.fillRect(0, 0, w, h);
  }
}, false);
