// The sky over the market: a dome of storm cloud that rolls with the wind, lit
// orange from below by the market's lamps and blue-white by the lightning, with
// two ridges of hills on the horizon and the lights of far villages on them.
// All of it is worked out in one shader, so it costs a single draw.
import * as THREE from 'three';

export interface Sky {
  update(clock: number, eye: THREE.Vector3, flash: number, storm: number): void;
}

const VERTEX = /* glsl */ `
varying vec3 vDir;
void main() {
  vDir = position;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`;

const FRAGMENT = /* glsl */ `
uniform float uTime;
uniform float uFlash;
uniform float uStorm;
varying vec3 vDir;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}
float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < OCTAVES; i++) {
    v += a * noise(p);
    p = p * 2.03 + vec2(1.7, 9.2);
    a *= 0.5;
  }
  return v;
}

void main() {
  vec3 d = normalize(vDir);
  float h = d.y;
  vec2 ring = vec2(cos(atan(d.z, d.x)), sin(atan(d.z, d.x)));

  // Night gradient, warmer toward the horizon where the market's lamps light the haze.
  vec3 zenith = vec3(0.012, 0.018, 0.032);
  vec3 haze = vec3(0.085, 0.07, 0.075);
  vec3 col = mix(haze, zenith, smoothstep(-0.02, 0.45, h));

  // Storm cloud, rolling with the wind. Heavier as the storm builds.
  vec2 uv = d.xz / (max(h, 0.0) + 0.18) * 0.55 + vec2(uTime * 0.018, uTime * 0.03);
  float c = fbm(uv * 1.2) * 0.75 + fbm(uv * 3.3 - vec2(uTime * 0.05, 0.0)) * 0.4;
  float cover = smoothstep(0.42 - uStorm * 0.12, 0.85, c);
  vec3 under = mix(vec3(0.04, 0.045, 0.06), vec3(0.15, 0.1, 0.085), smoothstep(0.35, 0.0, h));
  col = mix(col, under, cover * smoothstep(-0.05, 0.08, h));

  // Lightning lights the cloud from inside.
  col += uFlash * (0.25 + 0.75 * cover) * vec3(0.5, 0.58, 0.82) * smoothstep(-0.05, 0.35, h);

  // Two ridges of hills, the far one paler in the rain.
  float far = 0.05 + 0.07 * fbm(ring * 2.2 + vec2(3.0, 1.0));
  float nearRidge = 0.012 + 0.05 * fbm(ring * 4.1 + vec2(11.0, 5.0));
  if (h < far) col = mix(col, vec3(0.03, 0.035, 0.048) + uFlash * vec3(0.1, 0.11, 0.15), 0.9);
  if (h < nearRidge) {
    col = vec3(0.014, 0.017, 0.022) + uFlash * vec3(0.05, 0.055, 0.07);
    // Lights of far villages, flickering through the rain.
    vec2 cell = vec2(atan(d.z, d.x) * 90.0, h * 420.0);
    vec2 id = floor(cell);
    float lit = step(0.965, hash(id)) * step(h, nearRidge - 0.004);
    float spot = smoothstep(0.42, 0.1, length(fract(cell) - 0.5));
    float flicker = 0.7 + 0.3 * sin(uTime * (2.0 + hash(id + 3.0) * 5.0) + hash(id) * 30.0);
    col += lit * spot * flicker * mix(vec3(1.0, 0.62, 0.3), vec3(1.0, 0.85, 0.55), hash(id + 7.0)) * 0.9;
  }

  // Rain haze low on the horizon.
  col = mix(col, vec3(0.06, 0.07, 0.085), smoothstep(0.06, -0.02, h) * 0.55);
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

export function buildSky(scene: THREE.Scene, quality: 'low' | 'medium' | 'high'): Sky {
  const uniforms = {
    uTime: { value: 0 },
    uFlash: { value: 0 },
    uStorm: { value: 0 },
  };
  const material = new THREE.ShaderMaterial({
    uniforms,
    vertexShader: VERTEX,
    fragmentShader: FRAGMENT,
    defines: { OCTAVES: quality === 'low' ? 3 : quality === 'medium' ? 4 : 5 },
    side: THREE.BackSide,
    depthWrite: false,
    depthTest: false,
    fog: false,
  });
  const dome = new THREE.Mesh(new THREE.SphereGeometry(300, 48, 24), material);
  dome.renderOrder = -10;
  dome.frustumCulled = false;
  dome.name = 'sky';
  scene.add(dome);
  return {
    update(clock, eye, flash, storm) {
      dome.position.copy(eye);
      uniforms.uTime.value = clock;
      uniforms.uFlash.value = flash;
      uniforms.uStorm.value = storm;
    },
  };
}
