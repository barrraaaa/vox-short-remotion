# Tambora — Asset Generation Brief

**Source storyboard:** `content/tambora/id-ID/storyboard.md`
**Language:** Indonesian
**Locale:** `id-ID`
**Format:** `1080×1920` portrait
**FPS:** 30
**Status:** External assets are `to-generate` unless marked `code-generated`.

These prompts create clean media plates for Remotion. Do not bake Indonesian
headlines, dates, numbers, labels, logos, or subtitles into generated images;
all editorial copy is rendered in Remotion for localization and timing.

## Shared generation rules

- Use the locked Tambora palette: obsidian `#11131A`, ash `#D7D1C5`, magma red
  `#E64A2E`, sulfur gold `#F1B62C`, ember orange `#FF6A2A`, cold sky `#7FA6C5`.
- Preserve portrait-safe composition with at least 80px side clearance.
- Transparent cut-outs must be exported as clean RGBA PNGs with no halo.
- Alpha footage must be VP9/WebM with a real alpha channel, not black-screen
  footage.
- Avoid baked text, numbers, dates, watermarks, logos, and UI elements.
- Keep the visual style editorial, cinematic, tactile, and consistent across all
  scenes; do not generate photorealistic gore or graphic casualties.

## Scene 1 — `TamboraScene01Id`

### `tambora-scene-01-background`

- **Layer:** background
- **Type:** image
- **Filename:** `tambora-background-obsidian.png`
- **Size:** `1080×1920`, full-frame PNG; locked/static
- **Prompt:** Vertical 9:16 cinematic volcanic paper texture, deep obsidian black
  and charcoal gray, very subtle ash grain and sparse dust specks, soft central
  negative space for a mountain silhouette and Indonesian typography, restrained
  warm ember haze near the lower middle, documentary motion-graphics plate,
  flat even texture, no perspective.
- **Negative prompt:** text, letters, numbers, map labels, watermark, logo,
  people, buildings, bright lava, high-contrast objects, border, UI, frame.
- **Preparation:** Resize/crop to exactly 1080×1920; preserve dark neutral
  background; export PNG; do not animate this plate.

### `tambora-scene-01-sumbawa-map`

- **Layer:** midground
- **Type:** image
- **Filename:** `sumbawa-map.png`
- **Size:** `760×620`, transparent PNG
- **Prompt:** Simplified editorial cut-out map silhouette of Sumbawa island viewed
  from above, clean irregular coastline, charcoal ink contour with muted ash
  fill, subtle topographic paper texture, small unmarked volcanic ridge area,
  flat documentary infographic style, isolated on transparent background.
- **Negative prompt:** text, labels, place names, compass, legend, border, logo,
  watermark, photorealism, extra islands, blue ocean background.
- **Preparation:** Remove all background pixels; preserve coastline edge; export
  RGBA PNG; keep island centered in the canvas.
- **Remotion transform:** `x 0 · y 220 · scale .86 · rotation 0° · opacity .92`.

### `tambora-scene-01-tambora-silhouette`

- **Layer:** midground
- **Type:** image
- **Filename:** `tambora-silhouette.png`
- **Size:** `760×760`, transparent PNG
- **Prompt:** Dramatic editorial silhouette of Mount Tambora, broad volcanic cone
  with a slightly irregular summit, charcoal-black rock mass, subtle ember-red
  rim light on one side, bold clean cut-out edges, tactile ink-and-paper
  documentary illustration, centered and isolated on transparent background.
- **Negative prompt:** text, labels, people, buildings, trees in foreground,
  watermark, logo, smoke baked into the silhouette, fuzzy halo, white background.
- **Preparation:** Export clean RGBA PNG; preserve the full mountain contour;
  generate a separate red-stroke duplicate in code, not inside the image.
- **Remotion transform:** `x 0 · y 30 · scale .88 · rotation 0° · opacity 1`.

### `tambora-scene-01-ash-plume`

- **Layer:** midground
- **Type:** code-generated
- **Filename:** none (generated in Remotion)
- **Component:** `<AshPlume>` from `src/scene/AshPlume.tsx`
- **Still input:** `ash-plume-still.png` (see below)
- **Behavior:** Two layered stills rise, grow, and boil on a 120-frame loop;
  code-generated ash particles drift upward; `mixBlendMode` composes the PNG.
- **Remotion transform:** `x 0 · y -300 · scale .90 · rotation 0° · opacity .86`;
  `layers 2 · particleDensity .55 · boilStrength 1`.

### `tambora-scene-01-ash-plume-still`

- **Layer:** midground input plate
- **Type:** image
- **Filename:** `ash-plume-still.png`
- **Size:** `900×1180`, transparent or dark PNG
- **Prompt:** Tall cinematic ash column rising vertically, dense charcoal-gray
  smoke with subtle ember-orange highlights and soft blurred edges, no text,
  no watermark, no foreground objects, suitable for `mixBlendMode` compositing.
