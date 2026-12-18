// The monsoon: rain streaks that follow the camera and slant with the wind,
// splashes where they land, gusts, and lightning with its thunder a moment later.
import * as THREE from 'three';
import type { Particles } from './particles';

export interface Weather {
  update(dt: number, clock: number, eye: THREE.Vector3, storm: number, level: number): void;
  /** The current wind strength, 0 to 1. */
  readonly wind: number;
  /** Set to how bright the lightning is, the frame it strikes. 0 otherwise. */
  readonly strike: number;
  reset(): void;
}

export function buildWeather(scene: THREE.Scene, particles: Particles, count: number): Weather {
  const BOX = 22;
  const HEIGHT = 16;
  const positions = new Float32Array(count * 6);
  const speeds = new Float32Array(count);
  for (let i = 0; i < count; i += 1) {
    positions[i * 6] = (Math.random() - 0.5) * BOX * 2;
    positions[i * 6 + 1] = Math.random() * HEIGHT;
    positions[i * 6 + 2] = (Math.random() - 0.5) * BOX * 2;
    speeds[i] = 16 + Math.random() * 8;
  }
  const geometry = new THREE.BufferGeometry();
  const attribute = new THREE.BufferAttribute(positions, 3).setUsage(THREE.DynamicDrawUsage);
  geometry.setAttribute('position', attribute);
  const material = new THREE.LineBasicMaterial({ color: 0x9fb4d0, transparent: true, opacity: 0.32, depthWrite: false });
  const rain = new THREE.LineSegments(geometry, material);
  rain.frustumCulled = false;
  scene.add(rain);

  const drops = new Float32Array(count * 3); // the head of each drop, relative to the box
  for (let i = 0; i < count; i += 1) {
    drops[i * 3] = positions[i * 6];
    drops[i * 3 + 1] = positions[i * 6 + 1];
    drops[i * 3 + 2] = positions[i * 6 + 2];
  }

  let wind = 0.3;
  let gustIn = 6;
  let gust = 0;
  let strikeIn = 8;
  let strike = 0;

  return {
    get wind() { return wind; },
    get strike() { return strike; },
    reset() { gustIn = 6; gust = 0; strikeIn = 6 + Math.random() * 6; },
    update(dt, clock, eye, storm, level) {
      strike = 0;
      gustIn -= dt;
      if (gustIn <= 0) { gust = 1; gustIn = 7 + Math.random() * 9 - storm * 4; }
      gust = Math.max(0, gust - dt * 0.35);
      wind = 0.25 + storm * 0.35 + gust * 0.5 + Math.sin(clock * 0.7) * 0.05;
      strikeIn -= dt;
      if (strikeIn <= 0) {
        strike = 0.6 + Math.random() * 0.4;
        strikeIn = 9 + Math.random() * 14 - storm * 5;
      }
      const slantX = wind * 0.35;
      const slantZ = wind * 0.12;
      const fall = 1 + storm * 0.3;
      const shown = Math.floor(count * (0.55 + storm * 0.45));
      for (let i = 0; i < count; i += 1) {
        let y = drops[i * 3 + 1] - speeds[i] * fall * dt;
        let x = drops[i * 3] + speeds[i] * slantX * dt;
        let z = drops[i * 3 + 2] + speeds[i] * slantZ * dt;
        const worldY = eye.y - 4 + y;
        if (worldY < level || y < 0) {
          if (i % 23 === 0 && worldY < level + 1) {
            particles.emit({ x: eye.x + x, y: level + 0.03, z: eye.z + z, vx: 0, vy: 1.2, vz: 0, life: 0.25, size: 0.06, r: 0.5, g: 0.6, b: 0.75, lift: -6 });
          }
          y = HEIGHT;
          x = (Math.random() - 0.5) * BOX * 2;
          z = (Math.random() - 0.5) * BOX * 2;
        }
        if (x > BOX) x -= BOX * 2;
        if (z > BOX) z -= BOX * 2;
        drops[i * 3] = x;
        drops[i * 3 + 1] = y;
        drops[i * 3 + 2] = z;
        const len = 0.5 + speeds[i] * 0.02;
        const hide = i >= shown ? -1000 : 0;
        positions[i * 6] = eye.x + x;
        positions[i * 6 + 1] = eye.y - 4 + y + hide;
        positions[i * 6 + 2] = eye.z + z;
        positions[i * 6 + 3] = eye.x + x - slantX * len;
        positions[i * 6 + 4] = eye.y - 4 + y + len + hide;
        positions[i * 6 + 5] = eye.z + z - slantZ * len;
      }
      attribute.needsUpdate = true;
      material.opacity = 0.25 + storm * 0.15;
    },
  };
}
