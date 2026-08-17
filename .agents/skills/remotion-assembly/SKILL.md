---
name: remotion-assembly
description: "Assembles already-built Remotion scene compositions into a voiceover-synced master timeline with transitions, audio stems, duration math, and delivery settings. Preserves manual scene polish and does not redesign individual scenes. Use after scene code generation and before final rendering."
---

# Remotion Master Assembly

Own the final timeline, not the visual design of individual scenes. Assemble the
completed topic compositions in the order and durations defined by the
voiceover timing manifest.

## Inputs

- Completed scene components and their dedicated `<Composition>` registrations
- Storyboard scene order and transition instructions
- `voiceover-timing.json`, including language and locale
- Explicit output language, locale, and on-screen language
- Optional VO, music, and SFX files under `public/`
- Existing `src/MasterVideo.tsx` and `src/Composition.tsx`
- Any Remotion Studio dashboard props already saved by the user
- Locale-specific saved props and composition IDs

## Responsibilities

- Preserve one dedicated composition per topic and locale.
- Build the master scene order from the storyboard, not filesystem order.
- Use locale-specific composition IDs and never mix language-specific copy or
  audio stems in one final master unless explicitly requested.
- Use manifest-derived durations and frame offsets.
- Implement hard cuts, crossfades, or other transitions exactly as planned.
- Keep audio placement independent from individual scene components unless the
  delivery explicitly requires scene-local audio.
- Support two delivery modes:
  - **Baked audio:** VO, music, and SFX are mixed in the Remotion composition.
  - **Separate stems:** render clean video and deliver VO/music/SFX separately.
- Preserve values saved through the Remotion Studio dashboard. Do not reset
  inline scene `defaultProps` or rewrite scene JSX while assembling the master
  timeline.
- Ensure `MasterVideo` receives and passes the saved scene prop objects so
  standalone scene tuning is reflected in the final assembled render.

## Timeline rules

- Use the manifest's FPS and total duration.
- Treat `startFrame` as inclusive and `endFrame` as exclusive.
- For hard cuts, scene durations add directly to the master duration.
- For overlaps, subtract only the intentional transition overlap from the master
  duration and verify that the VO is not duplicated.
- Do not place the same global VO stem inside every overlapping scene.
- Keep a final hold or fade-to-black only when specified by the storyboard.

## Audio rules

- Reference local audio with `staticFile()`; never use machine-specific paths.
- Keep VO at full intelligibility.
- Duck music beneath VO with explicit volume and fade curves.
- Add SFX at manifest/storyboard cue frames and keep them short and subordinate.
- Gate baked audio behind a clear project-level setting when both delivery modes
  are needed.
- If stems are separate, document the exact files and render command in the
  assembly report.

## Implementation checklist

1. Read the timing manifest and storyboard scene map.
2. Inspect `MasterVideo.tsx` and existing registrations before editing.
3. Add or update scene entries without changing scene internals.
4. Calculate and export the master duration from the actual entries.
5. Register the master composition with the correct width, height, FPS, and
   duration.
6. Add global audio only once at the master level when audio is baked.
7. Confirm each scene's local duration agrees with its `<Composition>`.
8. Preserve any Remotion Studio dashboard values and record intentional timing
   exceptions.
9. Render frames at every transition and at every major VO anchor, both in the
   standalone scene and in `MasterVideo`.

## Assembly report

Write a short report containing:

- Language, locale, and on-screen language
- Scene order and frame windows
- Transition type and overlap per boundary
- Master FPS and duration
- Audio delivery mode and stem paths
- Any Remotion Studio dashboard values or intentional timing exceptions
- Verification commands and results

## Handoff

Pass the assembled project to `remotion-qa`. QA may report differences between
the storyboard and saved Studio dashboard values, but must not automatically
revert intentional creative changes.
