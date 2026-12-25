import * as THREE from 'three';
import { makeSky } from './sky.mjs';
import { makeWater } from './water.mjs';
import { makeBoat, CABINS } from './boat.mjs';
import { makeLand, makeLilies } from './land.mjs';
import { makeRain, makeMist, makeBirds, NO_MIRROR } from './weather.mjs';
import { sample, waterY, waterAt, clamp } from './timeline.mjs';

const c3 = (target, a) => target.setRGB(a[0], a[1], a[2]);     // values are already linear

export function createWorld(canvas, { small = false } = {}) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
  const scene = new THREE.Scene(); scene.fog = new THREE.FogExp2('#ffffff', .005);
  const camera = new THREE.PerspectiveCamera(30, 1, .5, 3200); camera.layers.enable(NO_MIRROR);

  const sky = makeSky(); scene.add(sky.mesh);
  const hemi = new THREE.HemisphereLight(), sun = new THREE.DirectionalLight(), moon = new THREE.DirectionalLight('#9db8ea', 0);
  sun.castShadow = true; sun.shadow.mapSize.set(small ? 1024 : 2048, small ? 1024 : 2048);
  Object.assign(sun.shadow.camera, { left: -15, right: 15, top: 13, bottom: -13, near: 1, far: 90 }); sun.shadow.bias = -.0006; sun.shadow.normalBias = .07;
  moon.position.set(-14, 26, 24); scene.add(hemi, sun, sun.target, moon);

  const water = makeWater(sky.uniforms); scene.add(water);
  const afloat = new THREE.Group(), boat = makeBoat(), lilies = makeLilies(); afloat.add(boat.group, boat.dinghy, lilies); scene.add(afloat);
  const land = makeLand(sky.uniforms); scene.add(land);
  const rain = makeRain(small ? 1100 : 2600), mist = makeMist(), birds = makeBirds(15); scene.add(rain.mesh, mist.group, birds.mesh);

  const fogColor = new THREE.Color(), look = new THREE.Vector3(), v = new THREE.Vector3();
  let W = 1, H = 1, scale = 1, maxRatio = 1.5, state = null;

  function resize(w, h, dpr) {
    W = Math.max(1, w); H = Math.max(1, h); maxRatio = Math.min(dpr, small ? 1.6 : 1.75);
    renderer.setPixelRatio(maxRatio * scale); renderer.setSize(W, H, false);
    water.getRenderTarget().setSize(Math.round(W * .6 * scale), Math.round(H * .6 * scale));
  }
  // The scene on screen depends only on these arguments. Nothing is accumulated between frames.
  function render({ position, month, time, selected, still, shift = null }) {
    const s = state = sample(position), level = waterAt(month), wy = waterY(level);
    const portrait = clamp((1.25 - W / H) / .75);          // 0 wide, 1 phone
    const U = sky.uniforms;
    c3(U.uTop.value, s.top); c3(U.uHorizon.value, s.horizon); c3(U.uFog.value, s.fog); c3(U.uSunCol.value, s.sun);
    U.uSunDir.value.set(...s.sunDir).normalize(); U.uGlow.value = s.glow; U.uCloud.value = s.cloud; U.uStars.value = s.stars; U.uTime.value = time;
    c3(fogColor, s.fog); scene.fog.color.copy(fogColor); scene.fog.density = s.fogD * (1 - .3 * portrait);
    c3(hemi.color, s.sky); c3(hemi.groundColor, s.ground); hemi.intensity = s.hemi;
    c3(sun.color, s.sun); sun.intensity = s.sunI * clamp(s.sunDir[1] * 14 + .6); sun.position.copy(U.uSunDir.value).multiplyScalar(42).add(v.set(0, wy + 2, 0)); sun.target.position.set(0, wy + 2, 0);
    moon.intensity = s.moonI; renderer.toneMappingExposure = s.exposure * .98;
    const w = water.material.uniforms; c3(w.uDeep.value, s.deep); w.uChop.value = s.chop; w.uRain.value = s.rain; w.uFogD.value = scene.fog.density; w.uLow.value = 1 - level;
    water.position.y = afloat.position.y = wy;
    boat.update({ time, lamp: s.lamp, roofLift: s.roof, selected, still });
    rain.u.uTime.value = time; rain.u.uAmt.value = s.rain; rain.mesh.visible = s.rain > .01; rain.u.uC.value.set(s.cam[0] * .55, 0, s.cam[2] * .55);
    mist.update(time, s.mist, fogColor); birds.u.uTime.value = time; birds.u.uAmt.value = s.birds; birds.u.uFogC.value.copy(fogColor); birds.mesh.visible = s.birds > .01;

    // Framing: a phone sees a narrower slice, so step back along the same view line
    look.set(...s.look); v.set(...s.cam).sub(look).multiplyScalar(1 + .62 * portrait); camera.position.copy(look).add(v);
    const follow = wy * (s.id === 'season' ? .35 : 1); camera.position.y += follow; look.y += follow;
    camera.position.y = Math.max(camera.position.y, wy + .9);
    let fov = s.fov + 7 * portrait;
    if (typeof shift === 'string') {                       // close-up of one cabin for its card
      const c = CABINS.find((x) => 'cabin:' + x.id === shift); look.set(c.x - .1, 1.7, -.1); camera.position.set(c.x + 1.4, 7.6, 6.6); fov = 27; shift = [0, 0];
    }
    camera.fov = fov; camera.aspect = W / H; camera.lookAt(look);
    // Slide the picture, not the camera: keeps perspective while the text gets its own space
    const ox = shift ? shift[0] : -(s.roof > 0 ? .15 + .05 * s.roof : .15) * (1 - portrait), oy = shift ? shift[1] : .17 * portrait + (.03 + .05 * s.roof) * (1 - portrait);
    camera.setViewOffset(W, H, W * ox, H * oy, W, H);
    camera.updateMatrixWorld();
    renderer.render(scene, camera);
  }
  // Screen position (CSS px) of a cabin, for HTML labels on top of the canvas
  function anchor(id) { const c = CABINS.find((x) => x.id === id); v.set(c.x, 3.1 + afloat.position.y, 0).project(camera); return [(v.x * .5 + .5) * W, (-v.y * .5 + .5) * H]; }

  // Quality governor: trade pixels for frame rate, slowly, and never oscillate
  let acc = 0, n = 0, calm = 0;
  function govern(dt) {
    if (dt > 250) return; acc += dt; if (++n < 45) return; const avg = acc / n; acc = n = 0;
    if (avg > 25 && scale > .5) { scale = Math.max(.5, scale * .82); calm = 0; resize(W, H, maxRatio); }
    else if (avg < 17.5 && scale < 1 && ++calm > 6) { scale = Math.min(1, scale * 1.1); calm = 0; resize(W, H, maxRatio); }
  }
  return { render, resize, anchor, govern, renderer, ready: () => renderer.compileAsync(scene, camera), get state() { return state; }, get scale() { return scale; }, info: () => renderer.info.render,
    dispose() { scene.traverse((o) => { o.geometry?.dispose(); [].concat(o.material || []).forEach((m) => { m.map?.dispose(); m.dispose(); }); }); water.getRenderTarget().dispose(); renderer.dispose(); } };
}
