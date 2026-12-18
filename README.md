# Monsoon

A real-time 3D browser game built on the Tokies Three.js game kit. Run through a hillside night
market as the monsoon breaks. Raise awnings, stack sandbags and rescue lanterns before the street
floods. Each stall you save drops a stair through the wall above it, a shortcut up the switchback
street, and the water rises all the time. Save eight of the twelve stalls before the river reaches
the bridge deck.

Everything is made in code: geometry, materials, canvas textures and Web Audio sound. There are no
image, model, font or audio files, and nothing is downloaded.

## Install, preview and rebuild

```bash
npm ci            # install the locked dependencies
npm run dev       # development server with hot reload
npm run build     # production build into dist/
npx vite preview  # serve the built dist/ locally
```

`dist/` is committed. Vite's `base` is `./`, so every asset URL in `dist/index.html` is relative
and the export works from any static host or gateway subpath. Run `npm run build` again after any
source change and commit the new `dist/`.

## How to play

| Action | Keyboard and mouse | Controller | Touch |
| --- | --- | --- | --- |
| Move | WASD or arrows | Left stick | Move stick |
| Look | Mouse | Right stick | Drag |
| Work (crank, pick up, lay, hang, clear a drain) | E | X | Work button |
| Dash | Shift | B | Dash button |
| Jump | Space | A | Jump button |

The goal: save 8 of the 12 stalls before the river reaches the bridge deck.

**The storm strikes the stalls in turn.** A stall starts secure. The storm reaches the bottom
terrace first and works up the hill: one stall at the start, then about one every 20 to 35 s
(at 0, 18, 40, 62, 84, 106, 135, 172, 190, 204, 218 and 232 s). A gust tears an awning down,
blows a stall's lanterns loose, or sends water pouring into a stall. Only a stall the storm has
reached can be saved, so the eighth save comes after the dam surge. Between strikes, clear drains
and get above the water.

**Saving stalls (the core).**

- **Awning stalls:** stand at the stall and hold Work until the awning is cranked up (5.2 s). A hit
  knocks the crank back.
- **Sandbag stalls:** shoulder a sandbag at a blue-flagged depot (one per terrace) and lay four at
  the stall. A sandbag slows you, and you can't dash or jump with one.
- **Lantern stalls:** the wind tears three lanterns loose and scatters them 6 to 12 m away. Pick them up and hang them at any
  lantern stall. Once the water lifts them, they drift toward the river. Beside a depot with a
  lantern lying near, Work takes whichever is closer.
- **Shortcuts:** a saved stall opens a wooden stair through the wall above it.
- **Chain:** save stalls less than 30 s apart for a chain bonus (+150 points per link). The save
  notice shows it.

**Mechanics added in stage 2, and how they interact.**

- **Storm drains (a resource to manage).** Six iron grates sit on the three lowest terraces. Each
  open drain slows the flood (8% each on Heavy rain, up to 45%), and a freshly cleared drain
  rushes for a few seconds (7 s on Heavy), slowing the flood a further 20%. The water never falls.
  The first clear of each drain scores 120, clearing it again 30. Drains clog on their own about once a
  minute, and a piece of **flood debris** that drifts over an open drain jams it. Hold Work at the
  orange, rubbish-piled grate to clear it (2.2 s). A drain more than 1.4 m under water no longer
  helps, so the lower drains matter early and the upper ones late. Clearing one means standing still
  near the water, where debris and lightning can reach you.
- **Lightning on lamp posts (a third hazard).** After the opening, lightning picks a lamp post near
  you. The post crackles, sparks and glows blue, and a blue ring spreads over the water around it.
  When the bolt lands, anyone **wading** inside the ring is shocked. A post on dry ground is struck
  harmlessly, so this danger grows as the water rises. It changes how the flood is handled: deep
  water was slow before, and now it's dangerous near a post.
- **Shelter.** A saved awning is shelter. Roof tiles break on it instead of hitting you, and your
  strength comes back four times faster underneath. Saving an awning early makes the tiles, the
  first hazard, much easier to manage.

