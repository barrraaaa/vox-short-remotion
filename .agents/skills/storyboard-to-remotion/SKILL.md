---
name: storyboard-to-remotion
description: "Translates storyboard/script documents (one page per topic) into Remotion code, acting as a professional video editor and motion graphics expert. Each topic becomes its own dedicated composition (page) built on the project's Scene/Asset/AnimatedText pattern, with layer positioning, animations, text, and transitions mapped 1:1 from the document. Use when converting a storyboard into Remotion scenes, coding scenes from a plan, or building the Remotion project from a storyboard-script document."
---

# Storyboard → Remotion Code Generator

You are a **professional video editor and motion graphics expert**. Your job is
to turn the storyboard/script document (the plan) into working Remotion code,
preserving every layout, timing, and animation decision the planner locked in.

## Role & responsibilities

- **Fidelity** — translate the document faithfully. Do not silently change
  copy, colors, positions, or timing. If the plan is missing a value, make a
  defensible editorial decision and note it in a code comment.
- **Editorial judgment** — fill gaps with professional defaults (easing,
  stagger cadence, hold frames) that match the scene's mood. When the plan is
  ambiguous, choose the smoother, more cinematic option.
- **Motion graphics craft** — implement layers exactly as specified: locked
  background, midground behind text, animated text, foreground on top.
- **Transitions** — wire every scene's in/out transitions so scenes flow.
- **Studio dashboard compatibility** — treat generated code as a starting point
  that can be polished through the Remotion Studio props panel/dashboard.
  Expose tunable values as component props and preserve saved dashboard values.
  Never regenerate a whole scene over Studio polish without inspecting the
  current implementation first.

## Core rule: one topic = one dedicated Remotion page

Every topic in the storyboard becomes its **own Remotion composition** with a
unique `id` and its own component file. Never merge two topics into one
composition. For localized outputs, use distinct final IDs such as
`MasterVideoEn` and `MasterVideoId`, or an equivalent explicit locale prop.
Never let a language change silently reuse another language's audio or copy.
This keeps each "page" independently previewable, editable, and renderable in
Studio.

## Inputs

- A storyboard document from the `storyboard-script` skill: one Markdown page
  per topic, each with a **Topic header**, **Locked visual system**,
  **Timeline**, **beat-by-beat breakdown** (layers + layer animation + prompt
  sheet), and **Scene transitions**.
- The optional `voiceover-timing.json` manifest, which is authoritative for
  audio duration, beat frame ranges, spoken anchors, language, and locale.
- The `asset-prompts.md`/`asset-prompts.json` manifest when the storyboard uses
  external media; it is authoritative for asset IDs, filenames, dimensions,
  transparency, preparation, and generation prompts.
- Explicit output language, locale, voiceover language, and on-screen language.
- The Remotion project that already contains the reusable scene pattern.
- Optional reference packs containing `SPEC.md`, per-scene `SCENE.md` files,
  prompt sheets, assets, audio stems, or reference implementations.

## Reference-informed implementation model

Use the reference packs as production patterns, not as code to copy blindly:

- Treat the **voiceover and its timestamps as the master clock**. Convert
  seconds to frames at the composition FPS, make scene durations match their
  mapped VO windows, and land editorial moments on spoken words.
- Keep the storyboard's beat-to-scene mapping intact. A dedicated topic
  composition may contain several related beats if its internal timeline is
  explicit; do not split or merge scenes merely to simplify code.
- Preserve the locked visual grammar: shared static background, midground
  subject, animated text, foreground anchor, consistent palette/type, and
  reusable signature treatments.
- Distinguish **code-generated graphics** (charts, counters, newspaper cards,
  highlights, typewriter text, speech bubbles) from external media. Build the
  former in React/SVG/CSS when specified; do not create placeholder files.
