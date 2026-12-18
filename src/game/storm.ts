// The storm's second layer: the street's drains and the lightning.
//
// Drains: six iron grates on the three lowest terraces. While a drain is clear
// it carries water away and slows the flood. Drains clog by themselves as the
// storm washes rubbish down the street, and a piece of flood debris that
// drifts over an open drain jams it at once. Hold Work at a clogged grate to
// clear it. A drain that is more than DRAIN_DROWN metres under water no longer
// helps, so the lower drains matter early and the upper ones late.
//
// Lightning: once the opening is over, lightning picks a lamp post near the
// runner. The post crackles blue and a blue ring spreads over the water around
// it. When the bolt lands, anyone wading inside the ring is shocked. A post on
// dry ground is struck harmlessly, so the danger grows with the water.
import * as THREE from 'three';
import type { Particles } from './particles';
import { terraceFront, terraceY, TERRACES, type Terrain } from './terrain';

export const DRAIN_SECONDS = 2.2;
export const DRAIN_DROWN = 1.4;
export const LIVE_RADIUS = 4.6;

export interface Drain {
  x: number;
  z: number;
  floor: number;
  terrace: number;
  clogged: boolean;
  /** 0 to 1 while being cleared. */
  clear: number;
  /** Seconds until an open drain clogs by itself. */
  clogIn: number;
  group: THREE.Group;
  pile: THREE.Group;
  swirl: THREE.Mesh;
  swirlMaterial: THREE.MeshBasicMaterial;
  glow: THREE.MeshStandardMaterial;
}

export interface Strike {
  x: number;
  z: number;
  /** Ground under the post. */
  ground: number;
  /** Seconds left before the bolt lands; negative while the water is still live after it. */
  left: number;
  total: number;
  /** Whether the post stands in water, so the ring is dangerous. */
  wet: boolean;
  active: boolean;
}

export class Storm {
  readonly drains: Drain[] = [];
  readonly strike: Strike = { x: 0, z: 0, ground: 0, left: 0, total: 1, wet: false, active: false };
  private readonly posts: Array<{ x: number; z: number; y: number }> = [];
  private ring!: THREE.Mesh;
  private ringMaterial!: THREE.MeshBasicMaterial;
  private bolt!: THREE.Line;
  private boltMaterial!: THREE.LineBasicMaterial;
  private boltPositions!: Float32Array;
  private light!: THREE.PointLight;
  private boltLife = 0;

  private particles!: Particles;
  private terrain!: Terrain;

  /** Builds the parts. Called once, straight after `new`. */
  build(scene: THREE.Scene, particles: Particles, terrain: Terrain): this {
    this.particles = particles;
    this.terrain = terrain;
    // The lamp posts market.ts puts along the front of each terrace.
    for (let k = 0; k < TERRACES - 1; k += 1) {
      for (const x of [-25, -8, 9, 25]) {
        if (k === 0 && x === 9) continue;
        this.posts.push({ x, z: terraceFront(k) - 0.6, y: terraceY(k) });
      }
    }

    const iron = new THREE.MeshStandardMaterial({ color: 0x2a2f36, roughness: 0.45, metalness: 0.7 });
    const muck = new THREE.MeshStandardMaterial({ color: 0x4b3a22, roughness: 1 });
    const leaf = new THREE.MeshStandardMaterial({ color: 0x3d5a26, roughness: 0.9 });
    const slat = new THREE.BoxGeometry(1.5, 0.06, 0.12);
    const frame = new THREE.BoxGeometry(1.8, 0.08, 1.4);
    const swirlGeometry = new THREE.RingGeometry(0.2, 0.75, 24, 1, 0, Math.PI * 1.6).rotateX(-Math.PI / 2);
    const candidates: Array<[number, number]> = [];
    for (let k = 0; k < 3; k += 1) {
      const z = terraceFront(k) - 1.7;
      const xs = k % 2 === 0 ? [-16, 18, -3, 3, -20, 14] : [-18, 16, 2, -2, -12, 12];
      let placed = 0;
      for (const x of xs) {
        if (placed >= 2) break;
        if (!terrain.walkable(x, z, 1.3)) continue;
        candidates.push([x, z]);
        placed += 1;
      }
    }
    for (const [x, z] of candidates) {
      const terrace = terrain.terraceAt(z);
      const floor = terrain.groundY(x, z);
      const group = new THREE.Group();
      group.position.set(x, floor, z);
      const base = new THREE.Mesh(frame, iron);
      base.position.y = 0.02;
      base.receiveShadow = true;
      group.add(base);
      for (let s = 0; s < 5; s += 1) {
        const bar = new THREE.Mesh(slat, iron);
        bar.position.set(0, 0.08, -0.5 + s * 0.25);
        group.add(bar);
      }
      const glow = new THREE.MeshStandardMaterial({ color: 0x1a3550, emissive: 0x3a8cff, emissiveIntensity: 0.6 });
      const lip = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.05, 6, 24).rotateX(Math.PI / 2), glow);
      lip.position.y = 0.1;
      group.add(lip);
      const pile = new THREE.Group();
      for (let p = 0; p < 7; p += 1) {
        const lump = new THREE.Mesh(new THREE.DodecahedronGeometry(0.22 + (p % 3) * 0.06, 0), p % 2 === 0 ? muck : leaf);
        lump.position.set(Math.cos(p * 2.4) * 0.45, 0.16 + (p % 2) * 0.08, Math.sin(p * 2.4) * 0.35);
        lump.rotation.set(p, p * 0.7, 0);
        lump.castShadow = true;
        pile.add(lump);
      }
      group.add(pile);
      const swirlMaterial = new THREE.MeshBasicMaterial({ color: 0x7fc8ff, transparent: true, opacity: 0.5, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
      const swirl = new THREE.Mesh(swirlGeometry, swirlMaterial);
      swirl.position.y = 0.14;
      group.add(swirl);
      scene.add(group);
      this.drains.push({ x, z, floor, terrace, clogged: false, clear: 0, clogIn: 30, group, pile, swirl, swirlMaterial, glow });
    }

    this.ringMaterial = new THREE.MeshBasicMaterial({ color: 0x6fb4ff, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false });
    this.ring = new THREE.Mesh(new THREE.RingGeometry(LIVE_RADIUS - 0.35, LIVE_RADIUS, 48).rotateX(-Math.PI / 2), this.ringMaterial);
    this.ring.visible = false;
    scene.add(this.ring);
    this.boltPositions = new Float32Array(12 * 3);
    const boltGeometry = new THREE.BufferGeometry();
    boltGeometry.setAttribute('position', new THREE.BufferAttribute(this.boltPositions, 3));
    this.boltMaterial = new THREE.LineBasicMaterial({ color: 0xe6f0ff, transparent: true, opacity: 0, toneMapped: false });
    this.bolt = new THREE.Line(boltGeometry, this.boltMaterial);
    this.bolt.frustumCulled = false;
    this.bolt.visible = false;
    scene.add(this.bolt);
    this.light = new THREE.PointLight(0x8cc4ff, 0, 16, 1.4);
    scene.add(this.light);
    return this;
  }

