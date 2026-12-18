// Monsoon: a night market on a hillside as the monsoon breaks.
//
// The runner works the market's terraces while the river climbs the hill:
// cranking up awnings, carrying sandbags from the depots, and gathering the
// lanterns the wind tore loose. Each stall saved drops a stair through the
// retaining wall above it, a shortcut up the switchback street. Save eight
// before the flood reaches the bridge deck. Roof tiles fall, flood debris
// rides the water, and deep water saps the runner's strength.
//
// The rules are here. The place is in market.ts and terrain.ts, the runner in
// runner.ts, the tiles and debris in hazards.ts, the rain in weather.ts and the
// sound in sound.ts. A new game has no items: items.json is empty, nothing
// asks kit.owns, and there is no resume() and no preview.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import type { Game, GameDefinition, InputState, Kit, RunOptions } from '../platform/kit/types';
import { Hazards, type HazardEvents } from './hazards';
import { AWNING_SECONDS, buildMarket, NEED_BAGS, NEED_LANTERNS, type Stall } from './market';
import { clearOverlay, drawOverlay, type Marker } from './overlay';
import { Particles } from './particles';
import { buildRunner, type Carry } from './runner';
import { createSound } from './sound';
import { BRIDGE_LEVEL, terraceMid } from './terrain';
import { buildWeather } from './weather';

type Difficulty = 'standard' | 'calm' | 'deluge';
type Target = 'none' | 'crank' | 'bag' | 'hang' | 'takeBag' | 'takeLantern';

interface Tuning { floodSeconds: number; damage: number; hazardPace: number; warn: number }
const TUNING: Record<Difficulty, Tuning> = {
  standard: { floodSeconds: 340, damage: 0.2, hazardPace: 1, warn: 1.15 },
  calm: { floodSeconds: 410, damage: 0.15, hazardPace: 0.8, warn: 1.35 },
  deluge: { floodSeconds: 290, damage: 0.25, hazardPace: 1.25, warn: 0.95 },
};

const GOAL = 8;
const RADIUS = 0.4;
const SPEED = 6.4;
const CARRY_SLOW = 0.7;
const DASH_SPEED = 15;
const DASH_TIME = 0.18;
const DASH_RECHARGE = 2.8;
const MAX_DASH = 2;
const JUMP_SPEED = 6.4;
const GRAVITY = 19;
const START_X = 4;
const START_Z = terraceMid(0) + 2.5;
const START_LEVEL = 0.05;