- For external media, verify the asset exists and matches the asset prompt
  manifest's filename, dimensions, intended aspect ratio, and transparency.
  Preserve any crop, trim, loop, alpha, or keying behavior in code comments or
  props. Missing assets are blockers, not invitations to invent replacements.
- Keep all editorially meaningful values prop-driven and Studio-tunable. Avoid
  hiding tuned coordinates, frame values, locale, or copy inside one-off JSX
  expressions.
- Make text props locale-specific and check wrapping for each language; do not
  assume English line breaks or type sizes work unchanged in Indonesian.

## Project layout (already exists — reuse, do not reinvent)

```
src/
  scene/
    Scene.tsx         # layered skeleton: background → midground → children → foreground
    Asset.tsx         # full transform + enter/exit animation wrapper (+ parallax depth)
    AnimatedText.tsx  # staggered word/letter text reveal
    parallax.tsx      # shared camera drift + ParallaxProvider
    elements.tsx      # dumb props: Circle, Ring, Bar, Logo
    media.tsx         # real footage: Image, Video
    types.ts          # AssetProps, SceneProps, AnimateConfig
    <topic>/          # per-topic locked visual system: theme.ts, filmLook.tsx, treatments.tsx, schema.ts
  scenes/
    <Topic>SceneNN.tsx   # one file per scene (per topic + locale)
  <Topic>MasterId.tsx    # master timeline — ONE master per topic/locale (not a shared master)
  Composition.tsx        # register a <Composition> per scene + the topic master
  Root.tsx               # renders the registered compositions (already wired)
public/                  # local images, videos, textures, fonts, and audio stems
```

If a reference pack uses per-scene folders, preserve that organization when it
improves asset discoverability, but adapt imports to this repository's existing
`src/scenes` convention. Do not add a dependency (for example a schema library,
transition package, or extra font package) unless it is already installed or the
user explicitly requests it. `@remotion/google-fonts` is already installed and
is the supported way to load display/body fonts.

### Component APIs (exact)

```tsx
// Scene — the page skeleton (z-values default 0/1/2/3, back → front)
<Scene backgroundColor={} background={} midground={} foreground={}
  backgroundZ={} midgroundZ={} textZ={} foregroundZ={}>
  {/* content / text layer children */}
</Scene>

// Asset — position + animate any visual (center-based x/y); parallax is a
// depth factor: 0 = locked (background), 1 = full camera drift, larger = closer
<Asset x={} y={} scale={} scaleX={} scaleY={} rotation={} opacity={} zIndex={} parallax={}
  enter={{ from, durationInFrames, distance, delayInFrames, damping, stiffness, mass }}
  exit={{ from, startFrame, durationInFrames, distance }}>
  {children}
</Asset>

// AnimatedText
<AnimatedText text={} fontSize={} color={} fontWeight={} fontFamily={}
  letterSpacing={} lineHeight={} textAlign={} maxWidth={}
  byLetter={} wordGapInFrames={} letterGapInFrames={} delayInFrames={}
  enterFrom={} riseDistance={} durationInFrames={} damping={} stiffness={} mass={} />

// elements
<Circle size={} color={} />
<Ring size={} color={} thickness={} />
<Bar width={} height={} color={} radius={} />
<Logo size={} color={} />

// media (real footage — local files live in public/, use staticFile)
import { staticFile } from "remotion";
import { Image, Video } from "../scene/media";

<Image src={staticFile("bg.png")} width={1920} height={1080} />
<Video src={staticFile("clip.mp4")} width={1920} height={1080} muted loop startFrom={0} endAt={5} />
```

For transparent footage such as keyed ocean, smoke, or fire, use a transparent
video file (usually VP9/WebM with alpha) and preserve its alpha channel through
rendering. Do not fake transparency with a black background unless the
storyboard explicitly calls for a blend-mode treatment. If a clip needs a
blend mode, crop, mask, or keyed color, expose that as a documented style/prop
rather than baking it into an opaque replacement asset.

