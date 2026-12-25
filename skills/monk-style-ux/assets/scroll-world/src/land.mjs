import * as THREE from 'three';
import { mergeGeometries, mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
import { noise, rng } from './util.mjs';

// The river bed is always there. Water level decides whether you see a sea or fields.
const channel = (x) => 10 * Math.sin(x * .021) * Math.min(1, Math.abs(x) / 60);
export function ground(x, z) {
  const d = Math.abs(z - channel(x)), t = Math.min(1, Math.max(0, (d - 13) / 13)), k = t * t * (3 - 2 * t);
  const field = -1.75 + (noise(x * .02 + 40, z * .02 + 9) - .5) * 1.1;
  return -5.2 * (1 - k) + field * k;
}

export function makeLand(sky) {
  const g = new THREE.Group();
  const geo = new THREE.PlaneGeometry(760, 420, 200, 130); geo.rotateX(-Math.PI / 2); geo.translate(0, 0, -70);
  const p = geo.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, ground(p.getX(i), p.getZ(i)));
  geo.computeVertexNormals();
  const mat = new THREE.MeshStandardMaterial({ roughness: 1 });
  mat.onBeforeCompile = (s) => {                    // paddies drawn per pixel: sharp bunds at any distance
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWP;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvWP = (modelMatrix*vec4(transformed,1.)).xyz;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
      varying vec3 vWP; float hh(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }`)
      .replace('#include <color_fragment>', `
      vec2 q = mat2(.97,-.24,.24,.97)*vWP.xz; float row = floor(q.y/9.); q.x += hh(vec2(row,2.))*15.;
      vec2 c = vec2(q.x/17., q.y/9.); vec2 id = floor(c), f = fract(c); float r = hh(id+3.);
      vec3 col = r<.3 ? vec3(.22,.40,.09) : r<.55 ? vec3(.34,.50,.12) : r<.72 ? vec3(.16,.31,.08) : r<.88 ? vec3(.80,.55,.06) : vec3(.42,.33,.16);
      float stripe = .5+.5*sin((r<.5?q.y:q.x)*5.2); col *= .86+.2*stripe*smoothstep(130.,40.,length(vWP-cameraPosition));
      vec2 e = min(f,1.-f)*vec2(17.,9.); float bund = 1.-smoothstep(.35,.6,min(e.x,e.y)); col = mix(col, vec3(.46,.40,.22), bund);
      float mud = 1.-smoothstep(-2.75,-2.05,vWP.y); col = mix(col, vec3(.24,.185,.11), mud);
      diffuseColor.rgb = col;`);
  };
  const land = new THREE.Mesh(geo, mat); land.receiveShadow = true; g.add(land);

  // Hills to the north. Distance is painted, not simulated: each ridge gets a chosen share of the
  // horizon colour, so ridges stay darker than the sky and separate from each other in any weather.
  const hill = (haze) => new THREE.ShaderMaterial({ uniforms: { ...sky, uH: { value: haze } }, fog: false,
    vertexShader: 'varying vec3 vN; varying float vY; void main(){ vN = normal; vY = position.y; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: `uniform vec3 uTop, uHorizon, uFog, uSunCol, uSunDir; uniform float uH, uStars, uCloud; varying vec3 vN; varying float vY; void main(){
      float l = .55 + .45*max(dot(normalize(vN), normalize(uSunDir)), 0.);
      vec3 rock = mix(vec3(.035,.10,.085), uTop*.42, .55) * l * mix(1., .5, uStars);
      vec3 c = mix(rock, mix(uFog, uHorizon, .5)*.93, uH + (1.-uH)*.75*exp(-max(vY,0.)*.075) + .12*smoothstep(.8,1.,uCloud));
      gl_FragColor = vec4(c, 1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}` });
  [[-300, 34, 1], [-390, 58, 2], [-520, 92, 3]].forEach(([z, h, s]) => {
    const hg = new THREE.PlaneGeometry(1900, 150, 240, 16); hg.rotateX(-Math.PI / 2);
    const a = hg.attributes.position;
    for (let i = 0; i < a.count; i++) {
      const x = a.getX(i), v = a.getZ(i) / 75, ridge = 1 - Math.abs(noise(x * .006 * (1.6 - s * .2) + s * 31, v * 1.3) * 2 - 1);
      a.setY(i, -4 + h * Math.max(0, 1 - v * v) * (.35 + .5 * ridge + .22 * noise(x * .03 + s * 7, v * 5)));
    }
    hg.computeVertexNormals(); const m = new THREE.Mesh(hg, hill([.36, .54, .72][s - 1])); m.position.z = z; g.add(m);
  });

  // Swamp trees (hijol and koroch) that stand in the water
  const trunkM = new THREE.MeshStandardMaterial({ color: '#5a4938', roughness: 1 });
  const leafM = new THREE.MeshStandardMaterial({ color: '#ffffff', vertexColors: true, roughness: 1 });
  const spots = [[-26, -17, 1.1], [-34, -25, 1.35], [-21, -27, .9], [30, -24, 1.2], [38, -31, 1.45], [24, -34, .95], [-52, -38, 1.5], [-60, -31, 1.2],
    [58, -44, 1.4], [66, -36, 1.1], [-12, -52, 1.2], [8, -60, 1.4], [-80, -62, 1.6], [84, -70, 1.6], [-40, 22, 1.2], [52, 24, 1.1], [-34, -78, 1.5], [44, -86, 1.5],
    [110, -58, 1.5], [-112, -50, 1.5], [18, -92, 1.4], [-70, 20, 1.3], [-24, -100, 1.6], [130, -90, 1.7], [-140, -84, 1.7]];
  for (let v = 0; v < 3; v++) {
    const r = rng(20 + v * 7), wood = [], leaf = [];
    const limb = (a, b, ra, rb) => { const d = b.clone().sub(a), L = d.length(); const c = new THREE.CylinderGeometry(rb, ra, L, 6);
      c.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize())); c.translate(...a.clone().lerp(b, .5).toArray()); c.deleteAttribute('uv'); wood.push(c); };
    const base = new THREE.Vector3(0, -1, 0), fork = new THREE.Vector3((r() - .5) * .7, 2.6, (r() - .5) * .6); limb(base, fork, .34, .22);
    for (let i = 0; i < 6; i++) {
      const an = i / 6 * 6.28 + r(), R = 1.2 + r() * 1.3, tip = new THREE.Vector3(Math.cos(an) * R, 3.9 + r() * 1.5, Math.sin(an) * R); limb(fork, tip, .15, .06);
      for (let k = 0; k < 2; k++) {
        let s = new THREE.IcosahedronGeometry(.95 + r() * .65, 3); s.deleteAttribute('uv'); s.deleteAttribute('normal'); s = mergeVertices(s, 1e-3); const a = s.attributes.position, cx = tip.x + (r() - .5), cy = tip.y + .3 + (r() - .4) * .9, cz = tip.z + (r() - .5), col = [];
        for (let n = 0; n < a.count; n++) {
          const x = a.getX(n), y = a.getY(n), z = a.getZ(n), q = .74 + .42 * noise(x * 2.2 + i * 5 + k, z * 2.2 + y * 1.9) + .2 * noise(x * 6 + y * 5, z * 6 - y * 4 + k);
          a.setXYZ(n, x * q + cx, y * q * .74 + cy, z * q + cz);
          const l = .5 + .5 * Math.min(1, Math.max(0, (a.getY(n) - 3.2) / 2.8)) * (.75 + .5 * noise(x * 4, z * 4)); col.push(.15 * l, .30 * l, .10 * l);
        }
        s.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); s.computeVertexNormals(); leaf.push(s);
      }
    }
    const mine = spots.filter((_, i) => i % 3 === v), m4 = new THREE.Matrix4();
    for (const [list, mt] of [[wood, trunkM], [leaf, leafM]]) {
      const im = new THREE.InstancedMesh(mergeGeometries(list), mt, mine.length); im.castShadow = false; im.receiveShadow = false; im.frustumCulled = false;
      mine.forEach(([x, z, s], i) => im.setMatrixAt(i, m4.compose(new THREE.Vector3(x, Math.max(ground(x, z), -2.6) - .2, z), new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), i * 2.1 + v), new THREE.Vector3(s, s, s))));
      g.add(im);
    }
  }
  return g;
}

// Water lilies float: they belong to the water group and sink with it.
export function makeLilies() {
  const g = new THREE.Group(), r = rng(77), pads = [], blooms = [];
  const clumps = [[13.5, 12.5, 4.5, 60], [17, 20, 5, 60], [-14, 10, 4, 46], [-6, -11, 5, 40], [12.5, 5.6, 2.6, 26], [6, 12.8, 3.6, 34], [-19, -9, 5, 40]];
  clumps.forEach(([cx, cz, rad, n]) => { for (let i = 0; i < n; i++) {
    const a = r() * 6.28, d = Math.sqrt(r()) * rad, x = cx + Math.cos(a) * d, z = cz + Math.sin(a) * d * .7;
    if (Math.abs(z) < 3.4 && Math.abs(x) < 12) continue;
    pads.push([x, z, .26 + r() * .32, r() * 6.28, r()]); if (r() < .13) blooms.push([x + .3, z, .62 + r() * .3, r()]); } });
  const padG = new THREE.CircleGeometry(1, 18, .16, 5.96); padG.rotateX(-Math.PI / 2);
  const pm = new THREE.InstancedMesh(padG, new THREE.MeshStandardMaterial({ roughness: .5, side: THREE.DoubleSide }), pads.length), m = new THREE.Matrix4(), c = new THREE.Color();
  pads.forEach(([x, z, s, a, t], i) => { pm.setMatrixAt(i, m.makeRotationY(a).scale(new THREE.Vector3(s, 1, s)).setPosition(x, .03 + t * .02, z)); pm.setColorAt(i, c.setHSL(.27 + t * .07, .42, .2 + t * .12)); });
  pm.receiveShadow = true; pm.frustumCulled = false; g.add(pm);
  const petals = [];
  for (let ring = 0; ring < 3; ring++) for (let i = 0; i < 9; i++) {
    const q = new THREE.SphereGeometry(1, 5, 4); q.scale(.075 - ring * .012, .17 - ring * .025, .02); q.translate(0, .16 - ring * .02, 0); q.rotateX(1.12 - ring * .4); q.translate(0, .04 + ring * .03, .02); q.rotateY(i / 9 * 6.28 + ring * .35); petals.push(q);
  }
  const bm = new THREE.InstancedMesh(mergeGeometries(petals), new THREE.MeshStandardMaterial({ roughness: .7, emissive: '#ffffff', emissiveIntensity: .06 }), blooms.length);
  blooms.forEach(([x, z, s, t], i) => { bm.setMatrixAt(i, m.makeScale(s, s, s).setPosition(x, .06, z)); bm.setColorAt(i, c.set(t < .3 ? '#f08bab' : '#fbf3f1')); });
  bm.frustumCulled = false; g.add(bm);
  return g;
}