const time2 = (t: number): string => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`;
const clamp01 = (v: number): number => Math.max(0, Math.min(1, v));

function setup(kit: Kit): Game {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(58, 16 / 9, 0.1, 400);
  kit.renderer.toneMappingExposure = 1.1;

  const market = buildMarket(kit, scene);
  const terrain = market.terrain;
  const particles = new Particles(kit.quality === 'low' ? 800 : 2000);
  scene.add(particles.points);
  const weather = buildWeather(scene, particles, kit.quality === 'low' ? 1400 : kit.quality === 'medium' ? 2600 : 4000);
  const hazards = new Hazards(scene, particles, terrain);
  const sound = createSound(kit);
  const runner = buildRunner();
  scene.add(runner.group);

  // ---- run state -----------------------------------------------------------
  const player = new THREE.Vector3(START_X, 0, START_Z);
  const velocity = new THREE.Vector3();
  const dashDirection = new THREE.Vector3();
  const focus = new THREE.Vector3(START_X, 2, START_Z);
  const moved = { x: 0, z: 0 };
  const carryColour = new THREE.Color(0xff7040);
  const viewSize = new THREE.Vector2();
  let tuning: Tuning = TUNING.standard;
  let difficulty: Difficulty = 'standard';
  let facing = Math.PI;
  let camYaw = 0;
  let camPitch = 0.42;
  let shake = 0;
  let time = 0;
  let clock = 0;
  let score = 0;
  let progress = 0;
  let health = 1;
  let level = START_LEVEL;
  let invulnerable = 0;
  let hurtFlash = 0;
  let sinceHurt = 10;
  let height = 0;
  let vy = 0;
  let dashCharges = MAX_DASH;
  let dashTimer = 0;
  let dashRefill = 0;
  let carry: Carry = 'none';
  let carriedLantern = -1;
  let saved = 0;
  let lost = 0;
  let bagsPlaced = 0;
  let lanternsHung = 0;
  let tileIn = 4;
  let debrisIn = 12;
  let tickIn = 0;
  let stepDistance = 0;
  let over = false;
  let started = false;
  let target: Target = 'none';
  let lastTarget: Target = 'none';
  let lastStall: Stall | null = null;
  let toldHeavy = false;
  let toldDeep = false;

  const floodAt = (t: number): number => {
    const u = t / tuning.floodSeconds;
    return START_LEVEL + (BRIDGE_LEVEL - START_LEVEL) * (0.55 * u + 0.45 * u * u);
  };
  const ground = (): number => terrain.groundY(player.x, player.z);
  const bestKey = (): string => `best-${difficulty}`;
  const stillDry = (): number => market.stalls.filter((s) => !s.saved && !s.lost).length;

  const dropCarried = (spill: boolean) => {
    if (carry === 'lantern' && carriedLantern >= 0) {
      market.dropLantern(carriedLantern, player.x, player.z);
    } else if (carry === 'sandbag' && spill) {
      particles.burst(player.x, ground() + 1, player.z, 16, 2, 1, 0.5, 0.7, 0.6, 0.4, -6);
    }
    carry = 'none';
    carriedLantern = -1;
  };

  const events: HazardEvents = {
    hurt(amount, fromX, fromZ, what) {
      if (over || invulnerable > 0) return false;
      health = Math.max(0, health - amount);
      invulnerable = 1.0;
      hurtFlash = 1;
      sinceHurt = 0;
      const d = Math.hypot(player.x - fromX, player.z - fromZ) || 1;
      velocity.x += ((player.x - fromX) / d) * 6;
      velocity.z += ((player.z - fromZ) / d) * 6;
      if (!kit.reducedMotion) shake = Math.max(shake, 0.3);
      sound.play('hit');
      if (carry !== 'none') {
        kit.hud.say(carry === 'sandbag' ? 'Knocked down. The sandbag split.' : 'Knocked down. You dropped the lantern.', 2.5);
        dropCarried(true);
      }
      for (const s of market.stalls) if (s.kind === 'awning' && !s.saved) s.crank = Math.max(0, s.crank - 0.35);
      particles.burst(player.x, ground() + 1.2, player.z, 12, 3, 0.6, 0.35, 1.6, 0.5, 0.3, -4);
      if (what === 'debris' && !toldDeep) { toldDeep = true; kit.hud.say('Debris rides the flood. Jump it, or keep out of deep water.', 4); }
      return true;
    },
    sound(name) { sound.play(name); },
  };

  const winRun = () => {
    over = true;
    progress = 1;
    const clearance = Math.max(0, BRIDGE_LEVEL - level);
    score += Math.round(health * 400 + clearance * 150);
    sound.play('win');
    kit.store.set(bestKey(), Math.max(Math.floor(score), Number(kit.store.get(bestKey())) || 0));
    kit.end({
      won: true,
      title: 'The market stands',
      reason: `Eight stalls saved with the water ${clearance.toFixed(1)} m under the bridge deck.`,
      results: [
        { label: 'Time', value: time2(time) },
        { label: 'Stalls saved', value: `${saved} of 12` },
        { label: 'Sandbags laid', value: String(bagsPlaced) },
        { label: 'Lanterns hung', value: String(lanternsHung) },
        { label: 'Bridge clearance', value: `${clearance.toFixed(1)} m` },
      ],
    });
  };

  const loseRun = (title: string, reason: string) => {
    over = true;
    sound.play('lose');
    dropCarried(false);
    particles.burst(player.x, ground() + 1, player.z, 40, 4, 1.2, 0.5, 0.6, 0.7, 0.9, -4);
    kit.store.set(bestKey(), Math.max(Math.floor(score), Number(kit.store.get(bestKey())) || 0));
    kit.end({
      won: false,
      title,
      reason,
      results: [
        { label: 'Time', value: time2(time) },
        { label: 'Stalls saved', value: `${saved} of ${GOAL}` },
        { label: 'Stalls lost', value: String(lost) },
        { label: 'Sandbags laid', value: String(bagsPlaced) },
        { label: 'Lanterns hung', value: String(lanternsHung) },
      ],
    });
  };

  const save = (stall: Stall) => {
    stall.saved = true;
    saved += 1;
    const clearance = Math.max(0, BRIDGE_LEVEL - level);
    score += 500 + Math.round(clearance * 40);
    health = Math.min(1, health + 0.15);
    dashCharges = MAX_DASH;
    sound.play('save');
    particles.burst(stall.x, stall.floor + 2.4, stall.z + 1, 70, 5, 2, 0.4, stall.color.r * 2.4, stall.color.g * 2.4, stall.color.b * 2.4, 1.5);
    if (saved >= GOAL) { winRun(); return; }
    if (stall.opening) {
      market.openShortcut(stall);
      setTimeout(() => sound.play('shortcut'), 250);
      kit.hud.say(`${stall.name} saved. A stair drops through the wall above it. ${GOAL - saved} to go.`, 4.5);
    } else {
      kit.hud.say(`${stall.name} saved. ${GOAL - saved} to go.`, 3.5);
    }
  };

  const nearestStall = (): Stall | null => {
    let best: Stall | null = null;
    let bestD = 3.4;
    for (const s of market.stalls) {
      if (s.saved || s.lost) continue;
      const d = Math.hypot(s.x - player.x, s.z + 1.4 - player.z);
      if (d < bestD) { bestD = d; best = s; }
    }
    return best;
  };

  const nearestLantern = (): number => {
    let best = -1;
    let bestD = 1.7;
    market.lanterns.forEach((l, i) => {
      if (l.held || l.gone) return;
      const d = Math.hypot(l.x - player.x, l.z - player.z);
      if (d < bestD && Math.abs(l.y - (ground() + height)) < 1.6) { bestD = d; best = i; }
    });
    return best;
  };

  const nearDepot = (): boolean => market.depots.some((d) => Math.hypot(d.x - player.x, d.z - player.z) < 2.3);

  const work = (input: InputState, dt: number): { stall: Stall | null; cranking: boolean } => {
    const stall = nearestStall();
    const lantern = carry === 'none' ? nearestLantern() : -1;
    target = 'none';
    if (height < 0.3) {
      if (carry === 'sandbag' && stall && stall.kind === 'sandbag') target = 'bag';
      else if (carry === 'lantern' && stall && stall.kind === 'lantern') target = 'hang';
      else if (carry === 'none' && stall && stall.kind === 'awning') target = 'crank';
      else if (carry === 'none' && lantern >= 0) target = 'takeLantern';
      else if (carry === 'none' && nearDepot()) target = 'takeBag';
    }
    const key = input.device === 'touch' ? 'Work' : input.device === 'gamepad' ? 'X' : 'E';
    if (target !== lastTarget || (stall !== lastStall && target !== 'none')) {
      if (target === 'crank' && stall) kit.hud.say(`Hold ${key} to crank up the ${stall.name} awning`, 2.5);
      else if (target === 'bag' && stall) kit.hud.say(`Press ${key} to lay a sandbag at the ${stall.name}`, 2.5);
      else if (target === 'hang' && stall) kit.hud.say(`Press ${key} to hang the lantern at the ${stall.name}`, 2.5);
      else if (target === 'takeBag') kit.hud.say(`Press ${key} to shoulder a sandbag`, 2.5);
      else if (target === 'takeLantern') kit.hud.say(`Press ${key} to pick up the lantern`, 2.5);
    }
    lastTarget = target;
    lastStall = stall;

    let cranking = false;
    if (target === 'crank' && stall && input.held('use')) {
      cranking = true;
      stall.crank = Math.min(1, stall.crank + dt / AWNING_SECONDS);
      tickIn -= dt;
      if (tickIn <= 0) { tickIn = 0.11; sound.play('tick'); }
      if (stall.crank >= 1) save(stall);
    } else if (input.pressed('use')) {
      if (target === 'bag' && stall) {
        carry = 'none';
        stall.bagMeshes[stall.bags].visible = true;
        stall.bags += 1;
        bagsPlaced += 1;
        score += 40;
        sound.play('place');
        particles.burst(stall.x, stall.floor + 0.3, stall.z + 1.7, 14, 1.5, 0.6, 0.6, 0.6, 0.5, 0.35, -6);
        if (stall.bags >= NEED_BAGS) save(stall); else kit.hud.say(`Sandbags: ${stall.bags} of ${NEED_BAGS} at the ${stall.name}`, 2.5);
      } else if (target === 'hang' && stall && carriedLantern >= 0) {
        market.lanterns[carriedLantern].gone = true;
        carry = 'none';
        carriedLantern = -1;
        stall.hookLanterns[stall.hung].visible = true;
        stall.hung += 1;
        lanternsHung += 1;
        score += 40;
        sound.play('hang');
        if (stall.hung >= NEED_LANTERNS) save(stall); else kit.hud.say(`Lanterns: ${stall.hung} of ${NEED_LANTERNS} at the ${stall.name}`, 2.5);
      } else if (target === 'takeBag') {
        carry = 'sandbag';
        sound.play('pick');
      } else if (target === 'takeLantern' && lantern >= 0) {
        carry = 'lantern';
        carriedLantern = lantern;
        market.lanterns[lantern].held = true;
        carryColour.copy(market.stalls[market.lanterns[lantern].home].color);
        sound.play('pick');
        sound.play('hang');
      } else if (carry !== 'none') {
        sound.play('drop');
        kit.hud.say(carry === 'sandbag' ? 'You dropped the sandbag.' : 'You set the lantern down.', 2);
        dropCarried(true);
      } else {
        sound.play('empty');
      }
    }
    if (!cranking) for (const s of market.stalls) if (s.kind === 'awning' && !s.saved && !s.lost && s !== stall) s.crank = Math.max(0, s.crank - dt * 0.05);
    return { stall, cranking };
  };

  const spawnHazards = (dt: number, storm: number) => {
    const pace = tuning.hazardPace;
    tileIn -= dt;
    if (tileIn <= 0) {
      tileIn = (6.2 - storm * 4) / pace;
      const lead = tuning.warn * 0.7;
      const a = Math.random() * Math.PI * 2;
      const r = Math.random() * 1.1;
      hazards.dropTile(player.x + velocity.x * lead + Math.cos(a) * r, player.z + velocity.z * lead + Math.sin(a) * r, tuning.warn, events);
      // Later in the storm the tiles come down in pairs.
      if (storm > 0.45 && Math.random() < storm * 0.6) {
        const b = Math.random() * Math.PI * 2;
        hazards.dropTile(player.x + Math.cos(b) * 3, player.z + Math.sin(b) * 3, tuning.warn + 0.3, events);
      }
    }
    debrisIn -= dt;
    if (debrisIn <= 0) {
      debrisIn = (8 - storm * 5) / pace;
      if (hazards.debrisAfloat < 2 + storm * 6) {
        for (let attempt = 0; attempt < 14; attempt += 1) {
          const a = Math.random() * Math.PI * 2;
          const r = 11 + Math.random() * 12;
          const x = player.x + Math.cos(a) * r;
          const z = player.z + Math.sin(a) * r;
          if (Math.abs(x) > 33 || z > 26.5 || terrain.groundY(x, z) > level - 0.6) continue;
          if (hazards.launch(x, z, player.x, player.z, 2 + Math.random() * 1.4 + storm)) sound.play('splash');
          break;
        }
      }
    }
  };

  const placeCamera = (dt: number, snap: boolean, distance: number) => {
    const fx = player.x;
    const fz = player.z;
    const fy = Math.max(ground() + height, level) + 1.5;
    if (snap) focus.set(fx, fy, fz); else focus.lerp(new THREE.Vector3(fx, fy, fz), 1 - Math.exp(-dt * 9));
    const flat = Math.cos(camPitch) * distance;
    let cx = focus.x + Math.sin(camYaw) * flat;
    let cz = focus.z + Math.cos(camYaw) * flat;
    cx = Math.max(-40, Math.min(40, cx));
    cz = Math.min(44, cz);
    let cy = focus.y + Math.sin(camPitch) * distance;
    cy = Math.max(cy, terrain.groundY(cx, cz) + 0.8, level + 0.6);
    camera.position.set(cx, cy, cz);
    if (shake > 0.001) {
      camera.position.x += (Math.random() - 0.5) * shake;
      camera.position.y += (Math.random() - 0.5) * shake;
      shake *= Math.max(0, 1 - dt * 7);
    }
    camera.lookAt(focus.x, focus.y + 0.6, focus.z);
  };

  /** Everything that moves whether or not a run is being played. */
  const animate = (dt: number, speed: number, cranking: boolean, storm: number, playing: boolean) => {
    clock += dt;
    const groundY = ground();
    const feet = groundY + height;
    runner.group.position.set(player.x, feet, player.z);
    runner.group.rotation.y = facing;
    const wade = clamp01((level - feet) / 1.1);
    runner.update(dt, { time: clock, speed, carry, carryColour, cranking, airborne: height > 0.05, dashing: dashTimer > 0, wade });
    runner.group.visible = !(invulnerable > 0 && !over && !kit.reducedMotion && Math.floor(clock * 14) % 2 === 0);
    if (carry === 'lantern' && carriedLantern >= 0) {
      const l = market.lanterns[carriedLantern];
      runner.group.updateMatrixWorld(true);
      const at = new THREE.Vector3();
      runner.hand.getWorldPosition(at);
      l.x = at.x;
      l.z = at.z;
      l.y = at.y;
      l.mesh.visible = false;
    }
    market.playerLight.position.set(player.x + Math.sin(facing) * 0.6, feet + 2.2, player.z + Math.cos(facing) * 0.6);
    market.playerLight.color.set(carry === 'lantern' ? carryColour : new THREE.Color(0xffd29a));
    market.playerLight.intensity = carry === 'lantern' ? 22 : 12;
    market.setLevel(level);
    weather.update(dt, clock, camera.position, storm, level);
    if (weather.strike > 0) {
      market.flash(kit.reducedMotion ? 0.12 : weather.strike);
      sound.thunder(0.3 + Math.random() * 1.4, weather.strike);
    }
    market.update(dt, clock, focus, weather.wind);
    kit.renderer.getDrawingBufferSize(viewSize);
    particles.update(dt, viewSize.y, camera.fov);
    sound.update(dt, { storm, wade, danger: clamp01((level - 1) / (BRIDGE_LEVEL - 1)), playing });
    // Ripples where the runner wades.
    if (wade > 0.05 && speed > 0.2 && Math.random() < dt * 20) {
      particles.emit({ x: player.x + (Math.random() - 0.5) * 0.6, y: level + 0.05, z: player.z + (Math.random() - 0.5) * 0.6, vx: (Math.random() - 0.5), vy: 1.2, vz: (Math.random() - 0.5), life: 0.4, size: 0.08, r: 0.6, g: 0.7, b: 0.8, lift: -7 });
    }
  };

  // ---- drawing, with a soft glow on everything bright ----------------------
  let composer: EffectComposer | null = null;
  const sized = new THREE.Vector2();
  let composedAt = '';
  const render = (renderer: THREE.WebGLRenderer) => {
    if (kit.quality === 'low') { renderer.render(scene, camera); return; }
    renderer.getDrawingBufferSize(sized);
    if (!composer) {
      const renderTarget = new THREE.WebGLRenderTarget(sized.x, sized.y, { type: THREE.HalfFloatType, samples: kit.quality === 'high' ? 4 : 0 });
      composer = new EffectComposer(renderer, renderTarget);
      composer.addPass(new RenderPass(scene, camera));
      composer.addPass(new UnrealBloomPass(new THREE.Vector2(sized.x / 2, sized.y / 2), 0.55, 0.6, 0.95));
      composer.addPass(new OutputPass());
    }
    const key = `${sized.x}x${sized.y}`;
    if (key !== composedAt) { composedAt = key; composer.setSize(sized.x, sized.y); }
    composer.render();
  };

  const game: Game = {
    scene,
    camera,
    render,
    start(options: RunOptions) {
      const choice = options.difficulty;
      difficulty = choice === 'calm' || choice === 'deluge' ? choice : 'standard';
      tuning = TUNING[difficulty];
      player.set(START_X, 0, START_Z);
      velocity.set(0, 0, 0);
      facing = Math.PI;
      camYaw = 0;
      camPitch = 0.42;
      time = 0; score = 0; progress = 0; health = 1; level = START_LEVEL; invulnerable = 0; hurtFlash = 0; sinceHurt = 10;
      height = 0; vy = 0; dashCharges = MAX_DASH; dashTimer = 0; dashRefill = 0;
      carry = 'none'; carriedLantern = -1; saved = 0; lost = 0; bagsPlaced = 0; lanternsHung = 0;
      tileIn = 4; debrisIn = 14; tickIn = 0; stepDistance = 0;
      target = 'none'; lastTarget = 'none'; lastStall = null; toldHeavy = false; toldDeep = false;
      over = false;
      started = true;
      market.reset(Math.floor(Math.random() * 100000));
      market.setLevel(level);
      hazards.clear();
      weather.reset();
      particles.clear();
      placeCamera(0, true, 8.5);
      const best = Number(kit.store.get(bestKey())) || 0;
      kit.hud.crosshair(false);
      kit.hud.say(`The river is rising. Save ${GOAL} stalls before it reaches the bridge.${best > 0 ? ` Best so far: ${best}.` : ''}`, 6);
    },
    update(dt: number, input: InputState) {
      time += dt;
      invulnerable = Math.max(0, invulnerable - dt);
      hurtFlash = Math.max(0, hurtFlash - dt * 2.5);
      sinceHurt += dt;
      const storm = clamp01(time / tuning.floodSeconds);
      level = floodAt(time);

      // Look and move.
      camYaw -= input.look.x;
      camPitch = Math.max(0.08, Math.min(1.2, camPitch - input.look.y));
      let wantX = -Math.sin(camYaw) * input.move.y + Math.cos(camYaw) * input.move.x;
      let wantZ = -Math.cos(camYaw) * input.move.y - Math.sin(camYaw) * input.move.x;
      const wantLength = Math.hypot(wantX, wantZ);
      if (wantLength > 1) { wantX /= wantLength; wantZ /= wantLength; }

      const { stall, cranking } = work(input, dt);
      if (cranking) { wantX *= 0.1; wantZ *= 0.1; }

      const groundY = ground();
      const depth = level - (groundY + height);
      let maxSpeed = SPEED * (carry === 'sandbag' ? CARRY_SLOW : 1);
      if (depth > 0 && height < 0.05) maxSpeed *= 1 - Math.min(0.55, depth * 0.5);

      // Dash and jump; a sandbag is too heavy for either.
      if (dashCharges < MAX_DASH) {
        dashRefill += dt;
        if (dashRefill >= DASH_RECHARGE) { dashRefill = 0; dashCharges += 1; sound.play('ready'); }
      } else dashRefill = 0;
      const heavy = carry === 'sandbag';
      if ((input.pressed('dash') || input.pressed('jump')) && heavy) {
        sound.play('empty');
        if (!toldHeavy) { toldHeavy = true; kit.hud.say('Too heavy to dash or jump with a sandbag.', 2.5); }
      }
      if (input.pressed('dash') && !heavy && dashCharges > 0 && dashTimer <= 0) {
        dashCharges -= 1;
        dashTimer = DASH_TIME;
        if (wantLength > 0.2) dashDirection.set(wantX, 0, wantZ).normalize(); else dashDirection.set(Math.sin(facing), 0, Math.cos(facing));
        invulnerable = Math.max(invulnerable, 0.3);
        sound.play('dash');
      }
      if (input.pressed('jump') && !heavy && height <= 0.001) { vy = JUMP_SPEED; sound.play('jump'); }
      if (height > 0 || vy > 0) {
        vy -= GRAVITY * dt;
        height += vy * dt;
        if (height <= 0) {
          height = 0;
          vy = 0;
          sound.play(level > groundY ? 'splash' : 'land');
        }
      }

      if (dashTimer > 0) {
        dashTimer -= dt;
        velocity.copy(dashDirection).multiplyScalar(DASH_SPEED * (depth > 0.3 ? 0.7 : 1));
        for (let i = 0; i < 2; i += 1) particles.emit({ x: player.x + (Math.random() - 0.5) * 0.5, y: groundY + height + 0.3 + Math.random(), z: player.z + (Math.random() - 0.5) * 0.5, vx: 0, vy: 0.3, vz: 0, life: 0.4, size: 0.22, r: 1.4, g: 1.1, b: 0.3 });
      } else {
        const ease = Math.min(1, dt * (height > 0 ? 4 : 12));
        velocity.x += (wantX * maxSpeed - velocity.x) * ease;
        velocity.z += (wantZ * maxSpeed - velocity.z) * ease;
      }
      // Deep water pulls toward the river.
      if (depth > 0.6 && height < 0.05) velocity.z += (depth - 0.6) * 1.2 * dt;
      const fromX = player.x;
      const fromZ = player.z;
      terrain.move(fromX, fromZ, fromX + velocity.x * dt, fromZ + velocity.z * dt, RADIUS, moved);
      // Climbing: the step up the switchback stairs is gentle, the drop off a wall is never taken.
      player.x = moved.x;
      player.z = moved.z;
      const travelled = Math.hypot(player.x - fromX, player.z - fromZ);
      const speed = travelled / Math.max(dt, 0.0001);
      if (speed > 0.4 && !cranking) {
        let turn = Math.atan2(velocity.x, velocity.z) - facing;
        while (turn > Math.PI) turn -= Math.PI * 2;
        while (turn < -Math.PI) turn += Math.PI * 2;
        facing += turn * Math.min(1, dt * 12);
      } else if (cranking && stall) {
        facing = Math.atan2(stall.x - player.x, stall.z - player.z);
      }
      if (height <= 0) {
        stepDistance += travelled;
        if (stepDistance > 1.5) { stepDistance = 0; sound.play(depth > 0.15 ? 'wade' : 'step'); }
      }

      // The water: it saps strength the deeper it gets, and strength comes back slowly on dry ground.
      if (depth > 0.8) {
        health = Math.max(0, health - (depth - 0.8) * 0.16 * dt);
        if (!toldDeep) { toldDeep = true; kit.hud.say('The water is too deep here. Get to higher ground.', 4); }
      } else if (depth < 0.1 && sinceHurt > 5) {
        health = Math.min(1, health + 0.012 * dt);
      }

      // Stalls the flood reaches are lost.
      for (const s of market.stalls) {
        if (s.saved || s.lost || level < s.floor + 0.45) continue;
        s.lost = true;
        lost += 1;
        sound.play('lost');
        kit.hud.say(`The ${s.name} went under.`, 3.5);
      }
      for (const l of market.lanterns) if (!l.held && !l.gone && l.z > 26.2) l.gone = true;

      spawnHazards(dt, storm);
      hazards.update(dt, clock, level, { x: player.x, z: player.z, feet: groundY + height, ground: groundY, vx: velocity.x, vz: velocity.z }, tuning.damage, events);

      progress = Math.max(progress, saved / GOAL);
      placeCamera(dt, false, 8.5);
      animate(dt, Math.min(1, speed / SPEED), cranking, storm, true);

      // The HUD.
      const hud = kit.hud;
      const dry = stillDry();
      const clearance = Math.max(0, BRIDGE_LEVEL - level);
      hud.objective(`Save ${GOAL} stalls before the bridge floods: ${saved} of ${GOAL}`);
      hud.meter('health', 'Strength', health);
      hud.meter('bridge', 'Bridge clear', clamp01(clearance / (BRIDGE_LEVEL - START_LEVEL)));
      hud.counter('saved', 'Saved', `${saved} / ${GOAL}`);
      hud.counter('dry', 'Still dry', String(dry));
      hud.counter('carry', 'Carrying', carry === 'sandbag' ? 'Sandbag' : carry === 'lantern' ? 'Lantern' : 'Nothing');
      hud.counter('dash', 'Dash', String(dashCharges));
      hud.counter('score', 'Score', String(Math.floor(score)));

      const markers: Marker[] = [];
      const want = carry === 'sandbag' ? 'sandbag' : carry === 'lantern' ? 'lantern' : '';
      for (const s of market.stalls) {
        if (s.saved || s.lost) continue;
        if (want !== '' && s.kind !== want) continue;
        const colour = s.kind === 'awning' ? 'rgba(255, 211, 106, 0.95)' : s.kind === 'sandbag' ? 'rgba(222, 196, 140, 0.95)' : 'rgba(255, 128, 96, 0.95)';
        markers.push({ x: s.x, y: s.floor + 3.4, z: s.z, color: colour, urgent: want !== '' || level > s.floor - 0.6, label: s.kind === 'awning' ? 'Awning' : s.kind === 'sandbag' ? 'Sandbags' : 'Lanterns' });
      }
      if (carry === 'none') {
        const bagsWanted = market.stalls.some((s) => s.kind === 'sandbag' && !s.saved && !s.lost);
        if (bagsWanted) for (const d of market.depots) if (Math.hypot(d.x - player.x, d.z - player.z) < 26) markers.push({ x: d.x, y: d.terraceY + 2.4, z: d.z, color: 'rgba(120, 175, 255, 0.95)', label: 'Depot' });
        for (const l of market.lanterns) if (!l.gone && !l.held && Math.hypot(l.x - player.x, l.z - player.z) < 16) markers.push({ x: l.x, y: l.y + 1, z: l.z, color: 'rgba(255, 170, 120, 0.9)', label: 'Lantern' });
      }
      const ring = target === 'crank' && stall && stall.crank > 0 ? { x: stall.x, y: stall.floor + 3, z: stall.z + 0.5, progress: stall.crank } : null;
      drawOverlay(hud.canvas, hud.layout(), { camera, markers, playerX: player.x, playerZ: player.z, health, hurt: hurtFlash, channel: ring, reducedMotion: kit.reducedMotion, time: clock });

      if (over) return;
      if (health <= 0) {
        loseRun('The flood took you', depth > 0.8 ? 'The water was too deep and too strong, and it pulled you under.' : 'The storm knocked you down one time too many.');
      } else if (level >= BRIDGE_LEVEL) {
        loseRun('The bridge went under', `The river reached the bridge deck with ${saved} of ${GOAL} stalls saved.`);
      } else if (saved + dry < GOAL) {
        loseRun('Too many stalls went under', `Only ${saved + dry} stalls could still be saved, and the market needed ${GOAL}.`);
      }
    },
    idle(dt: number) {
      // Title and end screens: the market stays alive and the camera drifts around it.
      camYaw += dt * (started ? 0.08 : 0.05);
      if (!started) camPitch = 0.5;
      hurtFlash = Math.max(0, hurtFlash - dt * 2.5);
      velocity.set(0, 0, 0);
      dashTimer = 0;
      placeCamera(dt, false, started ? 9 : 15);
      animate(dt, 0, false, started ? clamp01(time / tuning.floodSeconds) : 0.25, false);
      clearOverlay(kit.hud.canvas);
    },
    snapshot() {
      return {
        score: Math.max(0, Math.floor(score)),
        progress,
        health,
        stats: {
          moveSpeed: SPEED * (carry === 'sandbag' ? CARRY_SLOW : 1),
          carryCapacity: 1,
          dashCharges,
          maxDash: MAX_DASH,
          hitDamage: tuning.damage,
          stallsSaved: saved,
          stallsNeeded: GOAL,
          waterLevel: Math.round(level * 100) / 100,
          bridgeClearance: Math.round(Math.max(0, BRIDGE_LEVEL - level) * 100) / 100,
        },
      };
    },
  };
  camPitch = 0.5;
  placeCamera(0, true, 15);
  return game;
}

export const gameDefinition: GameDefinition = {
  title: 'Monsoon',
  tagline: 'Save the night market before the river takes the bridge.',
  briefing: 'The monsoon has broken over the hillside market and the river is climbing the street. Raise awnings, stack sandbags and gather the lanterns the wind tore loose. Every stall you save drops a stair through the wall above it. Save eight before the water reaches the bridge deck.',
  theme: { accent: '#ffb347', ink: '#f1ece2', surface: '#0b1320' },
  actions: { use: 'Work', dash: 'Dash', jump: 'Jump' },
  options: [
    { id: 'difficulty', label: 'Storm', choices: [{ id: 'standard', label: 'Monsoon' }, { id: 'calm', label: 'Light rain' }, { id: 'deluge', label: 'Deluge' }] },
  ],
  setup,
};