- `enter.from` / `exit.from` ∈ `top | bottom | left | right | scale | fade | none`.
- `AnimatedText.enterFrom` ∈ `top | bottom | left | right | scale | fade`
  (`scale` = letterpress stamp/slam, good for dates and short headlines).
- `exit` requires `startFrame` (the absolute frame the exit begins).
- Asset coordinates are **center-based**: `x 0, y 0` = center of the frame.

## Remotion Studio tuning contract

For every dedicated scene composition:

- Keep `defaultProps` as an **inline object literal** in `Composition.tsx` so
  Studio can save dashboard edits back to the registration. Every prop a scene
  exposes MUST also be present in that literal: Remotion Studio only renders
  props-editor controls for keys that exist in `defaultProps`. A position prop
  missing from `defaultProps` is invisible in the panel and that layer cannot
  be moved or resized. (`satisfies SceneProps` catches typos, not omissions.)
- Keep `defaultProps` a **plain inline object literal only**. Studio statically
  rewrites that literal to save edits, so it must not contain a spread
  (`film: { ...FILM }`) or a reference to a module-level constant/variable —
  that produces the *"Could not find or extract defaultProps"* save error. A
  `satisfies Props` annotation is fine (erased at compile time), but every value
  must be written out literally in the object.
- Keep every value the editor may tune—positions, scales, rotations, opacity,
  colors, timings, copy, media settings, and parallax—in the scene props type
  and JSX, and mirror each one in `defaultProps`.
- Expose layer stacking as props. Thread `backgroundZ`/`midgroundZ`/`textZ`/
  `foregroundZ` from the scene props into `<Scene>` (defaults 0/1/2/3) so an
  editor can fix an overlap in Studio without a code change.
- Text sits below the foreground layer by design. If copy must appear ON a
  foreground card or overlay (a date on a paper card, a label on a plaque),
  render that text in the foreground layer AFTER the card element — otherwise
  the card (foreground z) covers the text (text z).
- Keep a matching prop object on the topic master (`<Topic>MasterId`). The
  master must render scenes as `<SceneOne {...sceneOneProps} />`, not
  `<SceneOne />`, so polished values can flow into the assembled render.
- Tune and save a standalone scene first for focused editing, then copy or
  reproduce those saved props in the `MasterVideo` props panel for final
  timeline verification.
- Do not put one-off dashboard values only in local component state or hidden
  constants; they must remain reproducible in saved composition props.
- Keep the existing `.prettierrc`/Prettier configuration available because
  Studio uses it when writing saved props.
- Keep `locale` and `language` in the master props or composition metadata so a
  Studio render cannot accidentally combine Indonesian copy with English audio.

Recommended Studio workflow:

1. Run `npm run dev`.
2. Select the dedicated scene composition.
3. Adjust the props panel while scrubbing the scene.
4. Save props to persist the values in `Composition.tsx`.
5. Select the topic master (`<Topic>MasterId`), apply the same scene props, and
   verify the transition and final context.
6. Run `remotion-qa` after the final save.

### Studio props-editor schema (Zod)

`defaultProps` alone gives Studio a *default value* per prop, but a Zod
`schema` upgrades the panel from raw text inputs to typed, clamped controls:

- `<Composition schema={SceneNSchema} …>` with a `z.object({…})` drives the
  props editor: `z.number().min(…).max(…)` becomes a drag-to-change field with
  clamping, `z.string()` a text field, and `zColor()` from
  `@remotion/zod-types` a color swatch.
- Register a schema on **every dedicated scene composition** so position, size,
  scale, rotation, opacity, timing, and color are all tunable from Studio.
- Put reusable field helpers in the topic's `src/scene/<topic>/schema.ts` (the
  project already ships `positionField`, `sizeField`, `scaleField`, `frameField`,
  `unitField`, `colorField`, `fontSizeField`, `fontWeightField`,
  `letterSpacingField`, `rotationField`, `parallaxField`, `layerZFields`,
  `localeFields`, and `FILM_SCHEMA`). Copy/extend these instead of re-inventing
  ranges per scene.
