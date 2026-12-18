# Monsoon design

## Overview

Monsoon is a 3D action game for people playing in a browser on desktop, phone or tablet. The look
is a wet night: deep blue-black air thick with rain and fog, lit by warm lamps and the striped
awnings of a hillside market, with brown-green floodwater climbing up from the river. Warm light
means safety and the goal (a saved stall glows bright, lanterns burn). Cold blue and dark water
mean the storm. The interface stays out of the way: the kit's HUD pieces at the edges, labelled
markers in the scene, and short notices at the bottom.

The kit (`src/platform/**`, protected) owns the menus, buttons, meters, counters and notices. The
game sets their colours through `theme` and draws its own overlay on the HUD canvas.

## Colors

Kit theme, set in `src/game/index.ts` as `gameDefinition.theme`:

| Token | Value | Job |
| --- | --- | --- |
| `accent` | `#ffb347` | Primary buttons, meter fills, highlights on the kit's screens |
| `ink` | `#f1ece2` | Text on the kit's screens and HUD |
| `surface` | `#0b1320` | Backgrounds of the kit's screens and panels |

These contrast ratios were computed from the hex values, not measured on screen: ink/surface
15.81:1, accent/surface 10.45:1.

Overlay colours (`src/game/index.ts`, markers; `src/game/overlay.ts`). Each marker also has a text
label, so colour is never the only cue:

| Marker | Colour | Label |
| --- | --- | --- |
| Awning stall | `rgba(255, 211, 106, 0.95)` | Awning |
| Sandbag stall | `rgba(222, 196, 140, 0.95)` | Sandbags |
| Lantern stall | `rgba(255, 128, 96, 0.95)` | Lanterns |
| Sandbag depot | `rgba(120, 175, 255, 0.95)` | Depot |
| Loose lantern | `rgba(255, 170, 120, 0.9)` | Lantern |
| Clogged drain | `rgba(255, 140, 70, 0.95)`, urgent when the water is within 0.3 m of it | Drain |
| Crank ring | `rgba(255, 190, 110, 0.95)` on `rgba(10, 14, 22, 0.6)` | none |
| Hurt edge | `rgba(190, 30, 20, a)` | none, and off with reduced motion |

World palette (`src/game/market.ts`): background `0x0a0f17`, fog `0x0b1119`, moonlight `0x9db4e8`,
sky/ground fill `0x5c6f96`/`0x22180f`, floodwater `0x2c3530` at 0.86 opacity, lamp light
`0xffa04a`/`0xffc27a`. The twelve awnings come from `STALL_COLOURS`, saturated market colours
striped with cream `#efe4cf`. The runner's raincoat is `0xf2c230` (`src/game/runner.ts`), so the
player stands out from the blue night. Falling-tile warnings are `0xff5a2a` (`src/game/hazards.ts`).

Storm palette (`src/game/storm.ts`): drain iron `0x2a2f36`. The drain's rim glows blue `0x3a8cff`
while it's open and orange `0xff7a2a` while it's clogged, with a muck `0x4b3a22` and leaf
`0x3d5a26` pile on top. The open drain's swirl is `0x7fc8ff`. Lightning uses a warning ring
`0x6fb4ff`, a bolt `0xe6f0ff` and a strike light `0x8cc4ff`. Blue is the only cold accent, and it
means water: drains working, or water that is about to be live.

## Typography

- Overlay text (`src/game/overlay.ts`, `FONT`): `600 12px system-ui, -apple-system, Segoe UI,
  sans-serif`. One size and one weight, used for marker labels with distances and the compass
  letters. No font files are loaded.
- Kit text (menus, HUD) is defined by the platform's `src/platform/shell.css` and isn't changed by
  the game.
- Copy rules: sentence case, no tracked capitals. A prompt names the input for the device in use
  ("Hold E…", "Hold X…", "Hold Work…").

## Layout

- The overlay reads `kit.hud.layout()` every frame. `src/game/hudroom.ts` turns it into boxes
  for three shapes: `wide` (desktop or tablet), `upright` (phone, 600 wide or less) and `side`
  (short view or phone on its side).