- **Negative prompt:** text, numbers, logo, watermark, fireball, explosion
  shockwave, people, buildings, hard rectangular edges, blue sky background.
- **Preparation:** Export as RGBA PNG with a black or transparent base so the
  `AshPlume` blend mode can composite it; no baked animation.

### Code-generated layer assets

- `GlobalRings` — SVG latitude rings, no generation prompt; draw with
  interpolation from local frames 250–298.
- `MagmaMarkerStroke` — duplicate the mountain silhouette in code, color
  `#E64A2E`, offset 16px left.

## Scene 2 — `TamboraScene02Id`

### `tambora-scene-02-background`

- **Layer:** background
- **Type:** image
- **Filename:** `tambora-background-archive.png`
- **Size:** `1080×1920`, locked/static PNG
- **Prompt:** Vertical dark sepia archival paper texture, charcoal and warm
  brown fibers, subtle red-brown edge vignette, clean central area for a
  topographic map and date card, tactile historical documentary plate, no
  markings or writing.
- **Negative prompt:** text, numbers, map labels, watermark, logo, people,
  border, UI, bright colors, paper tears covering the center.
- **Preparation:** Crop to 1080×1920; preserve center negative space; export PNG.

### `tambora-scene-02-sumbawa-map`

- **Layer:** midground
- **Type:** image
- **Filename:** `sumbawa-topographic-map.png`
- **Size:** `900×900`, transparent or isolated square PNG
- **Prompt:** Aged scientific atlas topographic map of Sumbawa island, precise
  coastline and layered contour lines, muted cream paper, charcoal ink, subtle
  magma-red location area left blank for a Remotion pin, editorial historical
  infographic, square isolated map plate.
- **Negative prompt:** readable text, labels, date, compass, legend, watermark,
  logo, extra islands, modern satellite imagery, blue ocean rectangle.
- **Preparation:** Remove or mask the surrounding background; retain map plate;
  export PNG; do not bake the Tambora label.
- **Remotion transform:** `x 0 · y 40 · scale .96 · rotation -2° · opacity .96`.

### `tambora-scene-02-date-card`

- **Layer:** foreground
- **Type:** image
- **Filename:** `archive-date-card.png`
- **Size:** `820×420`, transparent PNG
- **Prompt:** Torn archival paper card with rough fibers and uneven hand-cut
  edges, warm cream paper, faint charcoal smudges and subtle sulfur-gold wash,
  completely blank center for animated date typography, isolated on transparent
  background, editorial historical collage style.
- **Negative prompt:** text, numbers, handwriting, stamps, logo, watermark,
  ornate frame, glossy plastic, white rectangular background, people.
- **Preparation:** Export clean RGBA PNG; preserve torn edges; keep center blank.
- **Remotion transform:** `x 0 · y 500 · scale .88 · rotation -3° · opacity .98`.

### Code-generated layer assets

- `TamboraPin` — SVG location pin, magma red; drop from local frames 62–86.
- `DateText` — Remotion text `1815` and `10 APRIL`; no baked text asset.
- `ContourLines` — SVG paths drawn from local frames 24–110.

## Scene 3 — `TamboraScene03Id`

### Code-generated layer assets

This scene intentionally uses no external media. Build the volcano cross-section,
VEI scale, pyroclastic-flow paths, `VEI 7` headline, impact strokes, and ash veil
with React/SVG/CSS so the graphics remain crisp and fully prop-driven.

- `VolcanoCrossSection` — SVG stratovolcano cutaway, `820×1000`.
- `VEIScale` — SVG scale, `640×980`, sulfur-gold measurement marks.
- `PyroclasticFlows` — animated SVG paths, red/orange stroke draw.
- `VEIHeadline` — Remotion text `VEI 7`; do not generate an image.

## Scene 4 — `TamboraScene04Id`

### `tambora-scene-04-background`

- **Layer:** background
- **Type:** image
- **Filename:** `tambora-background-survey.png`
- **Size:** `1080×1920`, locked/static PNG
- **Prompt:** Pale ash-gray geological survey paper texture, faint vertical
  measurement grid and charcoal survey marks around the edges, clean central
  portrait corridor for a large volcano silhouette, restrained documentary
  infographic plate, no text or numbers.
- **Negative prompt:** readable labels, digits, logo, watermark, people, colorful
  landscape, border, UI, animated blur.
- **Preparation:** Crop to 1080×1920; keep grid static; export PNG.

### `tambora-scene-04-tall-mountain`