**Hazards (three kinds that behave differently).**

- **Roof tiles** fall where you're heading. A shrinking red ring shows where, and standing still is
  punished.
- **Flood debris** (crates, logs, barrels) rides the water, steers toward a runner who is wading,
  and jams the drains.
- **Lightning** electrifies the water around a lamp post, and only matters if you are in the water.
- Deep water also saps your strength and pulls you downhill.

**The shape of a run.** The Storm counter names the stage.

1. **Drizzle (first 40 s, the opening).** No debris and no lightning. Tiles land near you but miss,
   so you learn the red ring before it hurts. Prompts name the key for each thing you're standing
   at. Around 26 s the first drain clogs and a notice explains the grates.
2. **Rising.** Debris and lightning start, drains keep clogging, and the lowest terrace goes under
   at about 1:40.
3. **Dam failing, then Surge (the peak, halfway through the storm: 2:30 on Monsoon).** A 10-second
   warning, then the dam upstream breaks. The water climbs an extra 0.8 m over 14 s, debris pours
   in, the camera shakes, and tiles and lightning come 1.5 to 1.8 times as fast.
4. **Last stand.** The water keeps climbing toward the bridge. Win by saving the eighth stall.

**Win and lose.** Win: save 8 stalls. Lose: the water reaches the bridge deck, your strength runs
out, or too many stalls go under to make 8.

**Storm (the difficulty option on the title screen).**

| Choice | Flood (all drains clogged) | Hit damage | Hazard pace | Tile warning | Per drain | Drain gulp | Lightning every | Surge |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Monsoon | 300 s | 20% | 1.0 | 1.15 s | 10% | 7 s | 15 s | 0.8 m |
| Light rain | 370 s | 15% | 0.8 | 1.35 s | 12% | 8 s | 21 s | 0.55 m |
| Deluge | 255 s | 25% | 1.25 | 0.95 s | 8.5% | 6 s | 11 s | 1.0 m |

## How the source is split

- `src/game/index.ts`: the `GameDefinition`, the tuning per storm, and the rules of a run (actions,
  saving, chain, shelter, surge, losing, HUD).
- `src/game/storm.ts`: the storm drains (clogging, clearing) and the lightning on lamp posts.
- `src/game/terrain.ts`: the terraces, wall bands, stairs and collision.
- `src/game/market.ts`: the place. Paving, walls, stalls, depots, lanterns, lights, houses,
  temple, river, bridge and the flood plane.
- `src/game/runner.ts`: the player character and its animation.
- `src/game/hazards.ts`: falling tiles and flood debris.
- `src/game/weather.ts`: rain, gusts and lightning flashes.
- `src/game/sound.ts`: rain bed, flood roar, the market tune, thunder and every effect.
- `src/game/overlay.ts`, `src/game/hudroom.ts`: markers, compass and progress ring on the HUD
  canvas, placed from `kit.hud.layout()`.
- `src/game/particles.ts`, `src/game/textures.ts`: a shared particle pool and canvas texture
  generators.
- `src/game/items.json`: an empty list. The game has no items.
- `src/platform/**`: the protected kit (renderer, frame loop, input, menus, audio output).

## Validation record (stage 2)

Commands run on this machine, with what they actually returned. Scratch scripts lived in
`test/scratch/`, which is not delivered.

