// Every sound in Monsoon is made here from oscillators and noise: the rain bed
// that thickens with the storm, the low roar of floodwater, a market tune on a
// plucked string that grows urgent as the water rises, thunder, and an effect
// for everything the runner does. All of it runs into the kit's output.
import type { Kit } from '../platform/kit/types';

export type SoundName =
  | 'pick' | 'place' | 'hang' | 'drop' | 'save' | 'lost' | 'hit' | 'tileWarn' | 'tileSmash' | 'debrisHit'
  | 'splash' | 'dash' | 'jump' | 'land' | 'tick' | 'shortcut' | 'win' | 'lose' | 'step' | 'wade' | 'empty' | 'ready'
  | 'drainOpen' | 'clog' | 'crackle' | 'zap' | 'surge' | 'chain' | 'shelter' | 'gust';

export interface SoundState {
  /** 0 to 1: how far the storm has built. */
  storm: number;
  /** 0 to 1: how deep the runner is wading. */
  wade: number;
  /** 0 to 1: how close the water is to the bridge. */
  danger: number;
  /** Whether a run is being played (the tune plays only then). */
  playing: boolean;
}

export interface Sound {
  update(dt: number, state: SoundState): void;
  play(name: SoundName): void;
  thunder(delay: number, strength: number): void;
}

const ROOT = 196;
const SCALE = [0, 2, 4, 7, 9, 12, 14, 16, 19];
const note = (n: number): number => ROOT * Math.pow(2, n / 12);