- **Layer:** midground
- **Type:** image
- **Filename:** `tambora-tall.png`
- **Size:** `760×1400`, transparent PNG
- **Prompt:** Tall pre-eruption Mount Tambora silhouette, monumental broad volcanic
  cone with a high summit, charcoal ink and ash-gray rock, subtle magma-red edge
  accent, clean full-body mountain cut-out, editorial geological illustration,
  isolated on transparent background.
- **Negative prompt:** text, numbers, labels, people, trees, buildings, smoke,
  watermark, logo, fuzzy outline, white background.
- **Preparation:** Export clean RGBA PNG; preserve summit and base; no baked
  measurement markings.
- **Remotion transform:** `x 0 · y 200 · scale .84 · rotation 0° · opacity 1`.

### `tambora-scene-04-crater`

- **Layer:** midground
- **Type:** image
- **Filename:** `tambora-crater.png`
- **Size:** `820×900`, transparent PNG
- **Prompt:** Post-eruption Mount Tambora crater silhouette, lower broad volcanic
  rim with deep collapsed summit, charcoal and ash-gray rock, subtle warm red
  contour, clean editorial cut-out, isolated transparent background.
- **Negative prompt:** text, numbers, labels, people, buildings, lava river,
  watermark, logo, fuzzy halo, white background.
- **Preparation:** Export RGBA PNG; keep crater opening clean; no dust baked into
  the image so dust can animate separately.
- **Remotion transform:** `x 0 · y 350 · scale .86 · rotation 0° · opacity 1`.

### Code-generated layer assets

- `HeightBracket` — SVG survey bracket and grid line, draw local frames 70–145.
- `HeightLabels` — Remotion text `4.300 METER` and `KURANG DARI 3.000 METER`.
- `CollapseDust` — code-generated translucent particle/dust layer.

## Scene 5 — `TamboraScene05Id`

### `tambora-scene-05-background`

- **Layer:** background
- **Type:** image
- **Filename:** `tambora-background-human-cost.png`
- **Size:** `1080×1920`, locked/static PNG
- **Prompt:** Respectful charcoal-gray documentary paper texture with a very faint
  empty farmland pattern, desaturated ash tones, large calm central negative
  space for mortality numbers, serious and human-centered, no people or text.
- **Negative prompt:** gore, bodies, faces, text, digits, watermark, logo,
  sensational disaster imagery, bright saturated colors, border, UI.
- **Preparation:** Crop to 1080×1920; preserve low-contrast texture; export PNG.

### `tambora-scene-05-settlement`

- **Layer:** midground
- **Type:** image
- **Filename:** `settlement-silhouette.png`
- **Size:** `900×620`, transparent PNG
- **Prompt:** Minimal distant silhouette of a small Sumbawa settlement beside
  sparse dry crop rows, tiny human-scale figures as anonymous shapes, charcoal
  ink, ash-gray paper collage, respectful documentary illustration, isolated on
  transparent background, no visible faces.
- **Negative prompt:** suffering faces, corpses, gore, text, numbers, logos,
  watermark, detailed modern buildings, dramatic flames, white background.
- **Preparation:** Export clean RGBA PNG; keep figures small and non-identifiable;
  no baked labels.
- **Remotion transform:** `x 0 · y 300 · scale .90 · rotation 0° · opacity .72`.

### Code-generated layer assets

- `EmptyCropRows` — SVG crop lines, draw local frames 110–210.
- `DirectCounter` — Remotion counter/text `11.000` at anchor frames 75–97.
- `TotalCounter` — Remotion text `LEBIH DARI 100.000` at anchor frames 264–310.
- `MortalityLine` and `RationStrip` — SVG/CSS foreground elements.

## Scene 6 — `TamboraScene06Id`

### `tambora-scene-06-background`

- **Layer:** background
- **Type:** image
- **Filename:** `tambora-background-cooling.png`
- **Size:** `1080×1920`, locked/static PNG
- **Prompt:** Vertical cold blue-gray volcanic atmosphere on tactile paper, faint
  frost grain and restrained cyan center glow, large negative space for a globe
  and calendar, cinematic global-climate documentary plate, no text.
- **Negative prompt:** text, numbers, labels, watermark, logo, bright blue sky,
  people, weather icons, border, UI.
- **Preparation:** Crop to 1080×1920; keep the cold plate static; export PNG.

### `tambora-scene-06-cooling-globe`

- **Layer:** midground
- **Type:** image
- **Filename:** `cooling-globe.png`
- **Size:** `900×900`, transparent PNG or clean SVG reference
- **Prompt:** Editorial globe viewed slightly above the equator, simplified world
  geography in charcoal and cold blue, Northern Hemisphere visibly emphasized
  with a cool blue tint, clean atlas contour, translucent upper-atmosphere band
  left blank for animated ash, isolated on transparent background, no labels.
