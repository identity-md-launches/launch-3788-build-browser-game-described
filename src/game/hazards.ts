// What the storm throws at the runner.
//
// Roof tiles: torn off by the wind, they fall where the runner is heading. A
// shrinking ring on the ground shows where, a moment before they land.
// Flood debris: crates, logs and barrels riding the floodwater. They only
// reach a runner who is wading, they drift with the current and steer toward
// movement, and they run aground when the water under them gets shallow.
import * as THREE from 'three';
import type { Particles } from './particles';
import type { Terrain } from './terrain';

export interface HazardEvents {
  /** The runner was hit. Returns false if the hit did not land (invulnerable). */
  hurt(amount: number, fromX: number, fromZ: number, what: 'tile' | 'debris' | 'shock'): boolean;
  sound(name: 'tileWarn' | 'tileSmash' | 'debrisHit' | 'splash'): void;
}

interface Tile { active: boolean; x: number; z: number; ground: number; left: number; total: number; mesh: THREE.Mesh; ring: THREE.Mesh; ringMaterial: THREE.MeshBasicMaterial; spin: number }
interface Debris { active: boolean; x: number; z: number; vx: number; vz: number; life: number; mesh: THREE.Object3D; radius: number; bob: number }

export interface Runner3 { x: number; z: number; feet: number; ground: number; vx: number; vz: number }

export class Hazards {
  private tiles: Tile[] = [];
  private debris: Debris[] = [];
  /** Tiles that hit the runner, and debris that did. */
  tileHits = 0;
  debrisHits = 0;

  private particles!: Particles;
  private terrain!: Terrain;

  /** Builds the parts. Called once, straight after `new`. */
  build(scene: THREE.Scene, particles: Particles, terrain: Terrain): this {
    this.particles = particles;
    this.terrain = terrain;
    const tileGeometry = new THREE.BoxGeometry(0.55, 0.07, 0.38);
    const tileMaterial = new THREE.MeshStandardMaterial({ color: 0xa0482c, roughness: 0.7 });
    const ringGeometry = new THREE.RingGeometry(0.86, 1, 40).rotateX(-Math.PI / 2);
    for (let i = 0; i < 10; i += 1) {
      const mesh = new THREE.Mesh(tileGeometry, tileMaterial);
      mesh.castShadow = true;
      mesh.visible = false;
      scene.add(mesh);
      const ringMaterial = new THREE.MeshBasicMaterial({ color: 0xff5a2a, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending });
      const ring = new THREE.Mesh(ringGeometry, ringMaterial);
      ring.visible = false;
      scene.add(ring);
      this.tiles.push({ active: false, x: 0, z: 0, ground: 0, left: 0, total: 1, mesh, ring, ringMaterial, spin: 0 });
    }
    const crate = new THREE.BoxGeometry(1.0, 0.7, 1.0);
    const log = new THREE.CylinderGeometry(0.28, 0.32, 2.4, 8).rotateZ(Math.PI / 2);
    const barrel = new THREE.CylinderGeometry(0.42, 0.42, 0.9, 12);
    const woods = [new THREE.MeshStandardMaterial({ color: 0x6a4a2a, roughness: 0.8 }), new THREE.MeshStandardMaterial({ color: 0x4a3a2a, roughness: 0.9 }), new THREE.MeshStandardMaterial({ color: 0x3a5a6a, roughness: 0.5, metalness: 0.3 })];
    for (let i = 0; i < 12; i += 1) {
      const kind = i % 3;
      const mesh = new THREE.Mesh(kind === 0 ? crate : kind === 1 ? log : barrel, woods[kind]);
      mesh.castShadow = true;
      mesh.visible = false;
      scene.add(mesh);
      this.debris.push({ active: false, x: 0, z: 0, vx: 0, vz: 0, life: 0, mesh, radius: kind === 1 ? 1.2 : 0.75, bob: Math.random() * 6 });
    }
    return this;
  }

  get debrisAfloat(): number {
    let n = 0;
    for (const d of this.debris) if (d.active) n += 1;
    return n;
  }

  clear(): void {
    for (const t of this.tiles) { t.active = false; t.mesh.visible = false; t.ring.visible = false; }
    for (const d of this.debris) { d.active = false; d.mesh.visible = false; }
    this.tileHits = 0;
    this.debrisHits = 0;
  }

  /** Sinks the first piece of floating debris within `radius` of (x, z). Returns whether one was there. */
  sinkNear(x: number, z: number, radius: number): boolean {
    for (const d of this.debris) {
      if (!d.active || d.life <= 0.6) continue;
      if (Math.hypot(d.x - x, d.z - z) < radius) { d.life = 0.6; d.vx = 0; d.vz = 0; return true; }
    }
    return false;
  }