  /** Drains that are clear and not too deep under water to help. */
  working(level: number): number {
    let n = 0;
    for (const d of this.drains) if (!d.clogged && level < d.floor + DRAIN_DROWN) n += 1;
    return n;
  }

  /** Drains that still matter: not yet drowned. */
  useful(level: number): number {
    let n = 0;
    for (const d of this.drains) if (level < d.floor + DRAIN_DROWN) n += 1;
    return n;
  }

  reset(pace: number): void {
    this.drains.forEach((d, i) => {
      d.clogged = false;
      d.clear = 0;
      // Staggered so the first one clogs early in the run and teaches the grates.
      d.clogIn = (i === 0 ? 26 : 34 + i * 11 + Math.random() * 10) / pace;
    });
    this.strike.active = false;
    this.ring.visible = false;
    this.bolt.visible = false;
    this.light.intensity = 0;
    this.boltLife = 0;
  }

  /** The nearest clogged drain the runner can reach, or null. */
  nearestClogged(x: number, z: number, level: number): Drain | null {
    let best: Drain | null = null;
    let bestD = 1.9;
    for (const d of this.drains) {
      if (!d.clogged || level >= d.floor + DRAIN_DROWN) continue;
      const dist = Math.hypot(d.x - x, d.z - z);
      if (dist < bestD) { bestD = dist; best = d; }
    }
    return best;
  }

  /** Clogs a drain, with a burst of muck. */
  clog(d: Drain, level: number): void {
    d.clogged = true;
    d.clear = 0;
    this.particles.burst(d.x, Math.max(d.floor, level) + 0.3, d.z, 16, 2, 0.8, 0.45, 0.55, 0.4, 0.2, -6);
  }

  /** Opens a drain: a spout of water and a blue flare. */
  open(d: Drain, level: number, pace: number): void {
    d.clogged = false;
    d.clear = 0;
    d.clogIn = (48 + Math.random() * 22) / pace;
    const y = Math.max(d.floor, level) + 0.2;
    this.particles.burst(d.x, y, d.z, 40, 3.5, 1.1, 0.4, 0.5, 0.9, 1.8, -5);
    this.particles.burst(d.x, y, d.z, 18, 1.5, 0.9, 0.5, 0.45, 0.35, 0.2, -7);
  }

  /** Picks a lamp post near (x, z) and starts its warning. Returns whether the post is in water. */
  call(x: number, z: number, level: number, warn: number): boolean {
    const near = this.posts.filter((p) => Math.hypot(p.x - x, p.z - z) < 22);
    if (near.length === 0) return false;
    const wet = near.filter((p) => level > p.y + 0.05);
    const list = wet.length > 0 && Math.random() < 0.8 ? wet : near;
    const p = list[Math.floor(Math.random() * list.length)];
    const s = this.strike;
    s.active = true;
    s.x = p.x;
    s.z = p.z;
    s.ground = p.y;
    s.total = warn;
    s.left = warn;
    s.wet = level > p.y + 0.05;
    this.ring.visible = s.wet;
    return s.wet;
  }