- Wide: the compass is centred at the top, and markers and edge arrows may use the whole view
  except the bottom 124 px (kit meters and counters) and the action buttons when touch is on.
- Upright phone: the compass sits under the objective inside `free`. Markers and arrows stay in
  the free field, and arrows step clear of each other and of markers, dropping their distance if
  there is no free row.
- Side: the compass goes in the top-row gap if it is at least 150 px wide, otherwise under the
  objective.
- Render targets are sized from `renderer.getDrawingBufferSize()`. The game never sets the pixel
  ratio.

## Elevation & Depth

Depth lives in the 3D scene, not in UI chrome: exponential fog, a shadow-casting moon, a pool of
point lights handed to the stalls nearest the runner, and bloom (`UnrealBloomPass`, strength 0.55)
on medium and high quality. The overlay draws a radial vignette over the view. The HUD has no
shadows of its own.

## Shapes

Overlay markers are diamonds, 6 px half-size, pulsing 15% when urgent. Drains are 1.8 × 1.4 m
grates with five bars and a torus rim. The strike ring is 0.35 m wide with a 4.6 m outer radius. Off-screen targets are
arrowheads on the view edge. The crank ring is a 20 px circle with a 5 px round-capped stroke. In
the world, stalls are boxy timber frames with sagging striped cloth, roofs are four-sided cones,
and sandbags are flattened spheres.

## Components

- **Marker** (`src/game/overlay.ts`, `Marker`): `{ x, y, z, color, urgent?, label? }`. Shows a
  diamond with "Label 12 m" when in view, or an edge arrow with its distance when not.
- **Progress ring** (`OverlayState.channel`): fills over a stall while its awning is cranked, and
  over a drain while it is cleared.
- **Kit HUD** (`kit.hud`): `objective` (the goal and count), meters `health` "Strength" (labelled
  "Strength (sheltered)" under a saved awning) and `bridge` "Bridge clear". Counters: "Saved"
  ("3 of 8, 9 left"), "Drains open" ("4 / 6", working drains out of those not yet drowned),
  "Carrying", "Dash", "Storm" (the stage: Drizzle, Rising, Dam failing, Surge, Last stand, plus
  ", chain x3" while a save chain lasts) and "Score". `say` carries prompts and events. They all
  live in `src/game/index.ts`, in `update`.
- **Drain** (`src/game/storm.ts`, `Drain`): an iron grate with a glowing rim, a rubbish pile while
  clogged and a turning swirl while open.
- **Strike warning** (`Storm.call` and `update`): a blue ring over the water around a lamp post,
  growing for 1.9 s × the storm's warning factor, then a bolt, sparks and a light.
- **End screen** (`kit.end`): a title in the game's words ("The market stands", "The bridge went
  under", "The flood took you", "Too many stalls went under"), a one-sentence reason, and six
  result lines (time, stalls, drains cleared, best chain or stalls lost, lanterns, sandbags or
  bridge clearance).

## Responsive behavior

The kit switches its HUD between wide, upright and short. The overlay follows through
`hudroom.ts` and never draws over the kit's pieces or the safe-area insets. On touch the kit adds
the Work, Dash and Jump buttons, and edge arrows move left of them on a wide touch view. A DOM
check found no horizontal overflow at 390 and 1440 wide. Rendered layouts weren't inspected,
because WebGL on this machine was too slow to screenshot.

## Do's and Don'ts

- Do give every new marker a `label`, and keep its colour family: warm for goals, blue for
  supplies.
- Do place anything drawn on the HUD canvas from `kit.hud.layout()` through `hudRoom`, never from
  fixed pixel sizes.
- Do keep `theme` to the three tokens above, and add states through the kit's HUD rather than new
  panels.
- Don't add a second overlay font size or weight. Don't flash or shake when `kit.reducedMotion`
  is set. Keep any throb or flicker under 3 Hz (the strike ring is about 1.9 Hz).
- Recipe for a new objective type: add a `StallKind` in `market.ts`, its marker colour and label
  in `index.ts`, its prompt in `work()`, and its sound in `sound.ts`.