export function createSound(kit: Kit): Sound {
  const { ctx, out } = kit.audio;
  const master = ctx.createGain();
  master.gain.value = 0.9;
  master.connect(out);

  // A short generated room so the plucks and thuds sit in a space.
  const reverb = ctx.createConvolver();
  const length = Math.floor(ctx.sampleRate * 1.6);
  const impulse = ctx.createBuffer(2, length, ctx.sampleRate);
  for (let ch = 0; ch < 2; ch += 1) {
    const data = impulse.getChannelData(ch);
    for (let i = 0; i < length; i += 1) data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, 3);
  }
  reverb.buffer = impulse;
  const wet = ctx.createGain();
  wet.gain.value = 0.25;
  reverb.connect(wet);
  wet.connect(master);

  const noise = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
  const nd = noise.getChannelData(0);
  for (let i = 0; i < nd.length; i += 1) nd[i] = Math.random() * 2 - 1;
  // Brown noise for the deep water and thunder.
  const brown = ctx.createBuffer(1, ctx.sampleRate * 3, ctx.sampleRate);
  const bd = brown.getChannelData(0);
  let last = 0;
  for (let i = 0; i < bd.length; i += 1) { last = (last + 0.02 * (Math.random() * 2 - 1)) / 1.02; bd[i] = last * 3.5; }

  const loop = (buffer: AudioBuffer): AudioBufferSourceNode => {
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    src.loop = true;
    src.start();
    return src;
  };

  // Rain: two bands of noise, a hiss and a patter.
  const rainHiss = ctx.createBiquadFilter();
  rainHiss.type = 'highpass';
  rainHiss.frequency.value = 3200;
  const rainBody = ctx.createBiquadFilter();
  rainBody.type = 'bandpass';
  rainBody.frequency.value = 900;
  rainBody.Q.value = 0.6;
  const rainGain = ctx.createGain();
  rainGain.gain.value = 0.1;
  const rainSrc = loop(noise);
  rainSrc.connect(rainHiss);
  rainSrc.connect(rainBody);
  rainHiss.connect(rainGain);
  rainBody.connect(rainGain);
  rainGain.connect(master);

  // The flood: a low moving roar.
  const roarFilter = ctx.createBiquadFilter();
  roarFilter.type = 'lowpass';
  roarFilter.frequency.value = 300;
  const roarGain = ctx.createGain();
  roarGain.gain.value = 0.05;
  loop(brown).connect(roarFilter);
  roarFilter.connect(roarGain);
  roarGain.connect(master);

  // Wading: water churning around the legs.
  const wadeFilter = ctx.createBiquadFilter();
  wadeFilter.type = 'bandpass';
  wadeFilter.frequency.value = 500;
  wadeFilter.Q.value = 1.2;
  const wadeGain = ctx.createGain();
  wadeGain.gain.value = 0;
  loop(noise).connect(wadeFilter);
  wadeFilter.connect(wadeGain);
  wadeGain.connect(master);

  // A low drone for the tune to sit on.
  const drone = ctx.createGain();
  drone.gain.value = 0;
  const droneFilter = ctx.createBiquadFilter();
  droneFilter.type = 'lowpass';
  droneFilter.frequency.value = 500;
  for (const f of [note(-12), note(-5), note(-12) * 1.004]) {
    const osc = ctx.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.value = f;
    osc.connect(droneFilter);
    osc.start();
  }
  droneFilter.connect(drone);
  drone.connect(master);

  const env = (gain: GainNode, at: number, peak: number, attack: number, decay: number) => {
    gain.gain.cancelScheduledValues(at);
    gain.gain.setValueAtTime(0.0001, at);
    gain.gain.linearRampToValueAtTime(peak, at + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, at + attack + decay);
  };

  const tone = (freq: number, type: OscillatorType, dur: number, peak: number, slideTo = 0, delay = 0, wetSend = 0.3) => {
    const at = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, at);
    if (slideTo > 0) osc.frequency.exponentialRampToValueAtTime(slideTo, at + dur);
    const g = ctx.createGain();
    env(g, at, peak, 0.008, dur);
    osc.connect(g);
    g.connect(master);
    if (wetSend > 0) {
      const send = ctx.createGain();
      send.gain.value = wetSend;
      g.connect(send);
      send.connect(reverb);
    }
    osc.start(at);
    osc.stop(at + dur + 0.1);
  };

  const burst = (dur: number, type: BiquadFilterType, freq: number, peak: number, delay = 0, sweepTo = 0, buffer = noise) => {
    const at = ctx.currentTime + delay;
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = type;
    filter.frequency.setValueAtTime(freq, at);
    if (sweepTo > 0) filter.frequency.exponentialRampToValueAtTime(sweepTo, at + dur);
    const g = ctx.createGain();
    env(g, at, peak, 0.005, dur);
    src.connect(filter);
    filter.connect(g);
    g.connect(master);
    src.start(at, Math.random() * 1.5);
    src.stop(at + dur + 0.1);
  };

  /** A plucked string: a filtered saw with a quick decay. */
  const pluck = (freq: number, peak: number, delay = 0) => {
    const at = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.value = freq;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(freq * 6, at);
    filter.frequency.exponentialRampToValueAtTime(freq * 1.2, at + 0.4);
    const g = ctx.createGain();
    env(g, at, peak, 0.004, 0.9);
    osc.connect(filter);
    filter.connect(g);
    g.connect(master);
    const send = ctx.createGain();
    send.gain.value = 0.5;
    g.connect(send);
    send.connect(reverb);
    osc.start(at);
    osc.stop(at + 1.1);
  };

  const running = (): boolean => ctx.state === 'running';
  let beatIn = 0;
  let beat = 0;
  let phrase = 0;
  const effects: Record<SoundName, () => void> = {
    pick: () => { burst(0.12, 'lowpass', 700, 0.3); tone(330, 'triangle', 0.12, 0.12, 440); },
    place: () => { burst(0.22, 'lowpass', 380, 0.55, 0, 120, brown); tone(120, 'sine', 0.18, 0.3, 70); },
    hang: () => { tone(note(12), 'sine', 0.5, 0.14); tone(note(19), 'sine', 0.6, 0.1, 0, 0.06); },
    drop: () => { burst(0.2, 'lowpass', 500, 0.35, 0, 150); },
    save: () => { [0, 4, 7, 12, 16].forEach((n, i) => pluck(note(n + 12), 0.16, i * 0.07)); tone(note(24), 'sine', 1.2, 0.08, 0, 0.35); },
    lost: () => { tone(note(-12), 'triangle', 1.6, 0.22, note(-17)); burst(1.0, 'lowpass', 400, 0.35, 0, 90, brown); },
    hit: () => { tone(160, 'square', 0.16, 0.18, 70, 0, 0); burst(0.15, 'bandpass', 1400, 0.3); },
    tileWarn: () => { tone(1500, 'sine', 0.08, 0.05, 1100, 0, 0.1); },
    tileSmash: () => { burst(0.3, 'highpass', 2200, 0.4); burst(0.18, 'bandpass', 900, 0.3); tone(820, 'triangle', 0.06, 0.08, 600); },
    debrisHit: () => { burst(0.35, 'lowpass', 600, 0.6, 0, 100, brown); tone(95, 'sine', 0.3, 0.3, 50); },
    splash: () => { burst(0.4, 'bandpass', 1200, 0.3, 0, 400); },
    dash: () => { burst(0.28, 'bandpass', 600, 0.35, 0, 2600); },
    jump: () => { tone(240, 'sine', 0.15, 0.1, 420, 0, 0.1); },
    land: () => { burst(0.1, 'lowpass', 300, 0.25); },
    tick: () => { burst(0.03, 'bandpass', 3000 + Math.random() * 400, 0.25); tone(2200, 'square', 0.02, 0.03, 0, 0, 0); },
    shortcut: () => { burst(0.6, 'lowpass', 220, 0.6, 0, 60, brown); [0, 0.12, 0.24, 0.36].forEach((d, i) => tone(180 - i * 15, 'triangle', 0.12, 0.2, 0, d, 0.2)); },
    win: () => { [0, 4, 7, 12, 16, 19, 24].forEach((n, i) => pluck(note(n + 12), 0.2, i * 0.11)); },
    lose: () => { [12, 9, 7, 4, 0, -5].forEach((n, i) => pluck(note(n), 0.18, i * 0.2)); burst(2.5, 'lowpass', 300, 0.4, 0.2, 60, brown); },
    step: () => { burst(0.05, 'lowpass', 900 + Math.random() * 400, 0.12); },
    wade: () => { burst(0.18, 'bandpass', 600 + Math.random() * 300, 0.18, 0, 300); },
    empty: () => { tone(200, 'square', 0.08, 0.06, 160, 0, 0); },
    ready: () => { tone(note(19), 'sine', 0.15, 0.06); },
    drainOpen: () => { burst(0.9, 'bandpass', 900, 0.4, 0, 180); tone(520, 'sine', 0.5, 0.12, 140, 0.05); [0, 0.1, 0.2].forEach((d) => tone(300 + Math.random() * 300, 'sine', 0.08, 0.06, 150, d)); },
    clog: () => { burst(0.25, 'lowpass', 300, 0.5, 0, 90, brown); tone(110, 'triangle', 0.25, 0.18, 70); },
    crackle: () => { for (let i = 0; i < 5; i += 1) burst(0.03, 'highpass', 4000 + Math.random() * 3000, 0.18, i * 0.05 + Math.random() * 0.03); },
    zap: () => { burst(0.5, 'highpass', 2500, 0.6, 0, 800); tone(90, 'sawtooth', 0.4, 0.25, 40); tone(1800, 'square', 0.15, 0.08, 300); },
    surge: () => { tone(note(-24), 'sawtooth', 2.4, 0.18, note(-29), 0, 0.3); tone(note(-17), 'sawtooth', 2.4, 0.12, note(-22), 0.15, 0.3); burst(3, 'lowpass', 200, 0.7, 0, 50, brown); },
    chain: () => { [7, 12, 16].forEach((n, i) => pluck(note(n + 12), 0.12, i * 0.05)); },
    gust: () => { burst(1.4, 'bandpass', 500, 0.45, 0, 1400); burst(0.9, 'lowpass', 300, 0.3, 0.3, 90, brown); tone(note(-5), 'triangle', 0.9, 0.08, note(-10), 0.1); },
    shelter: () => { tone(note(7), 'sine', 0.6, 0.07); tone(note(14), 'sine', 0.7, 0.05, 0, 0.08); },
  };

  return {
    play(name) { if (running()) effects[name](); },
    thunder(delay, strength) {
      if (!running()) return;
      burst(0.25, 'highpass', 1200, 0.25 * strength, delay);
      burst(3.2, 'lowpass', 260, 0.9 * strength, delay + 0.05, 45, brown);
      burst(2.0, 'lowpass', 140, 0.6 * strength, delay + 0.5, 40, brown);
    },
    update(dt, state) {
      const now = ctx.currentTime;
      rainGain.gain.setTargetAtTime(0.08 + state.storm * 0.14, now, 0.5);
      rainBody.frequency.setTargetAtTime(700 + state.storm * 600, now, 0.5);
      roarGain.gain.setTargetAtTime(0.06 + state.danger * 0.3, now, 0.5);
      roarFilter.frequency.setTargetAtTime(220 + state.danger * 300, now, 0.5);
      wadeGain.gain.setTargetAtTime(state.wade * 0.12, now, 0.1);
      drone.gain.setTargetAtTime(state.playing ? 0.025 + state.danger * 0.02 : 0.012, now, 0.6);
      droneFilter.frequency.setTargetAtTime(380 + state.danger * 600, now, 0.6);
      // The tune: a pentatonic line on a plucked string, quicker as the water climbs.
      // Nothing is scheduled while the browser holds the context suspended (before the first
      // tap or key): its clock stands at zero, so every note would pile up and sound at once.
      if (!running()) return;
      beatIn -= dt;
      if (beatIn <= 0) {
        const tempo = state.playing ? 0.36 - state.danger * 0.12 : 0.6;
        beatIn = tempo;
        beat += 1;
        if (beat % 16 === 0) phrase += 1;
        const pattern = [0, 2, 4, 3, 5, 4, 2, 1, 0, 3, 6, 5, 4, 2, 3, 1];
        const step = pattern[(beat + phrase * 3) % pattern.length];
        const rest = state.playing ? beat % 4 === 3 : beat % 2 === 1;
        if (!rest) pluck(note(SCALE[(step + (phrase % 2) * 2) % SCALE.length]), state.playing ? 0.07 : 0.045);
        if (state.playing && beat % 4 === 0) burst(0.12, 'lowpass', 160, 0.25 + state.danger * 0.15, 0, 60, brown);
        if (state.playing && state.danger > 0.5 && beat % 2 === 1) burst(0.04, 'highpass', 5000, 0.06);
      }
    },
  };
}
