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
| Work (crank, pick up, lay, hang) | E | X | Work button |
| Dash | Shift | B | Dash button |
| Jump | Space | A | Jump button |

- **Awning stalls:** stand at the stall and hold Work until the awning is cranked up. A hit knocks
  the crank back.
- **Sandbag stalls:** shoulder a sandbag at a blue-flagged depot (one per terrace) and lay three at
  the stall. A sandbag slows you, and you can't dash or jump with one.
- **Lantern stalls:** the wind has torn three lanterns loose. Pick them up and hang them at any
  lantern stall. Once the water lifts them, they drift toward the river.
- **Shortcuts:** a saved stall opens a wooden stair through the wall above it.
- **Hazards:** roof tiles fall where you're heading (a shrinking red ring shows where). Crates,
  logs and barrels ride the flood and hit anyone wading. Deep water saps your strength.
- **Win:** save 8 stalls. **Lose:** the water reaches the bridge deck, your strength runs out, or
  too many stalls go under to make 8. If you stand still, the falling tiles beat you inside a
  minute.
- **Storm (title screen):** Monsoon (standard), Light rain (slower flood, softer hits), Deluge
  (faster flood, harder hits, more hazards).

## How the source is split

- `src/game/index.ts`: the `GameDefinition` and the rules of a run (actions, saving, losing, HUD).
- `src/game/terrain.ts`: the terraces, wall bands, stairs and collision.
- `src/game/market.ts`: the place. Paving, walls, stalls, depots, lanterns, lights, houses,
  temple, river, bridge and the flood plane.
- `src/game/runner.ts`: the player character and its animation.
- `src/game/hazards.ts`: falling tiles and flood debris.
- `src/game/weather.ts`: rain, gusts and lightning.
- `src/game/sound.ts`: rain bed, flood roar, the market tune, thunder and every effect.
- `src/game/overlay.ts`, `src/game/hudroom.ts`: markers and compass on the HUD canvas, placed
  from `kit.hud.layout()`.
- `src/game/particles.ts`, `src/game/textures.ts`: a shared particle pool and canvas texture
  generators.
- `src/game/items.json`: an empty list. The game has no items.
- `src/platform/**`: the protected kit (renderer, frame loop, input, menus, audio output).

## Validation record (stage 1)

Commands run on this machine, with what they actually returned:

| Check | Command | Result |
| --- | --- | --- |
| Typecheck | `npx tsc --noEmit -p .` | Passed, no errors |
| Production build | `npm run build` | Passed: `dist/index.html`, one CSS file, one JS bundle (about 790 kB, 217 kB gzip) |
| Relative URLs | inspected `dist/index.html` | `./assets/…` script and stylesheet only |
| Smoke test, 390×844 and 1440×900 | Playwright with headless Chromium on SwiftShader, scripted in `test/scratch/` | Title screen shows the storm choice and Play. Clicking Play starts a run. The HUD shows the objective `Save 8 stalls before the bridge floods: 0 of 8`, the Strength and Bridge clear meters, the Saved, Still dry, Carrying, Dash and Score counters, and the opening notice. No console errors, no page errors, no failed requests, no horizontal overflow |
| Design probe | `node .imd/reads/skills/design-critic/scripts/taste.mjs --out test/scratch/taste` | **Did not complete:** `page.screenshot: Timeout 30000ms exceeded`. SwiftShader renders the WebGL scene at about 0.5 frames a second here, so no screenshot could be taken |

Limitations, stated plainly:

- This machine has no GPU. In-browser play runs at about 0.5 fps, and the kit caps each step at
  1/20 s, so game time barely advances. A full run to an end screen was **not** played in the
  browser. Movement, pickup and sandbag placement weren't confirmed visually, and no screenshot
  was viewed. Win and loss rest on source review: `kit.end({ won: true })` in `winRun`,
  `kit.end({ won: false })` in `loseRun` for drowning or hits, the bridge flooding, or too few
  stalls left.
- Idle loss is argued from the tuning, not measured. The first tile drops 4 s into a run, aimed
  within 1.1 m of a still player, and the hit radius is 1.25 m, so every tile hits someone standing
  still. That is five hits (about 28 s) on Monsoon and eight hits (under 60 s) on Light rain, all
  well inside 120 s.
- Frame rate on a real mid-range laptop wasn't measured.

### Better Interface review

Guide: `.imd/reads/skills/better-interface/REFERENCE.md` (pinned). The menus, buttons, settings
and HUD widgets belong to the protected kit (`src/platform/**`). The game owns the definition text
and theme, the HUD wording, and the overlay drawn on the HUD canvas. The review covers those.

| Domain | Status | Evidence |
| --- | --- | --- |
| Accessibility | Checked (source) | `kit.reducedMotion` turns off camera shake, the hurt flicker and full lightning flashes (`src/game/index.ts`, `animate` and `events.hurt`). Every control comes from the kit's input. Prompts name the right key for keyboard, controller or touch. Screen reader and focus walk not performed (kit-owned menus) |
| Layout | Checked (source + DOM) | The overlay is placed only from `kit.hud.layout()` through `hudroom.ts`, with wide, upright and short layouts. DOM showed no horizontal overflow at 390 and 1440. Rendered overlap was not inspected because no screenshot rendered |
| Writing | Checked | One verb per action ("Work", "Dash", "Jump"). Prompts say what to do and where ("Hold E to crank up the Chai stall awning"). End screens say why the run ended in the game's own words |
| Typography | Checked (source) | The overlay uses one face and size (`600 12px system-ui`). Kit typography is platform-owned |
| Colors | Checked (computed) | Theme ink `#f1ece2` on surface `#0b1320` is 15.81:1. Accent `#ffb347` on surface is 10.45:1 (computed from the hex values with the WCAG formula, not measured on screen) |
| UI | Checked (source) | Markers pulse only when urgent, and reduced motion stops the pulse. The awning crank shows a fill ring |

Findings and fixes:

1. **MEDIUM, fixed.** `src/game/overlay.ts` (`Marker`, and the label drawn under in-view markers)
   and `src/game/index.ts` (markers). Stall kinds and depots were told apart by colour alone.
   Each in-view marker now carries a word: Awning, Sandbags, Lanterns, Depot or Lantern, before
   its distance. Rechecked by typecheck and build. Not visually confirmed.
2. **LOW, not fixable here.** The kit's title buttons measured 30×18 and 42×26 px in the DOM at
   390 wide, below the 44 px comfortable target. They may have been caught mid-animation at
   0.5 fps. They live in `src/platform/shell.css`, which this job may not change.

`index.html` (title, description, favicon, `og:title`, `og:image` as inline SVG data URIs) was
edited so the export unfurls when shared. The publisher rebuilds from `src/game` with its own
platform files, so that edit only affects this delivered export.

Completion: the stage 1 game is implemented and builds. In-browser play and the design probe are
incomplete because this machine has no GPU (see limitations).