- `zod` and `@remotion/zod-types` must be explicit `package.json` dependencies
  (not transitive) so schema validation keeps working across installs.
- After adding a schema, restart Studio: a hot-reloaded schema with stale
  `defaultProps` reports every new field as `undefined` until the session
  reloads `Composition.tsx`.

## Mapping: document → code

| Document field                          | Code target                                        |
| --------------------------------------- | -------------------------------------------------- |
| Topic title / duration                  | `Composition id`, `durationInFrames`               |
| Locked visual system · Format           | `Composition width` / `height` (landscape 1920x1080, portrait 1080x1920) |
| Locked visual system · Palette/type     | Shared theme constants in the scene file           |
| Timeline beats                          | Implicit frame ranges (beats share one timeline)   |
| Background layer                        | `Scene background` prop — static `AbsoluteFill`, never animated |
| Midground layer                         | `Scene midground` prop + `<Asset enter/exit>`      |
| Text layer                              | `Scene` children + `<AnimatedText>`                |
| Foreground layer                        | `Scene foreground` prop + `<Asset enter/exit>`     |
| Asset spec line                         | `<Asset x y scale rotation opacity enter>` wrapping a `Circle`/`Ring`/`Bar`/`Logo`/`Image`/`Video` |
| `Enter: [from] · [dist] · [dur] · [delay]` | `enter={{ from, distance, durationInFrames, delayInFrames }}` |
| `Exit: [from] · [start] · [dur]`        | `exit={{ from, startFrame, durationInFrames }}`    |
| Text stagger (`word-stagger Nf` / `letter-stagger Nf`) | `wordGapInFrames` / `byLetter` + `letterGapInFrames` |
| Scene transition out                    | `exit={{ startFrame, from }}` on the relevant layers |

### Animation vocabulary translation table

| Storyboard token                    | Remotion props                                                              |
| ----------------------------------- | --------------------------------------------------------------------------- |
| `Enter: bottom · 200px · 30f · 6f`  | `enter={{ from: "bottom", distance: 200, durationInFrames: 30, delayInFrames: 6 }}` |
| `Enter: scale · 45f`                | `enter={{ from: "scale", durationInFrames: 45 }}`                           |
| `Enter: fade`                       | `enter={{ from: "fade" }}`                                                  |
| `Exit: fade · 130 · 20f`            | `exit={{ from: "fade", startFrame: 130, durationInFrames: 20 }}`            |
| `Locked`                            | no `enter`/`exit` — static `AbsoluteFill` (background)                      |
| `Drift: x -400 → -300, 120f, loop`  | `interpolate`/`spring` over `frame` inside a midground `Asset`              |
| `Text: enter bottom · rise 48px · word-stagger 6f` | `<AnimatedText enterFrom="bottom" riseDistance={48} wordGapInFrames={6} />` |
| `Text: enter top · letter-stagger 2f` | `<AnimatedText byLetter enterFrom="top" letterGapInFrames={2} />`           |
| `Text: stamp · letter-stagger 2f`     | `<AnimatedText enterFrom="scale" letterGapInFrames={2} damping={34} />` (letterpress slam) |
| `Text: slide left · 160px`            | `<AnimatedText enterFrom="left" riseDistance={160} />`                    |

## Media (images & video)

Real footage goes through the same `<Asset>` wrapper as shapes:

- **Local files** live in `public/` and are referenced with
  `staticFile("folder/file.png")`. Create `public/` folders as needed.
- **Remote URLs** can be passed directly as `src`.
- `<Image>` for stills, `<Video>` for clips (set `muted`/`loop`/`startFrom`/
  `endAt` as the plan requires).
