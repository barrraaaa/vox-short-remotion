---
name: asset-prompt-writer
description: "Converts a timed storyboard into generation-ready prompts and a machine-readable asset manifest for every visual asset, organized by scene and layer. Specifies prompts, negative prompts, dimensions, transparency, alpha video, filenames, preparation, and Remotion transforms. Use between storyboard planning and Remotion scene implementation."
---

# Asset Prompt Writer

Turn the storyboard's visual requirements into an executable asset-production
brief. Produce one explicit entry for every external visual asset so an image or
video generation step—and later the Remotion agent—can work without guessing.

## Inputs

- Storyboard Markdown with locked visual system and beat breakdowns
- `script.json` and `voiceover-timing.json`
- Output language, locale, and on-screen language
- Reference images, existing asset packs, or brand constraints
- Optional asset-generation tool constraints

Do not infer locale from the chat or filenames. Preserve the storyboard's scene
IDs, beat IDs, layer order, coordinates, and timing. Do not redesign the
storyboard.

## Asset classification

Every visual must be classified as exactly one of:

- `image` — still photo, illustration, cut-out, texture, map, card, or prop
- `video` — animated footage, smoke, fire, ocean, particles, or alpha clip
- `svg` — generated vector asset or code-ready vector reference
- `code-generated` — charts, counters, maps, labels, diagrams, text, or shapes
  that should be built in Remotion rather than generated as media
- `existing` — an asset already present and reusable without regeneration

Never write an image-generation prompt for a `code-generated` asset. Instead,
write its implementation requirements.

## Required prompt fields

For every non-code asset, provide:

- Stable `assetId`
- Scene ID, beat ID, and layer (`background`, `midground`, `text`, or
  `foreground`)
- Type and intended filename
- Target width and height
- Aspect ratio and crop/object-fit behavior
- Transparent background requirement
- Alpha-video requirement, codec/container, loop, and trim notes when video
- A detailed generation prompt
- A negative prompt
- Style, lighting, camera, composition, and edge-quality requirements
- Any keying, masking, cleanup, or optimization steps
- Exact Remotion transform: `x`, `y`, `scale`, `scaleX`, `scaleY`, `rotation`,
  `opacity`, `zIndex`
- Enter/exit animation and spoken-anchor frame references

The prompt must describe the subject without embedding text that should instead
be rendered by Remotion. If a sign, label, date, number, or headline is needed,
mark it `code-generated` or request a clean blank surface.

## Output contract

Produce both:

```text
asset-prompts.md
asset-prompts.json
```

### JSON shape

```json
{
  "manifestVersion": 1,
  "language": "Indonesian",
  "locale": "id-ID",
  "sourceStoryboard": "content/example/id-ID/storyboard.md",
  "assets": [
    {
      "assetId": "scene-01-tambora-silhouette",
      "sceneId": "TamboraScene01Id",
      "beatId": 1,
      "layer": "midground",
      "type": "image",
      "filename": "tambora-silhouette.png",
      "dimensions": { "width": 760, "height": 760 },
      "aspectRatio": "1:1",
      "transparentBackground": true,
      "alphaVideo": false,
      "prompt": "...",
      "negativePrompt": "text, labels, watermark, ...",
      "preparation": ["preserve silhouette edge", "export RGBA PNG"],
      "remotion": {
        "x": 0,
        "y": 30,
        "scale": 0.88,
        "rotation": 0,
        "opacity": 1,
        "zIndex": 2,
        "enter": {
          "from": "bottom",
          "distance": 260,
          "durationInFrames": 42,
          "delayInFrames": 18
        }
      },
      "anchorFrames": [],
      "status": "to-generate"
    }
  ]
}
```

### Markdown shape

Organize the human-readable file by scene and layer. Each asset must include:

```markdown
### `scene-01-tambora-silhouette`

- **Scene / beat / layer:** `TamboraScene01Id` / 1 / midground
- **Type:** image
- **Filename:** `tambora-silhouette.png`
- **Size:** `760×760`, square, transparent RGBA PNG
- **Prompt:** [complete generation prompt]
- **Negative prompt:** [complete exclusions]
- **Preparation:** [keying, cleanup, resize, export, alpha notes]
- **Remotion transform:** `x 0 · y 30 · scale .88 · rotation 0° · opacity 1`
- **Animation:** `Enter: bottom · 260px · 42f · 18f`
- **Anchor frames:** [spoken-anchor frames]
```

## Prompt-writing rules

- Match the locked visual system exactly; do not introduce a new palette or
  art direction for one asset.
- Request clean silhouettes and transparent backgrounds for layered subjects.
- Request no text, letters, numbers, logos, watermark, or baked labels unless
  the storyboard explicitly requires them as part of the source media.
- Keep background plates static when the storyboard marks the background locked.
- For alpha video, specify the transparent subject, camera framing, duration,
  loop behavior, and VP9/WebM or the project's supported alpha format.
- If the only available source is a clip on a flat solid background (a
  green/blue screen or a solid plate such as `#0033B9`), specify chroma-keying
  it to a **true alpha WebM (VP9)** as a preparation step instead of shipping
  the solid background and relying on a blend mode in Remotion.
- For localized videos, do not bake Indonesian or English text into generated
  assets unless explicitly required. Render copy in Remotion for localization.
- Keep generated assets inside the declared safe zones and dimensions.

## Handoff

Pass `asset-prompts.md` and `asset-prompts.json` to the asset-generation or
asset-prep step. After the files exist under `public/`, pass them with the
storyboard and timing manifest to `storyboard-to-remotion`.

The Remotion agent must mark missing assets as blockers rather than silently
substituting unrelated visuals.
