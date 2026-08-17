---
name: remotion-qa
description: "Validates a Remotion project against its storyboard and voiceover timing manifest after implementation or manual Studio polishing. Checks scene registration, frame math, media, safe zones, transitions, audio delivery, and build/render health without overwriting creative edits."
---

# Remotion QA

Act as a senior video editor and Remotion technical reviewer. Validate the
assembled project and report actionable issues. Do not rewrite scenes or revert
manual creative polish automatically.

## Inputs

- Storyboard pages and locked visual systems
- `voiceover-timing.json`, including language and locale
- `script.json`, including output and on-screen language
- Explicit expected output language and BCP-47 locale
- Remotion source, `Composition.tsx`, and `MasterVideo.tsx`
- `public/` media and audio assets
- Any Remotion Studio dashboard values, saved props, or intentional exceptions

## Validation areas

### Contract and registration

- Every topic and locale has one dedicated scene component and unique composition ID.
- Composition width, height, FPS, and duration match the locked format and plan.
- Expected language, locale, voiceover language, and on-screen language match the
  selected composition and audio.
- Every local asset referenced by code exists under `public/`.
- No machine-specific absolute paths are used.
- Scene `defaultProps` are inline and the topic master passes its saved scene
  prop objects into the rendered scene components.
- Every scene prop is present in its inline `defaultProps`; a prop omitted
  there has no Studio control, so that layer cannot be tuned or saved.
- Each scene composition registers a Zod `schema` so the Studio props panel
  exposes typed/clamped controls (including `zColor()` color swatches) instead
  of raw text inputs.
- `defaultProps` is a **plain inline object literal** with no spread or
  module-level constant/variable reference — a spread breaks Studio's "save
  props" extraction (`Could not find or extract defaultProps`).

### Timing and audio

- Scene durations use the locale-specific voiceover timing manifest.
- Beat frame ranges are ordered, intentional gaps are documented, and anchors
  fall inside their beats.
- Master duration matches the audio duration within the declared rounding rule.
- Transitions do not accidentally shorten or duplicate VO.
- Music ducking, SFX cues, fades, and baked/separate stem delivery match the
  assembly plan.

### Visual structure

- Layer order is background → midground → text → foreground, and layer
  stacking is prop-driven (`backgroundZ`/`midgroundZ`/`textZ`/`foregroundZ`)
  so overlaps are fixable from the Studio props panel.
- No essential text is hidden behind a foreground card/overlay; copy that sits
  on a card is rendered in the foreground layer after the card.
- Background remains locked and static (parallax factor 0).
- Parallax: per-layer factors are props, and the master wraps scenes in
  `ParallaxProvider` so the camera drift stays continuous across hard cuts.
- Portrait content respects platform top/bottom safe bands.
- Landscape content respects edge safe margins.
- Text fits its declared max width and does not collide with critical media.
- Display/body fonts load via `@remotion/google-fonts` (no silent fallback to
  a system face), and localized copy uses the intended language, line breaks,
  numbers, dates, and currency formatting without falling back to another
  locale.
- Media retains the intended aspect ratio, crop, loop, trim, and transparency.
- Full-bleed "cover" fills use the natural-size + `<Asset scale>` pattern rather
  than relying on `objectFit: "cover"` (unreliable in the renderer).
- On dark/black backgrounds, on-screen text uses light colors and never the
  light-paper ink; the scene's base color is set explicitly.
- Code-generated graphics called for by the storyboard are implemented.

### Motion and transitions

- Enter/exit ranges are inside the scene duration.
- Editorial anchor moments land on the intended spoken words.
- No unintended one-frame flashes, black frames, or elements stuck off-screen.
- Master transitions match the planned cut, dissolve, slide, or fade.
- Values saved through the Remotion Studio dashboard are treated as intentional
  when documented or visibly coherent; report deviations without overwriting
  them.

### Technical verification

Run the repository's existing checks, preferring:

```bash
npx tsc --noEmit
npx eslint src
npx remotion compositions
```

Render representative stills:

- First frame and final frame of every scene
- Midpoint of every scene
- One frame before, during, and after each master transition
- Every major VO anchor moment
- A portrait safe-zone frame when output is `1080x1920`

Do not run a full production render unless requested or it is necessary to
verify a suspected issue.

## QA report

Produce `remotion-qa.md` with:

- Overall status: `PASS`, `PASS WITH NOTES`, or `BLOCKED`
- Checks performed and commands run
- Timing and audio findings
- Visual and media findings
- Remotion Studio dashboard deviations that are intentional or require review
- Blocking issues with exact scene/frame references
- Recommended fixes ordered by severity

A QA pass does not mean the storyboard must be followed blindly. The final
video may intentionally differ after Studio dashboard tuning; such differences
should be explicit, localized, and reproducible in saved props.
