// The night market on the hill: terraces of paving, stone retaining walls, the
// switchback stairs, twelve stalls, the houses that hem the street in, the
// temple at the top, the high bridge over the river and the flood itself.
// Everything here is built from primitives and textures drawn in code.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { fbmField, glowTexture, makeRng, pavingTextures, stoneTexture } from './textures';
import {
  BAND, BRIDGE_LEVEL, HALF_X, RISE, RIVER_Z, TERRACES, Terrain, terraceBack, terraceFront, terraceMid, terraceY, type Opening,
} from './terrain';

export type StallKind = 'awning' | 'sandbag' | 'lantern';

export const NEED_BAGS = 4;
export const NEED_LANTERNS = 3;
export const AWNING_SECONDS = 5.2;

export interface Stall {
  index: number;
  name: string;
  kind: StallKind;
  terrace: number;
  x: number;
  z: number;
  floor: number;
  color: THREE.Color;
  saved: boolean;
  lost: boolean;
  /** Awning stalls: how far the awning has been cranked, 0 to 1. */
  crank: number;
  bags: number;
  hung: number;
  opening: Opening | null;
  group: THREE.Group;
  awningPivot: THREE.Group;
  bagMeshes: THREE.Mesh[];
  hookLanterns: THREE.Mesh[];
  glow: THREE.MeshStandardMaterial;
  /** Shown raised, 0 drooping to 1 raised. */
  raise: number;
  /**
   * Whether the storm has reached this stall yet. Until it does the stall is secure (awning up,
   * lanterns on their hooks) and there is nothing to save; the storm strikes the stalls in turn.
   */
  atRisk: boolean;
  sink: number;
}

export interface Lantern {
  x: number;
  y: number;
  z: number;
  held: boolean;
  gone: boolean;
  mesh: THREE.Group;
  home: number;
}

export interface Depot { x: number; z: number; terrace: number; terraceY: number }

interface Shortcut { opening: Opening; stairs: THREE.Group; segments: number[]; band: number; rise: number }

const NAMES = ['Chai stall', 'Spice seller', 'Mango cart', 'Noodle stand', 'Silk bolts', 'Brass lamps', 'Marigold stall', 'Sweet shop', 'Tea leaves', 'Fish fry', 'Bangle seller', 'Kite maker'];
const KINDS: StallKind[] = ['awning', 'sandbag', 'lantern', 'lantern', 'awning', 'sandbag', 'sandbag', 'lantern', 'awning', 'awning', 'sandbag', 'lantern'];
const STALL_COLOURS = [0xd8452f, 0x2f8f83, 0xe0a526, 0x8a3fa0, 0x3c6fc9, 0xc9512f, 0xe07a26, 0xd23c6a, 0x4f9a3a, 0xc23b2b, 0x2d7fb0, 0xd9b02a];
const SEGMENT = 2;
const WORLD_X = 46;

function ctx2d(canvas: HTMLCanvasElement): CanvasRenderingContext2D {
  return canvas.getContext('2d') as CanvasRenderingContext2D;
}

function canvasTexture(canvas: HTMLCanvasElement, colour: boolean): THREE.CanvasTexture {
  const texture = new THREE.CanvasTexture(canvas);
  if (colour) texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  texture.needsUpdate = true;
  return texture;
}

/** A striped canvas awning with a scalloped hem. */
function awningTexture(kit: Kit, colour: THREE.Color, seed: number): THREE.CanvasTexture {
  const canvas = kit.canvas2d(256, 256);
  const c = ctx2d(canvas);
  const rand = makeRng(seed);
  const main = `#${colour.getHexString()}`;
  c.fillStyle = '#efe4cf';
  c.fillRect(0, 0, 256, 256);
  const stripes = 6 + Math.floor(rand() * 3);
  const width = 256 / stripes;
  for (let i = 0; i < stripes; i += 2) {
    c.fillStyle = main;
    c.fillRect(i * width, 0, width, 256);
  }
  for (let i = 0; i < 900; i += 1) {
    c.fillStyle = `rgba(20, 16, 12, ${rand() * 0.08})`;
    c.fillRect(rand() * 256, rand() * 256, 2 + rand() * 6, 1 + rand() * 3);
  }
  // Rain streaks and a darker wet hem.
  const wet = c.createLinearGradient(0, 0, 0, 256);
  wet.addColorStop(0, 'rgba(0,0,0,0)');
  wet.addColorStop(1, 'rgba(0,0,0,0.35)');
  c.fillStyle = wet;
  c.fillRect(0, 0, 256, 256);
  c.fillStyle = main;
  for (let x = 0; x < 256; x += 32) {
    c.beginPath();
    c.arc(x + 16, 236, 16, 0, Math.PI);
    c.fill();
  }
  return canvasTexture(canvas, true);
}

/** A plastered house front with lit and dark windows. */
function houseTexture(kit: Kit, seed: number): THREE.CanvasTexture {
  const canvas = kit.canvas2d(256, 256);
  const c = ctx2d(canvas);
  const rand = makeRng(seed);
  const tones = ['#6b5a4a', '#5a6470', '#7a5f52', '#59604f', '#6f6a5c'];
  c.fillStyle = tones[Math.floor(rand() * tones.length)];
  c.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 1400; i += 1) {
    c.fillStyle = `rgba(${rand() < 0.5 ? '0,0,0' : '255,240,220'}, ${rand() * 0.06})`;
    c.fillRect(rand() * 256, rand() * 256, 3 + rand() * 12, 2 + rand() * 8);
  }
  for (let row = 0; row < 2; row += 1) {
    for (let col = 0; col < 3; col += 1) {
      const x = 22 + col * 78;
      const y = 40 + row * 110;
      const lit = rand() < 0.55;
      c.fillStyle = '#2a211a';
      c.fillRect(x - 4, y - 4, 58, 76);
      if (lit) {
        const g = c.createLinearGradient(x, y, x, y + 68);
        g.addColorStop(0, '#ffcf7a');
        g.addColorStop(1, '#e08a3a');
        c.fillStyle = g;
      } else {
        c.fillStyle = '#141820';
      }
      c.fillRect(x, y, 50, 68);
      c.fillStyle = '#2a211a';
      c.fillRect(x + 23, y, 4, 68);
      c.fillRect(x, y + 32, 50, 4);
    }
  }
  return canvasTexture(canvas, true);
}