| Check | Command | Result |
| --- | --- | --- |
| Typecheck | `npx tsc --noEmit -p .` | Passed, no errors |
| Production build | `npm run build` | Passed: `dist/index.html`, one CSS file, one JS bundle (about 803 kB, 222 kB gzip) |
| Relative URLs | inspected `dist/index.html` | `./assets/…` script and stylesheet only |
| Source rules | grep of `src/game` for page globals, `any`, casts through `unknown`, `Object.keys/values/entries/assign`, `for…in` and the refused member names | No hits in new code. The only hits are local variables named `top` |
| Headless play simulation | Real `src/game` code bundled with esbuild and run in Node against a mock kit, driven by a scripted bot (30 steps per second, dodges red and blue rings, cranks awnings, carries sandbags, climbs by the street ramps, never uses shortcuts or lanterns) | **Monsoon:** won in 4:14 with drain detours (water 3.4 m under the deck) and in 3:26 without. **Light rain:** won in 3:47 with drains (5.0 m to spare) and 3:26 without (4.3 m). **Deluge:** won in 3:47 without detours (1.4 m to spare); the run that detoured for every drain lost at 5:03 when too many stalls went under. Every run: the water rose all the way, the surge came at half the flood time and drowned the terrace 1 stalls, cleared drains raised the drain count, debris jammed drains, and the chain bonus fired. A bot that stands still loses to tiles inside a minute |
| Opening check (same harness) | bot cranking the first awning | Before the fix, opening tiles landed on a still player, so the first awning could not be finished. Now they land 2.1 to 2.9 m away during the first 40 s. The bot saves its first stall at 8 s at full strength |
| Browser smoke, 390×844 and 1440×900 | Playwright 1.66 with headless Chromium (SwiftShader), `test/scratch/smoke.mjs` serving `dist/` | Title screen shows the Storm choices (Monsoon, Light rain, Deluge) and Play. Play starts a run. The HUD read: `Save 8 stalls before the bridge floods: 0 of 8`, meters Strength and Bridge clear, counters Saved, Drains open `6 / 6`, Carrying, Dash `1` (Shift had spent a charge), Storm `Drizzle`, Score. No console errors, no page errors, no failed requests, no horizontal overflow |
| Design probe | `node .imd/reads/skills/design-critic/scripts/taste.mjs --out test/scratch/taste` | **Did not complete:** `render` check failed with `page.screenshot: Timeout 30000ms exceeded`. WebGL under SwiftShader is too slow here for a screenshot, so no screenshot exists, and none was viewed |

Limitations, stated plainly:

- This machine has no GPU. The page renders at about 0.5 fps, and the kit caps each step at 1/20 s,
  so a full run can't be played in the browser here. Win, loss, run length and difficulty claims
  rest on the headless simulation, which runs the real rules but not the renderer. The bot doesn't
  steer through the camera the way a person does, so human runs will be somewhat longer. The
  bridge goes under at about 6 to 6.5 minutes on Monsoon at the latest, so a run stays inside 8
  minutes.
- The bot never collects lanterns, and lightning shocks were dodged, not taken. Lantern stalls and
  shocks were checked by source review only.
- No screenshot was taken, so how the new labels and rings look on screen was not inspected.
- Frame rate on a real mid-range laptop wasn't measured.

### Better Interface review (stage 2)

Guide: `.imd/reads/skills/better-interface/REFERENCE.md` (pinned). The menus, buttons, settings
and HUD widgets belong to the protected kit (`src/platform/**`). The game owns the definition text
and theme, the HUD wording, the overlay on the HUD canvas, and the motion and light in the scene.
This review covers what stage 2 added and re-checks the stage 1 points.

| Domain | Status | Evidence |
| --- | --- | --- |
| Accessibility | Checked (source) | Surge and strike shake, and full lightning flashes, are off when `kit.reducedMotion` is set (`runStorm` in `src/game/index.ts`). The strike ring holds steady with reduced motion (`src/game/storm.ts`, `update`). A clogged drain shows a rubbish pile as well as its orange glow, and its marker says "Drain", so colour is never the only cue. Each danger also has a sound: crackle before a strike, the surge horn. Screen reader and focus walk not performed (kit-owned menus) |
| Layout | Checked (source + DOM) | New markers go through the same `drawOverlay` and `hudRoom` placement from `kit.hud.layout()`. Six counters (one more than stage 1) caused no horizontal overflow at 390 and 1440 in the DOM. Rendered overlap not inspected (no screenshot) |
| Writing | Checked | Each prompt says what to do and why ("Hold E to clear the drain. Open drains slow the flood."). Notices name the danger and the way out ("A lamp post in the water is crackling. Get out of the blue ring before the lightning hits."). Stage names are plain words: Drizzle, Rising, Dam failing, Surge, Last stand |
| Typography | Checked (source) | No new overlay font, size or weight. Still `600 12px system-ui` |
| Colors | Checked (computed for theme) | Theme unchanged: ink on surface 15.81:1, accent on surface 10.45:1, computed from hex, not measured. New marker `rgba(255, 140, 70, 0.95)` is drawn with a dark label plate like the others. Not measured on screen |
| UI | Checked (source) | Every action answers in motion, light and sound. Clearing a drain fills the same progress ring as cranking, throws muck and ends in a blue spout and swirl. A strike gives a bolt, a blue point light, sparks and a flash. Shelter makes the awning glow. A hit shakes, flickers and bursts |

