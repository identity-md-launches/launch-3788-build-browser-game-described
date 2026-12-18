// The shape of the hillside market: five terraces stepping down to the river,
// joined by a switchback street, and the retaining walls between them that
// only the stairs (the street's two ramps per wall, and every shortcut a saved
// stall drops) let the runner through.
//
// Downhill is +z. The river runs along the foot of the hill, past z = 27.

export const TERRACES = 5;
export const TERRACE_DEPTH = 9;
export const BAND = 3;
export const RISE = 2;
export const HALF_X = 34;
export const RIVER_Z = 27;
/** The bridge deck. When the flood reaches it the run is lost. */
export const BRIDGE_LEVEL = 7.1;

/** Height of terrace k. */
export const terraceY = (k: number): number => 0.6 + RISE * k;
/** The downhill edge of terrace k. */
export const terraceFront = (k: number): number => RIVER_Z - (TERRACE_DEPTH + BAND) * k;
/** The uphill edge of terrace k, where the wall up to the next terrace stands. */
export const terraceBack = (k: number): number => terraceFront(k) - TERRACE_DEPTH;
export const terraceMid = (k: number): number => terraceFront(k) - TERRACE_DEPTH / 2;
export const MIN_Z = terraceBack(TERRACES - 1) + 0.6;
export const MAX_Z = RIVER_Z - 0.6;

/** A gap through the wall above terrace `band`, from x0 to x1. */
export interface Opening { band: number; x0: number; x1: number; open: boolean }

export interface Post { x: number; z: number; r: number }
export interface Block { x0: number; z0: number; x1: number; z1: number }

export class Terrain {
  readonly openings: Opening[] = [];
  readonly posts: Post[] = [];
  readonly blocks: Block[] = [];

  /** Builds the parts. Called once, straight after `new`. */
  build(): this {
    // The switchback street: east ramps on even walls, west ramps on odd ones.
    for (let band = 0; band < TERRACES - 1; band += 1) {
      const east = band % 2 === 0;
      this.openings.push({ band, x0: east ? 27.6 : -HALF_X - 1, x1: east ? HALF_X + 1 : -27.6, open: true });
    }
    return this;
  }

  /** Which terrace z is on, or -1 inside a wall band. */
  terraceAt(z: number): number {
    for (let k = 0; k < TERRACES; k += 1) if (z <= terraceFront(k) + 0.001 && z >= terraceBack(k) - (k === TERRACES - 1 ? 20 : 0)) return k;
    if (z > terraceFront(0)) return 0;
    return -1;
  }

  bandAt(z: number): number {
    for (let k = 0; k < TERRACES - 1; k += 1) if (z < terraceBack(k) && z > terraceBack(k) - BAND) return k;
    return -1;
  }

  openingAt(band: number, x: number): Opening | null {
    for (const o of this.openings) if (o.open && o.band === band && x > o.x0 + 0.35 && x < o.x1 - 0.35) return o;
    return null;
  }

  /** The height of the ground the runner stands on. */
  groundY(x: number, z: number): number {
    if (z > RIVER_Z) return -2.5;
    const k = this.terraceAt(z);
    if (k >= 0) return terraceY(k);
    const band = this.bandAt(z);
    if (band < 0) return terraceY(TERRACES - 1);
    const t = (terraceBack(band) - z) / BAND;
    if (this.openingAt(band, x)) return terraceY(band) + RISE * Math.min(1, Math.max(0, t));
    return terraceY(band + 1);
  }

  walkable(x: number, z: number, radius: number): boolean {
    if (Math.abs(x) > HALF_X || z < MIN_Z || z > MAX_Z) return false;
    const band = this.bandAt(z);
    if (band >= 0 && !this.openingAt(band, x)) return false;
    for (const p of this.posts) {
      const dx = x - p.x;
      const dz = z - p.z;
      if (dx * dx + dz * dz < (p.r + radius) * (p.r + radius)) return false;
    }
    for (const b of this.blocks) {
      if (x > b.x0 - radius && x < b.x1 + radius && z > b.z0 - radius && z < b.z1 + radius) return false;
    }
    return true;
  }

  /** Moves from (fromX, fromZ) toward (x, z), sliding along whatever is in the way. Writes the result into out. */
  move(fromX: number, fromZ: number, x: number, z: number, radius: number, out: { x: number; z: number }): void {
    if (this.walkable(x, z, radius)) { out.x = x; out.z = z; return; }
    if (this.walkable(x, fromZ, radius)) { out.x = x; out.z = fromZ; return; }
    if (this.walkable(fromX, z, radius)) { out.x = fromX; out.z = z; return; }
    out.x = fromX;
    out.z = fromZ;
  }

  reset(): void {
    for (const o of this.openings) if (o.x1 - o.x0 < 6) o.open = false;
  }
}