/** Painted depth marks for the gauge on the bridge pier. */
function gaugeTexture(kit: Kit): THREE.CanvasTexture {
  const canvas = kit.canvas2d(64, 512);
  const c = ctx2d(canvas);
  c.fillStyle = '#e9e2d0';
  c.fillRect(0, 0, 64, 512);
  for (let i = 0; i < 16; i += 1) {
    c.fillStyle = i < 3 ? '#c0281e' : '#1d1d1d';
    c.fillRect(0, i * 32, i % 2 === 0 ? 64 : 34, 6);
  }
  return canvasTexture(canvas, true);
}

/** A tiling normal map of choppy water, worked out from a noise field. */
function waterNormals(): THREE.DataTexture {
  const size = 256;
  const field = fbmField(size, 8, 4, 77);
  const data = new Uint8Array(size * size * 4);
  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      const i = y * size + x;
      const dx = field[y * size + ((x + 1) % size)] - field[y * size + ((x + size - 1) % size)];
      const dy = field[((y + 1) % size) * size + x] - field[((y + size - 1) % size) * size + x];
      const nx = -dx * 6;
      const ny = -dy * 6;
      const len = Math.hypot(nx, ny, 1);
      data[i * 4] = Math.round(((nx / len) * 0.5 + 0.5) * 255);
      data[i * 4 + 1] = Math.round(((ny / len) * 0.5 + 0.5) * 255);
      data[i * 4 + 2] = Math.round(((1 / len) * 0.5 + 0.5) * 255);
      data[i * 4 + 3] = 255;
    }
  }
  const texture = new THREE.DataTexture(data, size, size, THREE.RGBAFormat);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.needsUpdate = true;
  return texture;
}

export interface Market {
  terrain: Terrain;
  stalls: Stall[];
  lanterns: Lantern[];
  depots: Depot[];
  lanternGeometry: THREE.BufferGeometry;
  /** Drop a loose lantern at a spot. */
  dropLantern(index: number, x: number, z: number): void;
  openShortcut(stall: Stall): void;
  /** The storm reaches a stall: its awning tears down, its lanterns blow loose, or water pours in. */
  strike(stall: Stall): void;
  reset(seed: number): void;
  setLevel(level: number): void;
  /** Lightning, 0 to 1. */
  flash(amount: number): void;
  /** How bright the lightning is now, 0 to 1. */
  flashLevel(): number;
  update(dt: number, clock: number, focus: THREE.Vector3, wind: number): void;
  readonly playerLight: THREE.PointLight;
}

