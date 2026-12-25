import * as THREE from 'three';

// One GLSL sky, shared by the dome and the water, so reflections always match the real sky.
export const SKY_GLSL = /* glsl */`
uniform vec3 uTop, uHorizon, uFog, uSunCol, uSunDir, uMoonDir;
uniform float uGlow, uCloud, uStars, uTime, uHaze;
float h21(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p+45.32); return fract(p.x*p.y); }
float vn(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(h21(i),h21(i+vec2(1,0)),f.x), mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x), f.y); }
float fbm(vec2 p){ float a=.5, s=0.; for(int i=0;i<4;i++){ s+=a*vn(p); p=p*2.03+17.1; a*=.5; } return s; }
vec3 skyColor(vec3 d){
  float h = max(d.y, 0.);
  vec3 c = mix(uHorizon, uTop, pow(min(h*2.1, 1.), .62));
  float s = max(dot(d, normalize(uSunDir)), 0.);
  c += uSunCol * uGlow * (.30*pow(s, 5.) + .45*pow(s, 40.));
  vec2 q = d.xz / (d.y + .22);
  float cl = smoothstep(.56 - uCloud*.3, .86, fbm(q*1.5 + vec2(uTime*.004, 0.)));
  vec3 lit = mix(mix(uHorizon, vec3(1.), .35), uSunCol, .25*uGlow);
  lit = mix(lit, uHorizon*.72, smoothstep(.75, 1., uCloud));
  c = mix(c, lit, cl * min(uCloud, .8) * smoothstep(.02, .22, d.y) * (1.-uStars*.8));
  c += uSunCol * smoothstep(.99935, .9996, s) * 6. * uGlow*uGlow;
  if(uStars > .01 && d.y > 0.){
    vec2 g = vec2(atan(d.z, d.x)*52., d.y*62.); vec2 id = floor(g); float r = h21(id);
    vec2 o = fract(g)-.5 - (vec2(h21(id+3.1), h21(id+7.7))-.5)*.6;
    float tw = .75 + .25*sin(uTime*1.6 + r*60.);
    c += uStars * smoothstep(.12, 0., length(o)) * step(.86, r) * (r-.8)*6. * tw * smoothstep(.03,.2,d.y);
    float m = max(dot(d, normalize(uMoonDir)), 0.);
    c += uStars * (vec3(.9,.95,1.)*smoothstep(.9996,.99972,m)*2.2 + vec3(.25,.35,.55)*pow(m, 60.)*.6);
  }
  return mix(c, uFog, uHaze * (1.-smoothstep(0., .1, d.y)));
}`;

export function makeSky() {
  const uniforms = {
    uTop: { value: new THREE.Color() }, uHorizon: { value: new THREE.Color() }, uFog: { value: new THREE.Color() },
    uSunCol: { value: new THREE.Color() }, uSunDir: { value: new THREE.Vector3(0, 1, 0) },
    uMoonDir: { value: new THREE.Vector3(-0.28, 0.32, -0.9).normalize() },
    uGlow: { value: 0 }, uCloud: { value: 0 }, uStars: { value: 0 }, uTime: { value: 0 }, uHaze: { value: 1 }
  };
  const mesh = new THREE.Mesh(
    new THREE.SphereGeometry(1500, 48, 24),
    new THREE.ShaderMaterial({
      uniforms, side: THREE.BackSide, depthWrite: false, fog: false,
      vertexShader: 'varying vec3 vD; void main(){ vD = position; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }',
      fragmentShader: SKY_GLSL + 'varying vec3 vD; void main(){ gl_FragColor = vec4(skyColor(normalize(vD)), 1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}'
    }));
  mesh.renderOrder = -10; mesh.frustumCulled = false;
  return { mesh, uniforms };
}