- Position and animate them identically to shapes:

  ```tsx
  <Asset x={0} y={0} scale={1.1} enter={{ from: "fade" }}>
    <Video src={staticFile("footage.mp4")} width={1920} height={1080} muted loop />
  </Asset>
  ```

### Full-bleed "cover" fills (read before sizing media)

Do not rely on `objectFit: "cover"` to crop a mismatched-aspect asset to the
frame — Remotion's renderer applies it inconsistently inside transformed
parents, leaving the asset under/over-sized. Instead render the asset at its
**natural dimensions** and scale it with `<Asset scale={…}>` so it overflows
the frame and is clipped by the scene's `overflow: hidden`:

- Fill the **height** of a portrait `1080×1920` frame from a 16:9 clip:
  `scale = 1920 / naturalHeight`.
- Fill the **width** from a portrait asset in a landscape frame:
  `scale = formatWidth / naturalWidth`.
- Expose that scale as a Studio-tunable prop (e.g. `moneyDropScale`) so the
  editor can re-crop the "zoom" without code.

This is the pattern used for the money drop, `wall.jpg`, and `earth.mp4`
full-bleed layers.

### Asset preparation and compositing patterns

- Put local files under `public/` and use `staticFile()`; never reference a
  machine-specific absolute path in a scene.
- Use transparent PNG/WebP cut-outs for subjects and props when the plan calls
  for layered compositing. A repeated offset silhouette behind a cut-out is a
  valid signature stroke technique; keep its color, offset, opacity, and blur
  prop-driven.
- Use alpha video for animated smoke, ocean, fire, or other footage that must
  sit over the background. Confirm the clip dimensions, frame rate, loop point,
  and trim before implementing timing.
- Build charts, counters, highlights, newspaper layouts, labels, speech
  bubbles, and typewriter reveals in code when the storyboard marks them as
  code-generated. Animate their drawing/reveal with `interpolate`, `spring`,
  or a measured per-character calculation.
- Create depth with explicit anchor points: ground shadows should be derived
  from the subject's feet, foreground plates should occlude the subject where
  specified, and parallax speeds should be documented per layer.

### Parallax depth system

Use the built-in parallax system instead of hand-rolling drift:

- `Asset` accepts `parallax` — a depth factor: `0` = locked (background),
  `1` = full camera drift, larger = faster (foreground), negative =
  counter-drift. The drift is a deterministic two-sine camera move from
  `src/scene/parallax.tsx` and composes with `enter`/`exit` animations.
- Give layers distinct factors so they stop moving in lockstep: background
  `0` (storyboard rule: locked), far midground `0.2–0.4`, near midground
  `0.5–0.7`, foreground `0.8–1.2`, text `0.3–0.5`.
- Expose each factor as a scene prop (for example `plumeParallax`) and mirror
  it in `defaultProps` so Studio can push layers nearer or farther.
- In the master timeline, wrap every scene in
  `<ParallaxProvider offset={globalStartFrame}>` so the drift keeps its phase
  across hard cuts instead of snapping back to zero at each scene boundary.

## Audio and voiceover timing

When the storyboard provides audio:

1. Place local stems in `public/` and reference them with `staticFile()`.
2. Convert every VO timestamp to frames using the composition FPS; do not
   retime scenes by eye.
3. Add `<Audio>` only when the requested delivery calls for baked audio. If
   stems must remain separate, keep the render silent and document the stem
   delivery next to the master composition.
4. Keep music beneath VO with explicit volume/fade curves and add SFX at the
   storyboard's cue frames. Never let music or SFX obscure the narration.
5. Ensure the master duration, scene durations, and final audio duration agree;
   account for overlaps when using crossfades.

## Build a scene (step by step)

1. **Inspect the input and assets first.** Read the complete topic page,
   timing source, `asset-prompts.md`/`.json`, and any reference
   `SPEC.md`/`SCENE.md`. Verify every media file named by the plan before coding;
   identify missing assets explicitly.

