import * as THREE from 'three';
import { rng, puffTexture } from './util.mjs';

export const NO_MIRROR = 1;                           // layer the water reflection does not render

export function makeRain(count) {
  const r = rng(3), pos = new Float32Array(count * 6), end = new Float32Array(count * 2);
  for (let i = 0; i < count; i++) { const x = (r() - .5) * 46, y = r() * 22, z = (r() - .5) * 46; pos.set([x, y, z, x, y, z], i * 6); end.set([0, 1], i * 2); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('aEnd', new THREE.BufferAttribute(end, 1));
  const u = { uTime: { value: 0 }, uAmt: { value: 0 }, uC: { value: new THREE.Vector3() } };
  const m = new THREE.LineSegments(g, new THREE.ShaderMaterial({ uniforms: u, transparent: true, depthWrite: false,
    vertexShader: `uniform float uTime; uniform vec3 uC; attribute float aEnd; varying float vA; void main(){ vec3 p=position; float s=15.+mod(position.x*7.,5.);
      p.y = mod(p.y-uTime*s, 22.); p += vec3(uC.x,0.,uC.z); p.y += aEnd*.62; p.x += aEnd*.07; vA=.2+.8*aEnd; gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }`,
    fragmentShader: 'uniform float uAmt; varying float vA; void main(){ gl_FragColor=vec4(.86,.93,.95,vA*.34*uAmt); }' }));
  m.frustumCulled = false; m.layers.set(NO_MIRROR); return { mesh: m, u };
}

export function makeMist() {
  const g = new THREE.Group(), r = rng(12), map = puffTexture(), list = [];
  for (let i = 0; i < 22; i++) {
    const m = new THREE.SpriteMaterial({ map, transparent: true, depthWrite: false, opacity: 0, fog: false }), s = new THREE.Sprite(m);
    const far = i > 6; s.position.set((r() - .5) * (far ? 190 : 60), .9 + r() * 1.6, far ? -28 - r() * 90 : -8 - r() * 10);
    const k = far ? 52 + r() * 34 : 22 + r() * 12; s.scale.set(k, k * .15, 1); s.layers.set(NO_MIRROR); list.push({ s, m, x: s.position.x, v: .25 + r() * .4, a: .35 + r() * .5 }); g.add(s);
  }
  return { group: g, update(time, amount, color) { list.forEach((o) => { o.s.position.x = o.x + Math.sin(time * .05 * o.v + o.x) * 8; o.m.opacity = o.a * amount; o.m.color.copy(color).multiplyScalar(1.05); }); g.visible = amount > .01; } };
}

export function makeBirds(count) {
  const r = rng(31), P = [], W = [], S = [];
  for (let i = 0; i < count; i++) {
    const row = Math.ceil(i / 2), side = i % 2 ? 1 : -1, seed = [row * 1.7 + r() * .6, side * row * 1.25 + (r() - .5) * .7, r()];
    for (const [x, z, w] of [[.42, 0, 0], [-.3, 0, 0], [-.12, .95, 1], [.42, 0, 0], [-.12, -.95, 1], [-.3, 0, 0]]) { P.push(x, 0, z); W.push(w); S.push(...seed); }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('aW', new THREE.Float32BufferAttribute(W, 1)); g.setAttribute('aS', new THREE.Float32BufferAttribute(S, 3));
  const u = { uTime: { value: 0 }, uAmt: { value: 0 }, uFogC: { value: new THREE.Color() } };
  const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ uniforms: u, side: THREE.DoubleSide, transparent: true, depthWrite: false,
    vertexShader: `uniform float uTime; attribute float aW; attribute vec3 aS; void main(){ vec3 p=position; p.y += aW*(.15+.55*sin(uTime*7.+aS.z*6.28));
      float t = mod(uTime*3.2, 240.)-120.; p += vec3(t-aS.x, 17.+aS.z*1.4+2.*sin(uTime*.2), -46.+aS.y+8.*sin(t*.02)); gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,
    fragmentShader: 'uniform float uAmt; uniform vec3 uFogC; void main(){ gl_FragColor=vec4(mix(vec3(.03,.05,.06),uFogC,.22),uAmt);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}' }));
  m.frustumCulled = false; m.layers.set(NO_MIRROR); return { mesh: m, u };
}