  /**
   * Moves everything on. Returns 'strike' on the frame a bolt lands, and
   * 'live' while the water around a struck post is live, else ''.
   */
  update(dt: number, clock: number, level: number, reducedMotion: boolean): '' | 'strike' | 'live' {
    for (const d of this.drains) {
      const drowned = level >= d.floor + DRAIN_DROWN;
      d.pile.visible = d.clogged;
      d.pile.scale.setScalar(d.clogged ? 1 - d.clear * 0.6 : 1);
      d.swirl.visible = !d.clogged && !drowned;
      d.swirl.rotation.y = -clock * 4;
      d.swirl.position.y = Math.max(0.14, level - d.floor + 0.04);
      d.swirlMaterial.opacity = 0.35 + 0.2 * Math.sin(clock * 6 + d.x);
      const pulse = d.clogged && !drowned ? 0.6 + 1.4 * (0.5 + 0.5 * Math.sin(clock * 5)) + d.clear * 3 : drowned ? 0.1 : 1.6;
      d.glow.emissive.setHex(d.clogged ? 0xff7a2a : 0x3a8cff);
      d.glow.emissiveIntensity += (pulse - d.glow.emissiveIntensity) * Math.min(1, dt * 8);
      if (!d.clogged && !drowned && level > d.floor - 0.05 && Math.random() < dt * 10) {
        const a = Math.random() * Math.PI * 2;
        this.particles.emit({ x: d.x + Math.cos(a) * 0.9, y: level + 0.05, z: d.z + Math.sin(a) * 0.9, vx: -Math.cos(a) * 1.4 - Math.sin(a), vy: 0.1, vz: -Math.sin(a) * 1.4 + Math.cos(a), life: 0.6, size: 0.1, r: 0.4, g: 0.7, b: 1.1 });
      }
    }

    this.boltLife = Math.max(0, this.boltLife - dt);
    this.bolt.visible = this.boltLife > 0;
    this.boltMaterial.opacity = Math.min(1, this.boltLife * 6);
    this.light.intensity = this.boltLife > 0 ? 60 * this.boltLife : 0;

    const s = this.strike;
    if (!s.active) { this.ring.visible = false; return ''; }
    const before = s.left;
    s.left -= dt;
    s.wet = s.wet || level > s.ground + 0.05;
    this.ring.visible = s.wet;
    this.ring.position.set(s.x, Math.max(level, s.ground) + 0.05, s.z);
    const head = s.ground + 4.5;
    if (s.left > 0) {
      const k = 1 - s.left / s.total;
      this.ring.scale.setScalar(0.4 + 0.6 * k);
      // A slow throb (under 2 Hz, well below the 3 flashes a second limit), steady with reduced motion.
      this.ringMaterial.opacity = 0.25 + 0.6 * k * (reducedMotion ? 1 : 0.7 + 0.3 * Math.sin(clock * 12));
      this.light.intensity = 4 + 10 * k;
      this.light.position.set(s.x, head, s.z);
      if (Math.random() < dt * (8 + 20 * k)) {
        this.particles.emit({ x: s.x + (Math.random() - 0.5) * 0.4, y: head + (Math.random() - 0.5) * 0.4, z: s.z + (Math.random() - 0.5) * 0.4, vx: (Math.random() - 0.5) * 3, vy: Math.random() * 2, vz: (Math.random() - 0.5) * 3, life: 0.3, size: 0.12, r: 0.8, g: 1.2, b: 2.2, lift: -6 });
      }
      return '';
    }
    if (before > 0) {
      // The bolt lands: a jagged line from the clouds to the lamp head.
      let x = s.x + (Math.random() - 0.5) * 6;
      let z = s.z + (Math.random() - 0.5) * 6;
      for (let i = 0; i < 12; i += 1) {
        const t = i / 11;
        const y = head + (1 - t) * 34;
        x += (s.x - x) * t + (i < 11 ? (Math.random() - 0.5) * 2.2 : 0);
        z += (s.z - z) * t + (i < 11 ? (Math.random() - 0.5) * 2.2 : 0);
        this.boltPositions[i * 3] = i === 11 ? s.x : x;
        this.boltPositions[i * 3 + 1] = y;
        this.boltPositions[i * 3 + 2] = i === 11 ? s.z : z;
      }
      const position = this.bolt.geometry.getAttribute('position');
      position.needsUpdate = true;
      this.boltLife = 0.35;
      this.light.position.set(s.x, head, s.z);
      this.ring.scale.setScalar(1);
      this.particles.burst(s.x, head, s.z, 40, 6, 0.7, 0.4, 1.2, 1.6, 2.6, -8);
      if (s.wet) this.particles.burst(s.x, Math.max(level, s.ground) + 0.1, s.z, 50, 5, 0.6, 0.3, 0.7, 1.2, 2.4, -3);
      return 'strike';
    }
    this.ringMaterial.opacity = Math.max(0, 0.9 + s.left);
    if (s.left < -0.8) { s.active = false; this.ring.visible = false; return ''; }
    return s.wet ? 'live' : '';
  }
}