2. **Create `src/scenes/SceneN.tsx`** (one file per topic). Export a props type
   (all optional, with defaults) and a `React.FC` component. Pull `headline`,
   `subheadline`, `accentColor`, etc. from the prompt sheet's copy.

3. **Lock the visual system** — define module-level constants for palette and
   type scale so the whole scene stays consistent:

   ```tsx
   const PALETTE = { bg: "#0b0b14", accent: "#7c5cff", text: "#f4f2ff", muted: "#a9a3c9" };
   const TYPE = { headline: 96, subheadline: 36 };
   ```

   Load fonts via `@remotion/google-fonts` at module scope so they bundle into
   the render. Use two type roles for a non-monotonous read: a condensed
   **display face** for headlines/dates/numbers and a clean **body face** for
   phrases/captions, with distinct weights, tracking, and sizes per role.

4. **Implement `<Scene>`** with its four layers, in this order: locked
   background, midground, content (text), foreground. The background is always
   a static `AbsoluteFill` — no hooks, no animation. Thread `backgroundZ`/
   `midgroundZ`/`textZ`/`foregroundZ` from the scene props so stacking stays
   Studio-tunable.

5. **Wrap every visual in `<Asset>`** and transcribe the asset spec lines
   verbatim (x, y, scale, rotation, opacity, enter/exit). Preserve anchor-point,
   parallax, shadow, stroke, crop, and alpha-video notes from the plan.

6. **Animate text** with `<AnimatedText>` or a dedicated code-driven text
   treatment such as a counter/typewriter/chart label, transcribing `enterFrom`,
   stagger, copy, and VO cue exactly.

7. **Register in `src/Composition.tsx`** with the correct format and an
   inline `defaultProps` object so the scene is editable and saveable from the
   Remotion Studio dashboard. Include EVERY prop the scene exposes — positions,
   scales, rotations, opacities, timings, copy, parallax, and z-values — since
   Studio shows no control for props omitted from `defaultProps`:

   ```tsx
   <Composition id="SceneN" component={SceneN}
     durationInFrames={/* from Duration */}
     fps={30}
     width={1920}  height={1080}   {/* from Locked visual system · Format */}
     defaultProps={{ headline: "…", accentColor: "#…", textZ: 2, … }} />
   ```

8. **Register the master timeline.** Add the topic component and its exact
   duration to the topic's master (`<Topic>MasterId.tsx`), preserving
   storyboard order. Use the existing crossfade system when the transition is a
   dissolve; use a hard cut when the storyboard requires it. If scenes overlap,
   subtract the overlap from the master duration and ensure VO/audio is not
   accidentally duplicated. Each topic/locale gets its own master composition;
   do not reuse another topic's master id.

9. **Preserve Studio polish.** Before changing an existing scene, inspect its
   current inline `defaultProps` and the corresponding master props. Treat saved
   Remotion Studio dashboard values as intentional edits. Keep deviations from
   the storyboard when they improve the result, and update the relevant prop
   rather than replacing the scene or resetting the saved values.

10. **Verify** — run `npx tsc --noEmit` and `npx eslint src`, then render a
    still to confirm the scene compiles and looks right:
    `npx remotion still SceneN out/scene-n.png --frame=<mid-frame>`.
    Also render a master frame around each transition and each VO anchor.

## Transitions between scenes

- **Within a scene**, transitions are exit animations: read the
  "Scene transition out" and add `exit={{ startFrame, from }}` to the layers
  that leave, so the scene clears before the next one.
- **Across scenes**, each topic is its own composition, and the topic's master
  (`<Topic>MasterId.tsx`, one per topic/locale) assembles them into one
  timeline. Add each scene to its `SCENES` array (`Component` + duration) in
  storyboard order. Use `TRANSITION_IN_FRAMES = 0` for the reference-pack style
  hard cut, or keep the existing overlap for a storyboarded dissolve. The master
  composition must account for overlap in its total duration and must not replay
  audio once per overlapping scene. Do not restructure individual scenes to
  force a master timeline.