export function buildMarket(kit: Kit, scene: THREE.Scene): Market {
  const terrain = new Terrain().build();
  const high = kit.quality === 'high';
  const low = kit.quality === 'low';
  scene.background = new THREE.Color(0x0a0f17);
  scene.fog = new THREE.FogExp2(0x0b1119, low ? 0.03 : 0.024);

  // ---- light -----------------------------------------------------------------
  const hemi = new THREE.HemisphereLight(0x5c6f96, 0x22180f, 0.75);
  scene.add(hemi);
  const moon = new THREE.DirectionalLight(0x9db4e8, 0.65);
  moon.position.set(-18, 40, 22);
  moon.castShadow = true;
  const shadowSize = high ? 2048 : 1024;
  moon.shadow.mapSize.set(shadowSize, shadowSize);
  moon.shadow.camera.left = -30;
  moon.shadow.camera.right = 30;
  moon.shadow.camera.top = 30;
  moon.shadow.camera.bottom = -30;
  moon.shadow.camera.near = 1;
  moon.shadow.camera.far = 120;
  moon.shadow.bias = -0.0006;
  moon.shadow.normalBias = 0.05;
  scene.add(moon);
  scene.add(moon.target);

  const pool: THREE.PointLight[] = [];
  for (let i = 0; i < (low ? 3 : 5); i += 1) {
    const light = new THREE.PointLight(0xffa04a, 0, 13, 1.6);
    scene.add(light);
    pool.push(light);
  }
  const playerLight = new THREE.PointLight(0xffd29a, 14, 9, 1.5);
  scene.add(playerLight);

  // ---- materials -------------------------------------------------------------
  const paving = pavingTextures(kit, 3);
  paving.map.repeat.set(10, 1.2);
  paving.bump.repeat.set(10, 1.2);
  const ground = new THREE.MeshStandardMaterial({ map: paving.map, bumpMap: paving.bump, bumpScale: 1.2, roughness: 0.35, metalness: 0.05, color: 0x9a948a });
  const stone = stoneTexture(kit, 9);
  stone.repeat.set(1, 1);
  const wall = new THREE.MeshStandardMaterial({ map: stone, roughness: 0.55, color: 0x8a8c90 });
  const wood = new THREE.MeshStandardMaterial({ color: 0x5b3b22, roughness: 0.7 });
  const darkWood = new THREE.MeshStandardMaterial({ color: 0x3a2616, roughness: 0.8 });
  const plank = new THREE.MeshStandardMaterial({ color: 0x8a6238, roughness: 0.6 });
  const roof = new THREE.MeshStandardMaterial({ color: 0x4a2a22, roughness: 0.6, flatShading: true });
  const bagMaterial = new THREE.MeshStandardMaterial({ color: 0xb59a6a, roughness: 0.95 });
  const glowMap = glowTexture(kit);

  // ---- terraces and walls ----------------------------------------------------
  for (let k = 0; k < TERRACES; k += 1) {
    const front = terraceFront(k);
    const back = k === TERRACES - 1 ? -60 : terraceBack(k);
    const top = terraceY(k);
    const depth = front - back;
    const slab = new THREE.Mesh(new THREE.BoxGeometry(WORLD_X * 2, top + 5, depth), ground);
    slab.position.set(0, (top - 5) / 2, (front + back) / 2);
    slab.receiveShadow = true;
    scene.add(slab);
    // A kerb along the front edge.
    const kerb = new THREE.Mesh(new THREE.BoxGeometry(WORLD_X * 2, 0.25, 0.4), wall);
    kerb.position.set(0, top + 0.12, front - 0.2);
    kerb.castShadow = true;
    kerb.receiveShadow = true;
    if (k > 0) scene.add(kerb);
  }
  // The quay wall down to the river.
  const quay = new THREE.Mesh(new THREE.BoxGeometry(WORLD_X * 2, 3.4, 0.8), wall);
  quay.position.set(0, terraceY(0) - 1.6, RIVER_Z + 0.4);
  quay.receiveShadow = true;
  scene.add(quay);

  // Retaining walls, built in segments so a shortcut can open through each of them.
  const segmentsPerBand = Math.round((WORLD_X * 2) / SEGMENT);
  const wallGeometry = new THREE.BoxGeometry(SEGMENT, 1, BAND);
  const walls = new THREE.InstancedMesh(wallGeometry, wall, segmentsPerBand * (TERRACES - 1));
  walls.castShadow = true;
  walls.receiveShadow = true;
  const segmentHeight: number[] = [];
  const segmentShown: number[] = [];
  const m4 = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const v3 = new THREE.Vector3();
  const s3 = new THREE.Vector3();
  const placeSegment = (index: number, shown: number) => {
    const band = Math.floor(index / segmentsPerBand);
    const i = index % segmentsPerBand;
    const x = -WORLD_X + SEGMENT * (i + 0.5);
    const top = terraceY(band + 1);
    const bottom = terraceY(band) - 0.5;
    const height = (top - bottom) * shown + 0.001;
    v3.set(x, bottom + height / 2 - (1 - shown) * 0.5, terraceBack(band) - BAND / 2);
    s3.set(1, height, 1);
    m4.compose(v3, q, s3);
    walls.setMatrixAt(index, m4);
    segmentShown[index] = shown;
  };
  for (let index = 0; index < walls.count; index += 1) {
    segmentHeight.push(1);
    placeSegment(index, 1);
  }
  scene.add(walls);
  const segmentsIn = (band: number, x0: number, x1: number): number[] => {
    const list: number[] = [];
    for (let i = 0; i < segmentsPerBand; i += 1) {
      const x = -WORLD_X + SEGMENT * (i + 0.5);
      if (x > x0 && x < x1) list.push(band * segmentsPerBand + i);
    }
    return list;
  };

  const buildStairs = (band: number, x0: number, x1: number, material: THREE.Material): THREE.Group => {
    const group = new THREE.Group();
    const width = x1 - x0;
    const steps = 7;
    const base = terraceY(band) - 0.6;
    for (let s = 0; s < steps; s += 1) {
      const top = terraceY(band) + ((s + 1) / steps) * RISE;
      const step = new THREE.Mesh(new THREE.BoxGeometry(width, top - base, BAND / steps + 0.02), material);
      step.position.set((x0 + x1) / 2, (top + base) / 2, terraceBack(band) - (s + 0.5) * (BAND / steps));
      step.castShadow = true;
      step.receiveShadow = true;
      group.add(step);
    }
    // Rails on both sides.
    for (const side of [x0 + 0.1, x1 - 0.1]) {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.12, Math.hypot(BAND, RISE) + 0.3), darkWood);
      rail.position.set(side, terraceY(band) + RISE / 2 + 1.0, terraceBack(band) - BAND / 2);
      rail.rotation.x = Math.atan2(RISE, BAND);
      group.add(rail);
      for (const z of [terraceBack(band) - 0.1, terraceBack(band) - BAND + 0.1]) {
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 1.1, 6), darkWood);
        post.position.set(side, (z === terraceBack(band) - 0.1 ? terraceY(band) : terraceY(band + 1)) + 0.55, z);
        group.add(post);
      }
    }
    return group;
  };

  // The switchback street's own stairs.
  for (const o of terrain.openings) {
    const x0 = Math.max(o.x0, -WORLD_X);
    const x1 = Math.min(o.x1, WORLD_X);
    scene.add(buildStairs(o.band, x0, x1, wall));
    for (const index of segmentsIn(o.band, x0, x1)) placeSegment(index, 0);
  }

  // ---- stalls ----------------------------------------------------------------
  const stalls: Stall[] = [];
  const shortcuts: Shortcut[] = [];
  const depots: Depot[] = [];
  const goodsGeometry = new THREE.IcosahedronGeometry(0.13, 0);
  const goods = new THREE.InstancedMesh(goodsGeometry, new THREE.MeshStandardMaterial({ roughness: 0.6 }), 12 * 14);
  goods.castShadow = true;
  let goodsCount = 0;
  const lanternGeometry = new THREE.CylinderGeometry(0.17, 0.17, 0.36, 10, 1);
  lanternGeometry.scale(1, 1, 1);
  const postGeometry = new THREE.CylinderGeometry(0.07, 0.07, 2.6, 6);
  const bagGeometry = new THREE.SphereGeometry(0.42, 10, 6);
  bagGeometry.scale(1, 0.42, 0.6);
  const lanternMaterials: THREE.MeshStandardMaterial[] = [];
  const rand = makeRng(41);

  for (let index = 0; index < 12; index += 1) {
    const terrace = Math.floor(index / 3);
    const slot = index % 3;
    const xs = terrace % 2 === 0 ? [-18, 0, 16] : [-16, 2, 18];
    const x = xs[slot];
    const z = terraceMid(terrace) - 1;
    const floor = terraceY(terrace);
    const colour = new THREE.Color(STALL_COLOURS[index]);
    const kind = KINDS[index];
    const group = new THREE.Group();
    group.position.set(x, floor, z);
    scene.add(group);

    const deck = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.16, 2.6), darkWood);
    deck.position.y = 0.08;
    deck.receiveShadow = true;
    deck.castShadow = true;
    group.add(deck);
    for (const px of [-1.7, 1.7]) {
      for (const pz of [-1.2, 1.2]) {
        const post = new THREE.Mesh(postGeometry, wood);
        post.position.set(px, 1.3, pz);
        post.castShadow = true;
        group.add(post);
      }
    }
    const counter = new THREE.Mesh(new THREE.BoxGeometry(3.3, 0.95, 0.7), wood);
    counter.position.set(0, 0.62, 0.8);
    counter.castShadow = true;
    counter.receiveShadow = true;
    group.add(counter);
    const shelf = new THREE.Mesh(new THREE.BoxGeometry(3.2, 1.4, 0.5), darkWood);
    shelf.position.set(0, 0.85, -0.95);
    shelf.castShadow = true;
    group.add(shelf);
    const beam = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.12, 0.12), darkWood);
    beam.position.set(0, 2.4, 1.2);
    group.add(beam);
    for (let g = 0; g < 14; g += 1) {
      const onCounter = g < 9;
      v3.set(x + (onCounter ? -1.35 + (g / 8) * 2.7 : -1.2 + ((g - 9) / 4) * 2.4) + (rand() - 0.5) * 0.12, floor + (onCounter ? 1.2 : 1.66), z + (onCounter ? 0.8 + (rand() - 0.5) * 0.3 : -0.95));
      s3.setScalar(0.7 + rand() * 0.6);
      m4.compose(v3, q, s3);
      goods.setMatrixAt(goodsCount, m4);
      goods.setColorAt(goodsCount, new THREE.Color().setHSL((index * 0.13 + rand() * 0.25) % 1, 0.65, 0.45));
      goodsCount += 1;
    }

    const awningPivot = new THREE.Group();
    awningPivot.position.set(0, 2.7, -1.3);
    const cloth = new THREE.Mesh(
      new THREE.PlaneGeometry(4, 3.2, 8, 6).rotateX(-Math.PI / 2).translate(0, 0, 1.6),
      new THREE.MeshStandardMaterial({ map: awningTexture(kit, colour, index * 7 + 3), side: THREE.DoubleSide, roughness: 0.75 }),
    );
    cloth.castShadow = true;
    awningPivot.add(cloth);
    group.add(awningPivot);

    // The stall's own hanging lamp, which glows once the stall is safe.
    const glow = new THREE.MeshStandardMaterial({ color: 0x2a1a10, emissive: new THREE.Color(0xff9a3a), emissiveIntensity: 0.3, roughness: 0.4 });
    lanternMaterials.push(glow);
    const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.2, 12, 8), glow);
    lamp.position.set(0, 2.05, 1.2);
    group.add(lamp);

    const bagMeshes: THREE.Mesh[] = [];
    if (kind === 'sandbag') {
      for (let b = 0; b < NEED_BAGS; b += 1) {
        const bag = new THREE.Mesh(bagGeometry, bagMaterial);
        // Three along the front, the fourth on top of them.
        bag.position.set(b < 3 ? -1.0 + b * 1.0 : 0, b < 3 ? 0.2 + (b === 1 ? 0.02 : 0) : 0.52, 1.75);
        bag.rotation.y = (rand() - 0.5) * 0.3;
        bag.castShadow = true;
        bag.visible = false;
        group.add(bag);
        bagMeshes.push(bag);
      }
    }
    const hookLanterns: THREE.Mesh[] = [];
    if (kind === 'lantern') {
      for (let l = 0; l < NEED_LANTERNS; l += 1) {
        const mat = new THREE.MeshStandardMaterial({ color: colour, emissive: colour, emissiveIntensity: 1.6, roughness: 0.5 });
        const hung = new THREE.Mesh(lanternGeometry, mat);
        hung.position.set(-1.2 + l * 1.2, 2.05, 1.25);
        hung.visible = false;
        group.add(hung);
        hookLanterns.push(hung);
      }
    }

    // A shortcut through the wall above this stall, opened when it is saved.
    let opening: Opening | null = null;
    if (terrace < TERRACES - 1) {
      opening = { band: terrace, x0: x - 2, x1: x + 2, open: false };
      terrain.openings.push(opening);
      const stairs = buildStairs(terrace, x - 2, x + 2, plank);
      stairs.visible = false;
      scene.add(stairs);
      shortcuts.push({ opening, stairs, segments: segmentsIn(terrace, x - 2, x + 2), band: terrace, rise: 0 });
    }
    terrain.blocks.push({ x0: x - 1.8, z0: z - 1.3, x1: x + 1.8, z1: z + 1.3 });

    stalls.push({
      index, name: NAMES[index], kind, terrace, x, z, floor, color: colour,
      saved: false, lost: false, crank: 0, bags: 0, hung: 0, opening, group, awningPivot, bagMeshes, hookLanterns, glow,
      raise: 1, sink: 0, atRisk: false,
    });
  }
  goods.count = goodsCount;
  goods.instanceMatrix.needsUpdate = true;
  if (goods.instanceColor) goods.instanceColor.needsUpdate = true;
  scene.add(goods);

  // ---- sandbag depots --------------------------------------------------------
  for (let k = 0; k < TERRACES - 1; k += 1) {
    const x = k % 2 === 0 ? 8 : -7;
    const z = terraceMid(k) - 1.2;
    depots.push({ x, z, terrace: k, terraceY: terraceY(k) });
    terrain.posts.push({ x, z, r: 1.0 });
    const pile = new THREE.Group();
    for (let b = 0; b < 9; b += 1) {
      const layer = b < 5 ? 0 : b < 8 ? 1 : 2;
      const inLayer = layer === 0 ? b : layer === 1 ? b - 5 : 0;
      const across = layer === 0 ? 5 : layer === 1 ? 3 : 1;
      const bag = new THREE.Mesh(bagGeometry, bagMaterial);
      bag.position.set((inLayer - (across - 1) / 2) * 0.42, 0.18 + layer * 0.3, (rand() - 0.5) * 0.3);
      bag.rotation.y = Math.PI / 2 + (rand() - 0.5) * 0.4;
      bag.castShadow = true;
      bag.receiveShadow = true;
      pile.add(bag);
    }
    pile.position.set(x, terraceY(k), z);
    scene.add(pile);
    const sign = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 2.2, 5), darkWood);
    sign.position.set(x + 1.1, terraceY(k) + 1.1, z);
    scene.add(sign);
    const flag = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.45), new THREE.MeshStandardMaterial({ color: 0x3f7fd0, emissive: 0x1d4f9a, emissiveIntensity: 0.8, side: THREE.DoubleSide }));
    flag.position.set(x + 1.47, terraceY(k) + 1.95, z);
    scene.add(flag);
  }

  // ---- loose lanterns --------------------------------------------------------
  const lanterns: Lantern[] = [];
  const looseMaterials: THREE.MeshStandardMaterial[] = [];
  for (const stall of stalls) {
    if (stall.kind !== 'lantern') continue;
    for (let l = 0; l < NEED_LANTERNS; l += 1) {
      const mat = new THREE.MeshStandardMaterial({ color: stall.color, emissive: stall.color, emissiveIntensity: 1.8, roughness: 0.5 });
      looseMaterials.push(mat);
      const mesh = new THREE.Group();
      const body = new THREE.Mesh(lanternGeometry, mat);
      body.castShadow = true;
      mesh.add(body);
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.18, 0.08, 10), darkWood);
      cap.position.y = 0.22;
      mesh.add(cap);
      const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowMap, color: stall.color, transparent: true, opacity: 0.5, blending: THREE.AdditiveBlending, depthWrite: false }));
      halo.scale.setScalar(1.4);
      mesh.add(halo);
      scene.add(mesh);
      lanterns.push({ x: 0, y: 0, z: 0, held: false, gone: false, mesh, home: stall.index });
    }
  }

  // ---- lamp posts and strings of lights --------------------------------------
  const bulbGeometry = new THREE.SphereGeometry(0.07, 6, 4);
  const bulbMaterial = new THREE.MeshBasicMaterial({ color: 0xffffff });
  const bulbs = new THREE.InstancedMesh(bulbGeometry, bulbMaterial, 900);
  let bulbCount = 0;
  const lampHead = new THREE.MeshStandardMaterial({ color: 0x1a1a1a, emissive: 0xffc27a, emissiveIntensity: 2.2 });
  /** Each bulb's resting place, its terrace and how far along its string it hangs (0 at a post, 1 mid-span). */
  const bulbRest: { x: number; y: number; z: number; k: number; sag: number }[] = [];
  for (let k = 0; k < TERRACES; k += 1) {
    const y = terraceY(k);
    const z = terraceFront(k) - 0.6;
    const posts = k === TERRACES - 1 ? [-24, -6, 6, 24] : [-25, -8, 9, 25];
    for (const x of posts) {
      if (k === 0 && x === 9) continue;
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.11, 4.6, 6), darkWood);
      pole.position.set(x, y + 2.3, z);
      pole.castShadow = true;
      scene.add(pole);
      const head = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.42, 0.34), lampHead);
      head.position.set(x, y + 4.5, z);
      scene.add(head);
      terrain.posts.push({ x, z, r: 0.25 });
    }
    // Strings of bulbs sagging across the street, swaying in the wind.
    for (let s = 0; s < 3 && bulbCount < bulbs.count - 40; s += 1) {
      const sz = terraceMid(k) + 3.2 - s * 0.4;
      const x0 = -32 + s * 3;
      const x1 = 32 - s * 2;
      const count = 36;
      for (let b = 0; b <= count && bulbCount < bulbs.count; b += 1) {
        const t = b / count;
        v3.set(x0 + (x1 - x0) * t, y + 4.4 - Math.sin(t * Math.PI) * 1.1 - s * 0.25, sz + Math.sin(t * Math.PI * 3) * 0.6);
        s3.setScalar(1);
        m4.compose(v3, q, s3);
        bulbs.setMatrixAt(bulbCount, m4);
        bulbRest.push({ x: v3.x, y: v3.y, z: v3.z, k: k + s * 0.37, sag: Math.sin(t * Math.PI) });
        const hue = [0.08, 0.02, 0.13, 0.95, 0.55][(b + s) % 5];
        bulbs.setColorAt(bulbCount, new THREE.Color().setHSL(hue, 0.9, 0.62).multiplyScalar(2.2));
        bulbCount += 1;
      }
    }
  }
  bulbs.count = bulbCount;
  bulbs.instanceMatrix.needsUpdate = true;
  if (bulbs.instanceColor) bulbs.instanceColor.needsUpdate = true;
  scene.add(bulbs);

  // ---- houses along both sides and the temple at the top ---------------------
  const houseMaterials = [0, 1, 2, 3].map((i) => new THREE.MeshStandardMaterial({ map: houseTexture(kit, 100 + i), roughness: 0.85, emissive: 0xffffff, emissiveMap: houseTexture(kit, 100 + i), emissiveIntensity: 0.0 }));
  for (const m of houseMaterials) m.emissiveIntensity = 0.35;
  for (let k = 0; k < TERRACES; k += 1) {
    for (const side of [-1, 1]) {
      if (k === 0 && side === 1) continue;
      const width = 6 + rand() * 3;
      const height = 4.5 + rand() * 3;
      const depth = TERRACE_DEPTH_SAFE;
      const house = new THREE.Mesh(new THREE.BoxGeometry(width, height, depth), houseMaterials[Math.floor(rand() * 4)]);
      const x = side * (HALF_X + 1.2 + width / 2 + 0.6);
      house.position.set(x, terraceY(k) + height / 2, terraceMid(k));
      house.castShadow = true;
      house.receiveShadow = true;
      scene.add(house);
      const cap = new THREE.Mesh(new THREE.ConeGeometry(Math.max(width, depth) * 0.75, 2.4, 4).rotateY(Math.PI / 4), roof);
      cap.scale.set(width / Math.max(width, depth), 1, depth / Math.max(width, depth));
      cap.position.set(x, terraceY(k) + height + 1.2, terraceMid(k));
      cap.castShadow = true;
      scene.add(cap);
    }
  }
  // A row of houses behind the temple terrace.
  for (let i = 0; i < 7; i += 1) {
    const width = 7 + rand() * 3;
    const height = 6 + rand() * 5;
    const x = -36 + i * 12 + (rand() - 0.5) * 2;
    if (Math.abs(x) < 9) continue;
    const house = new THREE.Mesh(new THREE.BoxGeometry(width, height, 7), houseMaterials[i % 4]);
    house.position.set(x, terraceY(TERRACES - 1) + height / 2, terraceBack(TERRACES - 1) - 5);
    house.castShadow = true;
    scene.add(house);
    const cap = new THREE.Mesh(new THREE.ConeGeometry(width * 0.78, 2.6, 4).rotateY(Math.PI / 4), roof);
    cap.position.set(x, terraceY(TERRACES - 1) + height + 1.3, terraceBack(TERRACES - 1) - 5);
    scene.add(cap);
  }
  // The temple.
  const templeY = terraceY(TERRACES - 1);
  const templeZ = terraceBack(TERRACES - 1) - 2;
  const plinth = new THREE.Mesh(new THREE.BoxGeometry(12, 1, 6), wall);
  plinth.position.set(0, templeY + 0.5, templeZ);
  plinth.receiveShadow = true;
  scene.add(plinth);
  for (const px of [-5, -1.7, 1.7, 5]) {
    const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.34, 4.4, 10), new THREE.MeshStandardMaterial({ color: 0x9a2a1e, roughness: 0.5 }));
    pillar.position.set(px, templeY + 3.2, templeZ + 2.2);
    pillar.castShadow = true;
    scene.add(pillar);
  }
  for (let tier = 0; tier < 3; tier += 1) {
    const r = 9 - tier * 2.4;
    const t = new THREE.Mesh(new THREE.ConeGeometry(r, 1.8, 4, 1, true).rotateY(Math.PI / 4), roof);
    t.scale.set(1, 1, 0.6);
    t.position.set(0, templeY + 6.2 + tier * 1.7, templeZ);
    t.castShadow = true;
    scene.add(t);
  }
  const shrineGlow = new THREE.PointLight(0xff8a3a, 22, 16, 1.6);
  shrineGlow.position.set(0, templeY + 3, templeZ + 2.5);
  scene.add(shrineGlow);
  terrain.blocks.push({ x0: -6, z0: templeZ - 3, x1: 6, z1: templeZ + 2.6 });

  // ---- the river, the far bank and the bridge --------------------------------
  // The far bank stays low and flat by the water, so the river reads as open water from the market,
  // then climbs into rolling hills. bz is metres back from the bank's near edge (20 m short of the river).
  const bankY = (bx: number, bz: number): number => {
    const roll = Math.min(1, Math.max(0, (bz - 14) / 12));
    return Math.max(0, bz - 16) * 0.34 + roll * (Math.sin(bx * 0.11) * 1.4 + Math.sin(bx * 0.033 + 1) * 3) - 2.4;
  };
  const bed = new THREE.Mesh(new THREE.BoxGeometry(400, 1, 60), new THREE.MeshStandardMaterial({ color: 0x1a1712, roughness: 1 }));
  bed.position.set(0, -3, RIVER_Z + 30);
  scene.add(bed);
  const bankShape = new THREE.PlaneGeometry(240, 60, 48, 12).rotateX(-Math.PI / 2);
  const bankPos = bankShape.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < bankPos.count; i += 1) {
    const bz = bankPos.getZ(i) + 30;
    const bx = bankPos.getX(i);
    bankPos.setY(i, bankY(bx, bz));
  }
  bankShape.computeVertexNormals();
  const bank = new THREE.Mesh(bankShape, new THREE.MeshStandardMaterial({ color: 0x1d2a1c, roughness: 1 }));
  bank.position.set(0, 0, RIVER_Z + 20);
  bank.receiveShadow = true;
  scene.add(bank);
  const treeGeometry = new THREE.IcosahedronGeometry(1.8, 0);
  const trees = new THREE.InstancedMesh(treeGeometry, new THREE.MeshStandardMaterial({ color: 0x1f3a22, roughness: 0.9, flatShading: true }), 60);
  for (let i = 0; i < 60; i += 1) {
    const tx = -110 + i * 3.7 + (rand() - 0.5) * 3;
    const tz = RIVER_Z + 26 + rand() * 30;
    const ty = bankY(tx, tz - RIVER_Z - 20) + 0.5;
    v3.set(tx, ty, tz);
    s3.set(1 + rand(), 1.4 + rand() * 1.4, 1 + rand());
    m4.compose(v3, q, s3);
    trees.setMatrixAt(i, m4);
  }
  scene.add(trees);

  const bridgeX = 41;
  const bridge = new THREE.Group();
  const deck = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.5, 30), wall);
  deck.position.set(0, BRIDGE_LEVEL + 0.25, RIVER_Z + 13);
  bridge.add(deck);
  for (const pz of [RIVER_Z + 4, RIVER_Z + 12, RIVER_Z + 20]) {
    const pier = new THREE.Mesh(new THREE.BoxGeometry(3.6, BRIDGE_LEVEL + 3, 1.6), wall);
    pier.position.set(0, (BRIDGE_LEVEL - 3) / 2, pz);
    pier.castShadow = true;
    bridge.add(pier);
  }
  for (let r = 0; r < 14; r += 1) {
    for (const side of [-1.95, 1.95]) {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.8, 0.18), darkWood);
      rail.position.set(side, BRIDGE_LEVEL + 0.9, RIVER_Z + 0.5 + r * 2.1);
      bridge.add(rail);
    }
  }
  for (const pz of [RIVER_Z + 1, RIVER_Z + 13, RIVER_Z + 25]) {
    const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.25, 10, 8), lampHead);
    lamp.position.set(1.95, BRIDGE_LEVEL + 1.6, pz);
    bridge.add(lamp);
  }
  const gauge = new THREE.Mesh(new THREE.BoxGeometry(0.5, BRIDGE_LEVEL + 2.5, 0.12), new THREE.MeshStandardMaterial({ map: gaugeTexture(kit), roughness: 0.6 }));
  gauge.position.set(-1.9, (BRIDGE_LEVEL - 2.5) / 2, RIVER_Z + 3.15);
  bridge.add(gauge);
  bridge.position.x = bridgeX;
  scene.add(bridge);
  const bridgeLight = new THREE.PointLight(0xffc27a, 18, 18, 1.6);
  bridgeLight.position.set(bridgeX, BRIDGE_LEVEL + 2.2, RIVER_Z + 6);
  scene.add(bridgeLight);

  // ---- the flood ----------------------------------------------------------------
  const normals = waterNormals();
  normals.repeat.set(24, 24);
  const water = new THREE.Mesh(
    new THREE.PlaneGeometry(260, 200, 1, 1).rotateX(-Math.PI / 2),
    new THREE.MeshStandardMaterial({ color: 0x2c3530, roughness: 0.12, metalness: 0.35, transparent: true, opacity: 0.86, normalMap: normals, normalScale: new THREE.Vector2(0.6, 0.6), envMap: reflections(kit), envMapIntensity: low ? 0.6 : 0.9 }),
  );
  water.position.set(0, 0, 20);
  water.receiveShadow = true;
  scene.add(water);

  let flashLevel = 0;
  const near: Stall[] = [];
  const bulbMatrix = new THREE.Matrix4();
  const warmLamp = new THREE.Color(0xffb060);
  const kitMotion = kit.reducedMotion ? 0.3 : 1;
  const scatterRng = makeRng(977);
  /** Blows a stall's lanterns loose across its own terrace, 6 to 12 m away. */
  const scatter = (l: Lantern, r: () => number) => {
    const home = stalls[l.home];
    let x = home.x;
    let z = home.z + 3;
    for (let attempt = 0; attempt < 60; attempt += 1) {
      const a = r() * Math.PI * 2;
      const d = (attempt < 40 ? 6 : 4) + r() * 6;
      const cx = home.x + Math.cos(a) * d;
      const cz = home.z + Math.sin(a) * d;
      if (terrain.terraceAt(cz) !== home.terrace || !terrain.walkable(cx, cz, 0.6)) continue;
      x = cx;
      z = cz;
      break;
    }
    l.x = x;
    l.z = z;
    l.y = terrain.groundY(x, z);
  };

  const market: Market = {
    terrain, stalls, lanterns, depots, lanternGeometry, playerLight,
    dropLantern(index, x, z) {
      const l = lanterns[index];
      l.held = false;
      l.x = x;
      l.z = z;
      l.y = terrain.groundY(x, z);
    },
    openShortcut(stall) {
      for (const s of shortcuts) {
        if (s.opening !== stall.opening) continue;
        s.opening.open = true;
        s.stairs.visible = true;
      }
    },
    reset(seed) {
      const r = makeRng(seed);
      terrain.reset();
      for (const s of shortcuts) {
        s.rise = 0;
        s.stairs.visible = false;
        s.stairs.position.y = -RISE - 0.5;
        for (const index of s.segments) placeSegment(index, 1);
      }
      walls.instanceMatrix.needsUpdate = true;
      for (const stall of stalls) {
        stall.saved = false;
        stall.lost = false;
        stall.crank = 0;
        stall.bags = 0;
        stall.hung = 0;
        stall.raise = 1;
        stall.atRisk = false;
        stall.sink = 0;
        for (const b of stall.bagMeshes) b.visible = false;
        // Secure until the storm reaches it: the lanterns still on their hooks.
        for (const h of stall.hookLanterns) h.visible = true;
        stall.group.rotation.set(0, 0, 0);
        stall.group.position.y = stall.floor;
      }
      for (const l of lanterns) {
        scatter(l, r);
        l.held = false;
        l.gone = true;
        l.mesh.visible = false;
      }
    },
    strike(stall) {
      stall.atRisk = true;
      if (stall.kind === 'awning') stall.crank = 0;
      if (stall.kind === 'lantern') {
        for (const h of stall.hookLanterns) h.visible = false;
        for (const l of lanterns) {
          if (l.home !== stall.index) continue;
          scatter(l, scatterRng);
          l.held = false;
          l.gone = false;
        }
      }
    },
    setLevel(level) {
      water.position.y = level;
    },
    flash(amount) {
      flashLevel = Math.max(flashLevel, amount);
    },
    flashLevel() {
      return flashLevel;
    },
    update(dt, clock, focus, wind) {
      flashLevel = Math.max(0, flashLevel - dt * 3);
      hemi.intensity = 0.75 + flashLevel * 3.5;
      moon.intensity = 0.65 + flashLevel * 4;
      moon.position.set(focus.x - 18, 40, focus.z + 22);
      moon.target.position.set(focus.x, 0, focus.z);
      normals.offset.set(clock * 0.012, clock * 0.03);

      // Awnings, sinking lost stalls, and the lamps.
      for (const stall of stalls) {
        const raisedTarget = stall.lost ? 0 : stall.kind === 'awning' ? (stall.saved || !stall.atRisk ? 1 : stall.crank) : 1;
        stall.raise += (raisedTarget - stall.raise) * Math.min(1, dt * 6);
        const flap = (stall.saved ? 0.02 : 0.08) * Math.sin(clock * (3 + stall.index * 0.3) + stall.index) * (0.5 + wind);
        stall.awningPivot.rotation.x = 1.3 - stall.raise * 1.0 + flap + (stall.lost ? 0.25 : 0);
        if (stall.lost) {
          stall.sink = Math.min(1, stall.sink + dt * 0.5);
          stall.group.rotation.z = stall.sink * 0.09 * (stall.index % 2 === 0 ? 1 : -1);
        }
        const target = stall.lost ? 0 : stall.saved ? 3.2 : 0.35 + 0.15 * Math.sin(clock * 9 + stall.index);
        stall.glow.emissiveIntensity += (target - stall.glow.emissiveIntensity) * Math.min(1, dt * 5);
        for (let h = 0; h < stall.hookLanterns.length; h += 1) {
          const lantern = stall.hookLanterns[h];
          lantern.rotation.z = Math.sin(clock * 2.2 + h) * 0.15 * (0.4 + wind);
        }
      }

      // Shortcut stairs rise out of the wall, and the wall segments drop away.
      let wallsMoved = false;
      for (const s of shortcuts) {
        if (!s.opening.open || s.rise >= 1) continue;
        s.rise = Math.min(1, s.rise + dt * 1.4);
        const eased = 1 - Math.pow(1 - s.rise, 3);
        s.stairs.position.y = (-RISE - 0.5) * (1 - eased);
        for (const index of s.segments) placeSegment(index, 1 - eased);
        wallsMoved = true;
      }
      if (wallsMoved) walls.instanceMatrix.needsUpdate = true;

      // Loose lanterns bob, and drift once the water lifts them.
      for (const l of lanterns) {
        l.mesh.visible = !l.gone;
        if (l.gone || l.held) continue;
        const level = water.position.y;
        const groundY = terrain.groundY(l.x, l.z);
        if (level > groundY + 0.15) {
          const nx = l.x + Math.sin(clock * 0.3 + l.home) * 0.25 * dt;
          const nz = l.z + 0.35 * dt;
          if (terrain.walkable(nx, nz, 0.3)) { l.x = nx; l.z = nz; }
          l.y = level + 0.05 + Math.sin(clock * 2 + l.x) * 0.05;
        } else {
          l.y = groundY + 0.2;
        }
        l.mesh.position.set(l.x, l.y + 0.18, l.z);
        l.mesh.rotation.z = Math.sin(clock * 1.7 + l.x) * 0.2;
      }

      // The strings swing across the street, most at mid-span and harder in the gusts.
      const swing = kitMotion * (0.12 + wind * 0.35);
      for (let i = 0; i < bulbRest.length; i += 1) {
        const b = bulbRest[i];
        const phase = clock * 1.3 + b.k * 1.7;
        bulbMatrix.makeTranslation(b.x + Math.sin(phase * 0.7 + b.x * 0.05) * swing * 0.25 * b.sag, b.y + Math.abs(Math.sin(phase)) * swing * 0.3 * b.sag, b.z + Math.sin(phase) * swing * b.sag);
        bulbs.setMatrixAt(i, bulbMatrix);
      }
      bulbs.instanceMatrix.needsUpdate = true;
      for (const m of looseMaterials) m.emissiveIntensity = 1.6 + Math.sin(clock * 7 + m.id) * 0.25;

      // Lend the pool of point lights to the stalls nearest the runner.
      near.length = 0;
      for (const stall of stalls) if (!stall.lost) near.push(stall);
      near.sort((a, b) => Math.hypot(a.x - focus.x, a.z - focus.z) - Math.hypot(b.x - focus.x, b.z - focus.z));
      for (let i = 0; i < pool.length; i += 1) {
        const light = pool[i];
        const stall = near[i];
        if (!stall) { light.intensity = 0; continue; }
        light.position.set(stall.x, stall.floor + 2.0, stall.z + 1.6);
        light.color.copy(stall.color).lerp(warmLamp, 0.6);
        const want = stall.saved ? 26 : 8 + 3 * Math.sin(clock * 11 + i);
        light.intensity += (want - light.intensity) * Math.min(1, dt * 4);
      }
    },
  };
  return market;
}

