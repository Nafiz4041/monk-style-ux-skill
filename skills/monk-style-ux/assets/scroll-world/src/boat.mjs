import * as THREE from 'three';
import { Builder, plankTexture, canvasTexture, glowTexture } from './util.mjs';

const LEN = 10.6;                                   // half length in metres. Bow is +X.
const ease = (u, p) => Math.pow(Math.abs(u), p);
const half = (u) => 2.35 * Math.pow(Math.max(0, 1 - ease(u, 3)), .75) + .04;
const sheer = (u) => .95 + (u > 0 ? 2.5 * u ** 5 : 1.5 * ease(u, 5));

// Lofted hull: rows are placed ON the paint lines, so the painted bands have crisp edges.
function hullGeometry(scale = 1, bands) {
  const rows = [0, .2, .4, .56, .68, .68, .76, .76, .9, .9, 1], cols = 56, pos = [], col = [], idx = [];
  const tint = bands.map((c) => new THREE.Color(c));
  const paint = (r) => r <= 4 ? tint[0] : r <= 6 ? tint[1] : r <= 8 ? tint[2] : tint[3];
  for (const side of [1, -1]) for (let i = 0; i <= cols; i++) {
    const u = i / cols * 2 - 1, w = half(u), top = sheer(u), keel = THREE.MathUtils.lerp(-.95, top - .12, ease(u, 4.5));
    rows.forEach((v, r) => {
      const a = v * Math.PI / 2, y = keel + (top - keel) * (1 - Math.cos(a)) ** .9;
      pos.push(u * LEN * scale, y * scale, side * w * Math.pow(Math.sin(a), .55) * scale * (scale < 1 ? .8 : 1));
      const c = paint(r); col.push(c.r, c.g, c.b);
    });
  }
  const R = rows.length, C = cols + 1;
  for (let s = 0; s < 2; s++) for (let i = 0; i < cols; i++) for (let r = 0; r < R - 1; r++) {
    const a = s * C * R + i * R + r, b = a + R;
    s ? idx.push(a, b, a + 1, b, b + 1, a + 1) : idx.push(a, a + 1, b, b, a + 1, b + 1);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.setIndex(idx); g.computeVertexNormals(); return g;
}
function deckGeometry(scale, y, from = -.9, to = .86) {
  const s = new THREE.Shape(), n = 40, pts = [];
  for (let i = 0; i <= n; i++) { const u = from + (to - from) * i / n; pts.push([u * LEN * scale, (half(u) - .14) * scale]); }
  s.moveTo(...pts[0]); pts.slice(1).forEach((p) => s.lineTo(...p)); pts.reverse().forEach(([x, z]) => s.lineTo(x, -z));
  const g = new THREE.ShapeGeometry(s); g.rotateX(-Math.PI / 2); g.translate(0, y, 0); return g;
}

export const CABINS = [
  { id: 'shapla', x: 3.1, color: '#e88fa6' },
  { id: 'hijol', x: .75, color: '#d8432b' },
  { id: 'koroch', x: -1.6, color: '#8f7fd0' },
  { id: 'kodom', x: -3.95, color: '#f2b632' }
];
const BAY = 2.35, FLOOR = .98, WALL = 2.2, HZ = 1.72;

export function makeBoat() {
  const plank = plankTexture(), glow = glowTexture();
  const paint = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: .78, map: plank, ...o });
  const lit = [];                                   // materials that warm up after dark
  const inner = (c, o = {}) => { const m = paint(c, { emissive: '#ff9b45', emissiveIntensity: 0, ...o }); lit.push(m); return m; };
  const M = {
    green: paint('#17594f'), frame: paint('#e9dfc8', { map: null }), deck: paint('#b98550'), dark: paint('#4a3426'),
    red: paint('#d8432b'), bamboo: new THREE.MeshStandardMaterial({ color: '#d6b06a', roughness: .7 }),
    wall: inner('#f1e4c9'), floor: inner('#c08d58'), sheet: inner('#fbf7ee', { map: null }), tile: inner('#8fc0b8', { map: null }),
    roof: paint('#caa16a'), brass: new THREE.MeshStandardMaterial({ color: '#e3a83a', roughness: .35, metalness: .4 }),
    rope: new THREE.MeshStandardMaterial({ color: '#cbb58a', roughness: 1 })
  };
  const boat = new THREE.Group();

  // Hull
  const hullMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .55, side: THREE.DoubleSide });
  const hull = new THREE.Mesh(hullGeometry(1, ['#1b3b37', '#f2b632', '#d8432b', '#12463f']), hullMat);
  hull.castShadow = hull.receiveShadow = true; boat.add(hull);
  const b = new Builder();
  const deck = deckGeometry(1, .96, -.86, .74); { const uv = deck.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * .8, uv.getY(i) * .8); }
  b.add(M.deck, deck);
  for (const s of [1, -1]) {                        // gunwale rail
    for (let i = 0; i < 40; i++) {
      const u = (k) => -1 + 2 * k / 40, P = (k) => [u(k) * LEN, sheer(u(k)) + .03, s * half(u(k))];
      b.rod(M.frame, .065, P(i), P(i + 1), 6);
    }
  }
  b.box(M.brass, .34, 1.0, .16, LEN + .02, 3.3, 0, [0, 0, -.32]);    // prow cap
  b.box(M.dark, 1.7, .8, 1.5, -7.9, 1.4, 0).box(M.red, 1.86, .1, 1.66, -7.9, 1.85, 0);  // engine box
  b.rod(M.dark, .06, [-LEN - .05, 2.62, 0], [-LEN - .3, -.7, 0]).box(M.red, .75, 1.0, .07, -LEN - .55, -.05, 0, [0, 0, .07]).rod(M.bamboo, .045, [-LEN - .05, 2.6, 0], [-9.1, 2.85, .1]);
  for (const x of [5.6, 6.3]) b.box(M.frame, .5, .28, 2.3, x + .4, 1.12, 0);             // bow bench steps

  // Cabins: 4 bays plus a bathroom bay, open from above
  const x0 = CABINS[3].x - BAY / 2 - BAY, x1 = CABINS[0].x + BAY / 2, W = x1 - x0, mid = (x0 + x1) / 2;
  b.box(M.floor, W, .06, HZ * 2, mid, FLOOR + .03, 0);
  const wallY = FLOOR + WALL / 2;
  for (let i = 0; i <= 5; i++) b.box(i === 0 || i === 5 ? M.green : M.wall, .09, WALL, HZ * 2, x0 + i * BAY, wallY, 0);
  for (const s of [1, -1]) {
    b.box(M.green, W + .1, .78, .09, mid, FLOOR + .39, s * HZ);
    b.box(M.green, W + .1, .42, .09, mid, FLOOR + WALL - .21, s * HZ);
    b.box(M.frame, W + .16, .07, .15, mid, FLOOR + .8, s * HZ).box(M.frame, W + .16, .07, .15, mid, FLOOR + WALL - .43, s * HZ);
    for (let i = 0; i <= 5; i++) b.box(M.frame, .17, WALL, .15, x0 + i * BAY, wallY, s * HZ);
    b.box(M.green, .62, 1.05, .08, x0 + .42, FLOOR + 1.28, s * HZ).box(M.green, .62, 1.05, .08, x0 + BAY - .42, FLOOR + 1.28, s * HZ);
  }
  const accents = {};
  CABINS.forEach(({ id, x, color }) => {
    const m = accents[id] = inner(color, { emissive: color }), cloth = accents[id + '-cloth'] = inner(color, { emissive: color, map: null });
    for (const s of [1, -1]) {                      // open shutters, one colour per cabin
      for (const k of [1, -1]) {
        b.box(m, .5, .98, .05, x + k * (.83 + .15), FLOOR + 1.28, s * (HZ + .2), [0, -k * s * .62, 0]);
        b.box(M.frame, .05, 1, .07, x + k * .36, FLOOR + 1.28, s * HZ);
      }
      b.box(M.frame, 1.7, .04, .06, x, FLOOR + 1.3, s * HZ);
    }
    b.box(M.dark, 1.62, .34, 2.1, x - .18, FLOOR + .2, -.5).box(M.sheet, 1.56, .2, 2.02, x - .18, FLOOR + .46, -.5);
    b.box(cloth, 1.6, .07, 1.05, x - .18, FLOOR + .57, .02);
    b.box(M.sheet, .62, .16, .4, x - .56, FLOOR + .63, -1.24).box(M.sheet, .62, .16, .4, x + .2, FLOOR + .63, -1.24);
    b.box(M.dark, .9, .42, .4, x + .3, FLOOR + .24, 1.4).box(cloth, .5, .06, .3, x + .3, FLOOR + .48, 1.4);
    b.box(cloth, 1.5, .012, .7, x - .1, FLOOR + .072, .98);
  });
  b.box(M.tile, BAY - .12, .05, HZ * 2 - .12, x0 + BAY / 2, FLOOR + .08, 0).box(M.wall, BAY, 1.9, .07, x0 + BAY / 2, FLOOR + .95, 0);
  for (const z of [.95, -.95]) b.box(M.sheet, .5, .42, .42, x0 + .5, FLOOR + .3, z).box(M.sheet, .46, .1, .36, x0 + 1.75, FLOOR + .85, z);
  boat.add(b.build());

  // Roof deck: a separate group so the scroll can lift it off
  const roof = new THREE.Group(), r = new Builder(), ry = FLOOR + WALL + .08;
  r.box(M.roof, W + .9, .14, HZ * 2 + .75, mid, ry, 0).box(M.red, W + 1, .12, .09, mid, ry, HZ + .42).box(M.red, W + 1, .12, .09, mid, ry, -HZ - .42);
  r.box(M.red, .09, .12, HZ * 2 + .9, x0 - .5, ry, 0).box(M.red, .09, .12, HZ * 2 + .9, x1 + .5, ry, 0);
  const ex = [x0 - .35, x1 + .35], ez = HZ + .25;
  for (let i = 0; i <= 9; i++) for (const s of [1, -1]) { const x = ex[0] + (ex[1] - ex[0]) * i / 9; r.rod(M.bamboo, .035, [x, ry, s * ez], [x, ry + .82, s * ez]); }
  for (const h of [.42, .82]) {
    for (const s of [1, -1]) r.rod(M.bamboo, .035, [ex[0], ry + h, s * ez], [ex[1], ry + h, s * ez]);
    r.rod(M.bamboo, .035, [ex[0], ry + h, -ez], [ex[0], ry + h, ez]);
  }
  const post = [[-3.2, 1.75], [2.6, 1.75], [-3.2, -1.75], [2.6, -1.75]];
  post.forEach(([x, z]) => r.rod(M.bamboo, .055, [x, ry, z], [x, ry + 2.25, z]));
  r.box(M.dark, 1.5, .09, .85, -.4, ry + .36, 0).box(M.dark, .1, .3, .6, -.95, ry + .2, 0).box(M.dark, .1, .3, .6, .15, ry + .2, 0);
  r.box(M.brass, .5, .03, .34, -.5, ry + .42, 0);
  const cols = ['#d8432b', '#f2b632', '#17594f', '#8f7fd0', '#e88fa6', '#f1e4c9'].map((c) => new THREE.MeshStandardMaterial({ color: c, roughness: .95 }));
  [[-2.4, .9], [-1.7, -1], [.9, 1], [1.5, -.8], [-.4, 1.2], [-.3, -1.25]].forEach(([x, z], i) =>
    r.add(cols[i], new THREE.CylinderGeometry(.2, .2, .85, 14), new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(0, .3 * i, Math.PI / 2)).setPosition(x, ry + .27, z)));
  r.box(cols[5], 5.2, .05, 3, -.4, ry + .1, 0);
  roof.add(r.build());
  // Striped cloth that sags between the posts
  const cloth = new THREE.PlaneGeometry(6.5, 4.1, 24, 12), p = cloth.attributes.position;
  cloth.rotateX(-Math.PI / 2);
  for (let i = 0; i < p.count; i++) {
    const u = (p.getX(i) / 3.25), v = p.getZ(i) / 2.05;
    p.setY(i, .34 * Math.cos(v * 1.45) - .22 * (1 - u * u) * (1 - v * v) - .1 * Math.abs(v) ** 6 + .05 * Math.sin(u * 7) * Math.abs(v));
  }
  cloth.computeVertexNormals();
  const stripes = canvasTexture(256, 32, (c, w, h) => { for (let i = 0; i < 12; i++) { c.fillStyle = i % 2 ? '#f4ead2' : '#d8432b'; c.fillRect(i * w / 12, 0, w / 12 + 1, h); } });
  const canopy = new THREE.Mesh(cloth, new THREE.MeshStandardMaterial({ map: stripes, side: THREE.DoubleSide, roughness: .95 }));
  canopy.position.set(-.3, ry + 2.16, 0); canopy.castShadow = canopy.receiveShadow = true; roof.add(canopy);
  boat.add(roof);

  // Lanterns: a small bright solid plus an additive halo. Cheaper than bloom, and it reflects.
  const bulbMat = new THREE.MeshBasicMaterial({ color: '#ffd28a', toneMapped: false, fog: false });
  const haloMat = new THREE.SpriteMaterial({ map: glow, color: '#ff9d3f', blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, fog: false });
  const warm = new THREE.Color('#fff0c9');
  const lantern = (parent, x, y, z, s = 1) => {
    const m = new THREE.Mesh(new THREE.SphereGeometry(.085 * s, 10, 8), bulbMat); m.position.set(x, y, z); parent.add(m);
    const h = new THREE.Sprite(haloMat); h.scale.setScalar(2.1 * s); h.position.set(x, y, z); parent.add(h);
  };
  const mastTop = [8.6, 5.7, 0], from = new THREE.Vector3(2.7, ry + 2.35, 0);
  const mb = new Builder().rod(M.bamboo, .06, [8.2, 1.3, 0], mastTop);
  for (let i = 0; i < 9; i++) {                      // bulbs along a catenary from mast to canopy
    const P = (k) => { const t = k / 9; return [THREE.MathUtils.lerp(mastTop[0], from.x, t), THREE.MathUtils.lerp(mastTop[1], from.y, t) - 1.1 * Math.sin(Math.PI * t), 0]; };
    mb.rod(M.rope, .012, P(i), P(i + 1), 4); if (i) lantern(boat, ...P(i), .62);
  }
  boat.add(mb.build());
  lantern(boat, 8.75, 5.45, 0, 1.25); lantern(roof, -.4, ry + 1.7, 0, 1.15);
  lantern(boat, -7.2, 3.05, 0, .9);
  const flag = new THREE.Mesh(new THREE.PlaneGeometry(1.15, .5, 12, 1).translate(-.575, 0, 0), new THREE.MeshStandardMaterial({ color: '#f2b632', side: THREE.DoubleSide, roughness: .9 }));
  flag.position.set(8.58, 5.35, 0); boat.add(flag); const flagBase = flag.geometry.attributes.position.array.slice();

  const lights = [new THREE.PointLight('#ff9d4a', 0, 16, 1.7), new THREE.PointLight('#ffa957', 0, 14, 1.7)];
  lights[0].position.set(-.4, ry + 1.6, 0); lights[1].position.set(6.9, 3.3, 0); boat.add(...lights);

  // Rowing boat for the protected water
  const dinghy = new THREE.Group();
  const dh = new THREE.Mesh(hullGeometry(.34, ['#1c1613', '#1c1613', '#2b5f8a', '#e9dfc8']), hullMat); dh.castShadow = true;
  const db = new Builder().add(M.deck, deckGeometry(.34, .2, -.8, .78)).box(M.deck, .3, .05, 1.15, -.6, .34, 0).box(M.deck, .3, .05, 1.1, .9, .34, 0)
    .rod(M.bamboo, .025, [-2.2, .42, .5], [1.4, .5, .1]);
  dinghy.add(dh, db.build()); dinghy.position.set(.6, 0, 6.2); dinghy.rotation.y = .2;

  return {
    group: boat, dinghy, roof, accents,
    update({ time, lamp, roofLift, selected, still }) {
      const night = lamp;
      lit.forEach((m) => { m.emissiveIntensity = .5 * night; });
      for (const id in accents) accents[id].emissiveIntensity = .22 * night + (selected.has(id.split('-')[0]) ? .55 * roofLift : 0);
      bulbMat.color.set('#e9d3a6').lerp(warm, Math.min(1, night * 1.4)); haloMat.opacity = Math.min(1, .8 * night);
      lights[0].intensity = 26 * night; lights[1].intensity = 16 * night;
      const k = roofLift; roof.position.set(-1.2 * k, 3.4 * k, -9.4 * k); roof.rotation.x = -.16 * Math.sin(Math.PI * k);
      const a = flag.geometry.attributes.position;
      for (let i = 0; i < a.count; i++) { const x = flagBase[i * 3]; a.setZ(i, Math.sin(x * 5 + time * 4.2) * .13 * -x); }
      a.needsUpdate = true; flag.geometry.computeVertexNormals();
      const bob = still ? 0 : 1;
      boat.position.y = Math.sin(time * .7) * .035 * bob; boat.rotation.x = Math.sin(time * .55) * .008 * bob; boat.rotation.z = Math.sin(time * .43) * .004 * bob;
      dinghy.rotation.x = Math.sin(time * .9 + 1) * .03 * bob;
    }
  };
}
