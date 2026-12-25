import * as THREE from 'three';
import { Reflector } from 'three/addons/objects/Reflector.js';
import { SKY_GLSL } from './sky.mjs';

// Flat plane + moving normals + a real mirrored render of the scene. No normal-map file needed.
export function makeWater(skyUniforms) {
  const own = {
    color: { value: null }, tDiffuse: { value: null }, textureMatrix: { value: null },
    uDeep: { value: new THREE.Color() }, uChop: { value: 0.4 }, uRain: { value: 0 }, uFogD: { value: 0.004 }, uLow: { value: 0 }
  };
  const water = new Reflector(new THREE.PlaneGeometry(3000, 3000), {
    textureWidth: 1024, textureHeight: 512, clipBias: 0.02, multisample: 0,
    shader: {
      name: 'HaorWater', uniforms: own,
      vertexShader: /* glsl */`
        uniform mat4 textureMatrix; varying vec4 vUv4; varying vec3 vW;
        void main(){ vUv4 = textureMatrix*vec4(position,1.); vW = (modelMatrix*vec4(position,1.)).xyz;
          gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
      fragmentShader: SKY_GLSL + /* glsl */`
        uniform sampler2D tDiffuse; uniform vec3 color, uDeep; uniform float uChop, uRain, uFogD, uLow;
        varying vec4 vUv4; varying vec3 vW;
        float wave(vec2 p){ float t=uTime;
          return vn(p*.55+vec2(t*.22,t*.10))*.55 + vn(p*1.35+vec2(-t*.30,t*.24))*.3 + vn(p*3.4+vec2(t*.5,-t*.42))*.15; }
        vec2 rings(vec2 p){ vec2 o=vec2(0.); for(int k=0;k<2;k++){ vec2 q=p*(1.1+float(k)*.7)+float(k)*9.; vec2 id=floor(q);
            float r=h21(id); float a=fract(uTime*(.9+r*.5)+r*7.); vec2 f=fract(q)-.5-(vec2(h21(id+1.3),h21(id+4.7))-.5)*.5;
            float d=length(f); float w=sin((d-a*.45)*48.)*smoothstep(.07,0.,abs(d-a*.45))*(1.-a);
            o += normalize(f+1e-4)*w; } return o; }
        void main(){
          vec3 V = cameraPosition - vW; float dist = length(V); V /= dist;
          float fade = 1./(1.+dist*.018); float e=.12;
          float w0=wave(vW.xz);
          vec2 g = vec2(wave(vW.xz+vec2(e,0.))-w0, wave(vW.xz+vec2(0.,e))-w0)/e;
          g = g*uChop*.2*fade + rings(vW.xz)*uRain*.16*smoothstep(60.,8.,dist);
          vec3 N = normalize(vec3(-g.x, 1., -g.y));
          vec2 uv = vUv4.xy/vUv4.w + N.xz*vec2(.32,.5)*mix(1.,.35,smoothstep(20.,120.,dist));
          vec3 refl = texture2D(tDiffuse, clamp(uv, .002, .998)).rgb;
          float f = .05 + .95*pow(1.-max(dot(V,N),0.), 4.);
          vec3 body = uDeep*(.75 + .5*w0);
          body = mix(body, body*vec3(1.25,1.08,.8), uLow*.6);
          vec3 c = mix(body, refl, clamp(f, 0., .96));
          vec3 R = reflect(-V, N);
          c += uSunCol*uGlow*pow(max(dot(R, normalize(uSunDir)),0.), 220.)*2.2;
          c += uStars*vec3(.6,.7,.9)*pow(max(dot(R, normalize(uMoonDir)),0.), 500.)*.22;
          float k = 1.-exp(-pow(dist*uFogD, 2.)); c = mix(c, uFog, k);
          c = mix(c, uFog, smoothstep(500., 1200., dist));
          gl_FragColor = vec4(c, 1.);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`
    }
  });
  // Reflector clones uniforms, so join the shared sky values by reference afterwards.
  Object.assign(water.material.uniforms, skyUniforms);
  water.rotation.x = -Math.PI / 2;
  return water;
}