  /** A tile torn loose to land at (x, z) after `warn` seconds. */
  dropTile(x: number, z: number, warn: number, events: HazardEvents): void {
    const tile = this.tiles.find((t) => !t.active);
    if (!tile) return;
    tile.active = true;
    tile.x = x;
    tile.z = z;
    tile.ground = this.terrain.groundY(x, z);
    tile.left = warn;
    tile.total = warn;
    tile.spin = (Math.random() - 0.5) * 14;
    tile.ring.position.set(x, tile.ground + 0.06, z);
    tile.ring.visible = true;
    events.sound('tileWarn');
  }

  /** A piece of debris launched on the water at (x, z), heading toward (tx, tz). */
  launch(x: number, z: number, tx: number, tz: number, speed: number): boolean {
    const d = this.debris.find((p) => !p.active);
    if (!d) return false;
    const len = Math.hypot(tx - x, tz - z) || 1;
    d.active = true;
    d.x = x;
    d.z = z;
    d.vx = ((tx - x) / len) * speed;
    d.vz = ((tz - z) / len) * speed;
    d.life = 22;
    d.mesh.visible = true;
    d.mesh.rotation.set(0, Math.random() * Math.PI, 0);
    return true;
  }

  update(dt: number, clock: number, level: number, runner: Runner3, damage: number, events: HazardEvents): void {
    for (const t of this.tiles) {
      if (!t.active) continue;
      t.left -= dt;
      const k = 1 - t.left / t.total;
      t.ring.scale.setScalar(1.35 - k * 0.55);
      t.ringMaterial.opacity = 0.25 + k * 0.7;
      t.ring.position.y = Math.max(t.ground, level) + 0.06;
      const fall = Math.min(0.6, t.total);
      if (t.left < fall) {
        t.mesh.visible = true;
        const f = 1 - t.left / fall;
        t.mesh.position.set(t.x + (1 - f) * 1.4, t.ground + 0.1 + (1 - f * f) * 10, t.z);
        t.mesh.rotation.set(clock * t.spin, clock * t.spin * 0.5, 0.3);
      }
      if (t.left <= 0) {
        t.active = false;
        t.mesh.visible = false;
        t.ring.visible = false;
        const y = Math.max(t.ground, level) + 0.1;
        this.particles.burst(t.x, y, t.z, 22, 3.2, 2.2, 0.6, 0.75, 0.32, 0.2, -8);
        events.sound('tileSmash');
        const reach = Math.hypot(runner.x - t.x, runner.z - t.z);
        if (reach < 1.25 && runner.feet - runner.ground < 1.3 && events.hurt(damage, t.x, t.z, 'tile')) this.tileHits += 1;
      }
    }

    for (const d of this.debris) {
      if (!d.active) continue;
      d.life -= dt;
      // The current runs downhill toward the river; the debris swings toward the runner's wake.
      const toX = runner.x - d.x;
      const toZ = runner.z - d.z;
      const len = Math.hypot(toX, toZ) || 1;
      const steer = len < 14 ? 0.9 : 0.25;
      d.vx += ((toX / len) * steer) * dt;
      d.vz += ((toZ / len) * steer + 0.3) * dt;
      const speed = Math.hypot(d.vx, d.vz);
      if (speed > 4.2) { d.vx *= 4.2 / speed; d.vz *= 4.2 / speed; }
      const nx = d.x + d.vx * dt;
      const nz = d.z + d.vz * dt;
      const groundAhead = this.terrain.groundY(nx, nz);
      if (groundAhead > level - 0.2 || Math.abs(nx) > 36 || nz > 27) {
        // Shallow or a wall: it turns along it, and runs aground if it has stalled.
        d.vx *= -0.4;
        d.vz *= -0.4;
        if (this.terrain.groundY(d.x, d.z) > level - 0.3 || speed < 0.3) d.life = Math.min(d.life, 0.6);
      } else {
        d.x = nx;
        d.z = nz;
      }
      d.bob += dt;
      d.mesh.position.set(d.x, level + 0.12 + Math.sin(d.bob * 2.4) * 0.08, d.z);
      d.mesh.rotation.y += dt * 0.4;
      d.mesh.rotation.x = Math.sin(d.bob * 1.7) * 0.12;
      if (d.life <= 0.6) d.mesh.position.y -= (0.6 - Math.max(0, d.life)) * 1.4;
      if (d.life <= 0) { d.active = false; d.mesh.visible = false; continue; }
      const wading = runner.feet < level + 0.25;
      const reach = Math.hypot(runner.x - d.x, runner.z - d.z);
      if (wading && reach < d.radius + 0.4) {
        if (events.hurt(damage * 0.8, d.x, d.z, 'debris')) {
          this.debrisHits += 1;
          events.sound('debrisHit');
          this.particles.burst(d.x, level + 0.2, d.z, 18, 2.5, 1.6, 0.5, 0.6, 0.7, 0.8, -6);
        }
        d.vx = -d.vx * 0.6 + (Math.random() - 0.5);
        d.vz = -d.vz * 0.6;
      }
    }
  }
}