Findings and fixes:

1. **MEDIUM, fixed.** `src/game/storm.ts:257` (strike ring opacity). The warning ring throbbed at
   `sin(clock * 30)`, about 4.8 Hz, above the three-flashes-a-second limit. It now throbs at
   `sin(clock * 12)`, about 1.9 Hz, and holds steady with reduced motion. Rechecked by typecheck and
   build. Not visually confirmed.
2. **LOW, fixed.** `src/game/index.ts`, the Saved counter. "0 / 8, 12 dry" didn't say what "dry"
   counted. Now "0 of 8, 12 left".
3. **MEDIUM, fixed (found by the simulation).** `src/game/index.ts`, `work()`. Beside a depot with a
   loose lantern within reach, Work always took the lantern, so the player couldn't get a sandbag
   without first carrying the lantern away. Work now takes whichever is closer.
4. **LOW, not fixable here (carried from stage 1).** The kit's title buttons measured below 44 px
   in the DOM at 390 wide. They live in `src/platform/shell.css`, which this job may not change.

Completion: stage 2 is implemented and builds. In-browser play and the design probe are incomplete
because this machine has no GPU (see limitations).

## Validation record (stage 3 revision)

This round answers a reviewer's report (answers in `.imd-responses.json`). Commands run on this
machine, with what they returned:

| Check | Command | Result |
| --- | --- | --- |
| Typecheck | `npx tsc --noEmit -p .` | Passed, no errors |
| Production build | `npm run build` | Passed: `dist/index.html`, one CSS file, one JS bundle (811 kB, 225 kB gzip). Asset URLs are relative (`./assets/…`) |
| Source rules | grep of `src/game` for page globals, `setTimeout`, `Object.keys/values/entries/assign`, `Reflect`, `Proxy`, refused member names, `kit.owns`, `resume`, `preview` | Only hit: a comment that says there is no `kit.owns`, `resume()` or preview. `items.json` is `{ "items": [] }` |
| Run length, near-optimal bot | `src/game` bundled with esbuild and run headless in Node against a mock kit. The bot drives only `InputState`, always works the nearest open stall, paths by the terrain's own collision, and dodges every tile and piece of debris | Heavy: won at 3:12 (no pauses) and 3:12 (1 s pause after every pickup). Light: won at 3:28. Wild: won at 4:04 (water 1.0 m under the deck), and 3:49 with drain detours (2.2 m). Every win came after the dam warning (1:56 Heavy, 1:48 Wild, 2:13 Light) |
| Drain farming | same harness, bot only clears drains | The water rose every frame (no frame lower than the one before): 0.27 m at 0:30, 0.82 m at 1:30, 2.61 m at 2:30. The run was lost at 3:00 when too many stalls went under, with 5 drains cleared and 1,271 points |
| Title-screen audio | same harness, `idle()` for 60 s against a context in each state | Suspended context: 0 sound sources scheduled. Running context: 62 (the title tune) |
| Design probe | `taste.mjs --out test/scratch/taste` with Playwright installed in a temp directory | **Did not complete:** `render` failed with `page.screenshot: Timeout 30000ms exceeded` (no GPU here; WebGL under SwiftShader is too slow). No screenshot was taken or viewed |

Limitations: there is no GPU on this machine, so this round was not played in a browser and the
frame rate was not measured. The bulb sway, the strike effects and the shortened counters were
checked by typecheck, build and source review only. The bot's run times are a floor. A person
steering by the camera is slower.