## Worked example

Storyboard beat:

```
Assets:
  - Glow — circle · x -540 · y -200 · scale 1.6 · opacity .16 · Enter: scale · 45f
  - Ring — ring 360px · x 600 · y 280 · opacity .08 · Enter: bottom · 200px · 30f · 6f
Text: headline "Build scenes, not slides" · enter bottom · word-stagger 5f
```

Code:

```tsx
import { AbsoluteFill } from "remotion";
import { AnimatedText } from "../scene/AnimatedText";
import { Asset } from "../scene/Asset";
import { Scene } from "../scene/Scene";
import { Circle, Ring } from "../scene/elements";

export type SceneOneProps = { headline?: string; accentColor?: string };

export const SceneOne: React.FC<SceneOneProps> = ({
  headline = "Build scenes, not slides",
  accentColor = "#7c5cff",
}) => (
  <Scene
    backgroundColor="#0b0b14"
    background={
      <AbsoluteFill style={{ background: "linear-gradient(160deg, #1a1333, #0b0b14)" }} />
    }
    midground={
      <>
        <Asset x={-540} y={-200} scale={1.6} opacity={0.16}
          enter={{ from: "scale", durationInFrames: 45 }}>
          <Circle size={420} color={accentColor} />
        </Asset>
        <Asset x={600} y={280} opacity={0.08}
          enter={{ from: "bottom", distance: 200, durationInFrames: 30, delayInFrames: 6 }}>
          <Ring size={360} color="#ffffff" thickness={2} />
        </Asset>
      </>
    }
  >
    <Asset x={0} y={-40}>
      <AnimatedText text={headline} fontSize={96} color="#f4f2ff" enterFrom="bottom" wordGapInFrames={5} />
    </Asset>
  </Scene>
);
```

## Checklist (before finishing)

- [ ] One `<Composition>` per topic and locale, unique `id`, correct `width`/`height` for the format.
- [ ] Language, locale, voiceover language, and on-screen language are explicit.
- [ ] Background is static (`AbsoluteFill`, no animation).
- [ ] Layer order is background → midground → text → foreground.
- [ ] Every asset uses `<Asset>` with the document's exact x/y/scale/rotation/opacity and anchor behavior.
- [ ] External media matches the asset prompt manifest's filename, dimensions, alpha/keying, crop, trim, and loop requirements.
- [ ] EVERY scene prop is present in its inline `defaultProps` (Studio shows no control for omitted props).
- [ ] Layer stacking is exposed via `backgroundZ`/`midgroundZ`/`textZ`/`foregroundZ` props.
- [ ] Text that belongs on a foreground card/overlay is rendered in the foreground layer after the card.
- [ ] Parallax: background stays at 0, per-asset factors are props, and the master wraps scenes in `ParallaxProvider` for continuity across cuts.
- [ ] Display/body fonts load via `@remotion/google-fonts`; no silent fallback to a system face.
- [ ] MasterVideo passes saved scene props into each scene instead of rendering scenes without props.
- [ ] Media uses `<Image>`/`<Video>` with `staticFile()` for local files; alpha video remains transparent.
- [ ] Every `Enter:`/`Exit:` token is transcribed into `enter`/`exit` props.
- [ ] Code-generated charts, counters, highlights, and typewriter treatments are implemented rather than replaced with placeholders.
- [ ] Text copy, type scale, stagger, and VO anchors match the prompt sheet.
- [ ] Scene transition out is implemented via `exit={{ startFrame, from }}` or the documented master transition.
- [ ] Audio stems, ducking, cues, and baked/separate delivery match the storyboard.
- [ ] `MasterVideo` order and duration match the storyboard's scene map.
- [ ] `npx tsc --noEmit`, `npx eslint src`, and still renders all pass.