/**
 * What the floodwater reflects: the night sky, the glow of the town in the haze, and rows of warm
 * lamps around the market. Rendered once into a prefiltered environment map, so the water
 * shimmers with lamp light as its ripples move.
 */
function reflections(kit: Kit): THREE.Texture {
  const room = new THREE.Scene();
  const domeGeometry = new THREE.SphereGeometry(50, 32, 16);
  const colours: number[] = [];
  const position = domeGeometry.getAttribute('position');
  const low = new THREE.Color(0x2a1d1a);
  const high = new THREE.Color(0x05080e);
  const c = new THREE.Color();
  for (let i = 0; i < position.count; i += 1) {
    const h = position.getY(i) / 50;
    c.copy(low).lerp(high, Math.min(1, Math.max(0, h * 1.8 + 0.1)));
    colours.push(c.r, c.g, c.b);
  }
  domeGeometry.setAttribute('color', new THREE.Float32BufferAttribute(colours, 3));
  room.add(new THREE.Mesh(domeGeometry, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide })));
  const lampGeometry = new THREE.SphereGeometry(0.9, 8, 6);
  const tints = [new THREE.Color(5, 2.6, 1.0), new THREE.Color(4.5, 3.4, 1.6), new THREE.Color(4, 1.4, 1.2), new THREE.Color(2.2, 3.2, 4.5)];
  for (let i = 0; i < 64; i += 1) {
    const a = (i / 64) * Math.PI * 2 + Math.sin(i * 12.9898) * 0.08;
    const y = 2 + ((i * 7) % 5) * 2.2;
    const lamp = new THREE.Mesh(lampGeometry, new THREE.MeshBasicMaterial({ color: tints[i % tints.length] }));
    lamp.position.set(Math.cos(a) * 40, y, Math.sin(a) * 40);
    room.add(lamp);
  }
  const pmrem = new THREE.PMREMGenerator(kit.renderer);
  const target = pmrem.fromScene(room, 0, 0.1, 120);
  pmrem.dispose();
  domeGeometry.dispose();
  lampGeometry.dispose();
  return target.texture;
}

const TERRACE_DEPTH_SAFE = 8.4;