- **Negative prompt:** country names, text, numbers, flags, logo, watermark,
  photorealistic Earth, stars, black rectangle, extra symbols.
- **Preparation:** Export RGBA PNG or SVG; preserve transparent atmosphere area;
  keep geography legible at portrait scale.
- **Remotion transform:** `x 0 · y -50 · scale .94 · rotation 0° · opacity .94`.

### `tambora-scene-06-ash-atmosphere`

- **Layer:** midground
- **Type:** code-generated
- **Filename:** none (generated in Remotion)
- **Component:** `<AshPlume>` from `src/scene/AshPlume.tsx`
- **Still input:** `ash-atmosphere-still.png` (see below)
- **Behavior:** Two layered atmospheric ash bands drift and boil on a 120-frame
  loop around the globe with code-generated cool-gray particles.
- **Remotion transform:** `x 0 · y -260 · scale 1 · rotation 0° · opacity .34`;
  `layers 2 · particleDensity .3 · particleColor #7FA6C5 · boilStrength .7`.

### `tambora-scene-06-ash-atmosphere-still`

- **Layer:** midground input plate
- **Type:** image
- **Filename:** `ash-atmosphere-still.png`
- **Size:** `1080×820`, transparent or dark PNG
- **Prompt:** Thin translucent volcanic aerosol band wrapping the upper half of
  a globe, cool gray ash with subtle blue tint, soft blurred edges, no text,
  no labels, suitable for `mixBlendMode` compositing.
- **Negative prompt:** text, labels, watermark, opaque rectangle, fire, explosion,
  stars, bright white smoke, hard edges.
- **Preparation:** Export as RGBA PNG with black or transparent base; keep the
  band centered for the code-generated drift.

### `tambora-scene-06-calendar`

- **Layer:** foreground
- **Type:** image
- **Filename:** `calendar-1816.png`
- **Size:** `760×520`, transparent PNG
- **Prompt:** Aged blank calendar card from the year 1816, warm ash paper with
  frost along the edges and several blank crop/harvest icon spaces, rough
  archival paper, isolated on transparent background, no printed text or
  numbers so Remotion can render the localized year and title.
- **Negative prompt:** readable calendar text, digits, dates, watermark, logo,
  modern UI calendar, people, glossy paper, white rectangle.
- **Preparation:** Export RGBA PNG; keep center clear for `1816` and localized
  headline overlay; preserve frost edges.
- **Remotion transform:** `x 0 · y 420 · scale .82 · rotation 3° · opacity .98`.

### Code-generated layer assets

- `ClimateText` — Remotion text `TAHUN TANPA MUSIM PANAS` with letter stagger.
- `NorthernHemisphereRing` — SVG highlight ring, draw at the spoken anchor.
- `TemperatureLine` — code-generated cold-blue line, draw local frames 280–350.

## Scene 7 — `TamboraScene07Id`

### `tambora-scene-07-background`

- **Layer:** background
- **Type:** image
- **Filename:** `tambora-background-global.png`
- **Size:** `1080×1920`, locked/static PNG
- **Prompt:** Almost-black volcanic paper texture with subtle cold-blue latitude
  grid and soft central glow, cinematic documentary end-card background, wide
  negative space for a world map and closing Indonesian typography, static plate.
- **Negative prompt:** text, labels, numbers, logo, watermark, people, bright
  stars, border, UI, colorful landscape.
- **Preparation:** Crop to 1080×1920; export PNG; do not animate the plate.

### `tambora-scene-07-world-map`

- **Layer:** midground
- **Type:** image
- **Filename:** `world-map.png`
- **Size:** `980×900`, transparent PNG or SVG reference
- **Prompt:** Clean editorial world map in charcoal and cold blue, Indonesia and
  Sumbawa clearly distinguishable, thin latitude/longitude lines, open space for
  animated climate arcs, tactile atlas texture, isolated transparent map plate,
  no labels or flags.
- **Negative prompt:** text, place names, numbers, flags, logos, watermark,
  political labels, photorealistic satellite imagery, blue ocean rectangle.
- **Preparation:** Export transparent PNG/SVG; preserve Indonesia readability at
  1080×1920; no baked locator dot.
- **Remotion transform:** `x 0 · y 0 · scale .92 · rotation 0° · opacity .82`.

### Code-generated layer assets

- `ClimateArcs` — SVG paths connecting Sumbawa to the Northern Hemisphere.
- `SumbawaLocator` — magma-red code-generated dot, pulse on local frames 111–154.
- `GlobalImpactText` — Remotion text `BENCANA LOKAL` and `DAMPAK GLOBAL`.
- `ClosingText` — Remotion text for the two final Indonesian sentences.
- `ClosingVignette` — CSS radial gradient fading from local frames 299–321.
