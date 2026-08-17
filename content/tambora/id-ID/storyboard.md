# Tambora — Storyboard & Motion Plan

**Intent:** Explain how the 1815 Tambora eruption transformed Sumbawa and
produced consequences felt across the world.
**Topic:** Fakta letusan Gunung Tambora tahun 1815
**Output language:** Indonesian
**Locale:** `id-ID`
**On-screen language:** Indonesian
**Audio:** `content/tambora/id-ID/voiceover.mp3`
**Audio duration:** 80.1175 seconds / 2404 frames at 30fps
**Beat count:** 7 beats → 7 dedicated scene compositions
**Timing source:** `content/tambora/id-ID/voiceover-timing.json`
**Asset prompt manifest:** `content/tambora/id-ID/asset-prompts.json`
**Asset prompt brief:** `content/tambora/id-ID/asset-prompts.md`
**Timing warning:** The recording is longer than the original 45–60 second
estimate. The manifest and this storyboard use the actual 80.1175-second
recording.

## Locked visual system

**Format:** portrait `1080x1920` / 9:16
**Safe zones:** 80px left/right; 250px top; 300px bottom for platform UI
**Coordinate system:** center-based; `x -540…540`, `y -960…960`
**Grid:** 12-column centered grid; primary text column 820px wide; hero assets
stay inside the central 900px visual corridor unless an edge composition is
specified.
**Palette:**

- Obsidian `#11131A` — locked background and deep shadow
- Ash `#D7D1C5` — paper, dust, and primary text
- Magma red `#E64A2E` — eruption accents and signature marker strokes
- Sulfur gold `#F1B62C` — facts, numbers, and highlights
- Ember orange `#FF6A2A` — hot lava and impact moments
- Cold sky `#7FA6C5` — global cooling and climate section

**Type scale:** display 128px; numeric display 170px; subheadline 56px;
caption 34px; small source label 24px. Reduce display size to 104px when a
localized line exceeds the 820px text column.

**Layer layout zones:**

- **Background:** locked full-bleed volcanic paper/ash texture or dark gradient;
  never animate.
- **Midground:** mountain silhouettes, ash plumes, maps, globe, and atmospheric
  diagrams centered or vertically stacked within the safe corridor.
- **Text:** centered or lower-middle, with numbers treated as visual anchors;
  never place essential text in the top 250px or bottom 300px.
- **Foreground:** red marker strokes, ash overlays, contour rings, labels, fact
  cards, and closing vignette that can occlude the midground.

**Motion rules:** 30fps master timeline with optional 12fps posterized motion
step for cut-outs and ash. Use spring entrances with restrained bounce, short
impact holds on spoken anchors, interpolated chart/ring draws, and hard cuts at
beat boundaries. The background stays static; all movement comes from layered
assets, text, and foreground treatments.

**Signature treatment:** every transparent mountain or human/landform cut-out
gets a duplicated magma-red silhouette offset 10–24px behind the subject. Use
soft ash grain and a subtle vignette globally, but do not animate the locked
background.

## Global timeline

Beat windows include the pauses after spoken lines so the master can assemble
contiguous scenes. Speech anchors are taken from the timing manifest.

| Beat / scene | Global frames | Time | Spoken anchor | Event |
| --- | ---: | ---: | --- | --- |
| 1 / `TamboraScene01Id` | `[0, 323)` | 0.00–10.76s | Sumbawa; cuaca dunia | A calm Sumbawa silhouette is overwhelmed by an ash plume and global-weather motif. |
| 2 / `TamboraScene02Id` | `[323, 685)` | 10.76–22.84s | Tambora; 1815; 10 April | The mountain is identified and the eruption date is stamped into a historical map. |
| 3 / `TamboraScene03Id` | `[685, 1043)` | 22.84–34.76s | VEI 7; aliran piroklastik | A VEI scale and branching pyroclastic-flow diagram communicate destructive force. |
| 4 / `TamboraScene04Id` | `[1043, 1342)` | 34.76–44.72s | 4.300 meter; kurang dari 3.000 meter | A height comparison collapses from the pre-eruption mountain to the crater. |
| 5 / `TamboraScene05Id` | `[1342, 1681)` | 44.72–56.04s | sebelas ribu; seratus ribu | Direct deaths transition into an expanding food-shortage count. |
| 6 / `TamboraScene06Id` | `[1681, 2083)` | 56.04–69.44s | belahan Bumi Utara; Tahun Tanpa Musim Panas | Ash particles wrap a cooling globe, then a frozen 1816 calendar appears. |
| 7 / `TamboraScene07Id` | `[2083, 2404)` | 69.44–80.1175s | dampak global; kehidupan manusia | The video resolves from Sumbawa to a global weather map and closes on the thesis. |

## Scene 1 — Gunung yang Mengubah Dunia

**Component:** `TamboraScene01Id`
**Beat:** 1
**Global duration:** 323 frames / 10.76s
**Local frames:** `[0, 323)`
**VO:** 0.00–9.92s speech, with a pause held through frame 323
**VO anchors:** `Sumbawa` at approximately frames 53–76; `cuaca dunia` at
approximately frames 263–298

**Events:** Open on a quiet, dark portrait of Sumbawa. A central Tambora
silhouette rises into an ash plume, then the plume expands beyond the island
into a restrained circular weather motif. The phrase “cuaca dunia” lands as the
composition shifts from local geography to global scale.

**Layers** (back → front)

| Layer | Content | Animation |
| --- | --- | --- |
| Background | Locked obsidian volcanic-paper texture with barely visible ash specks | Locked (static) |
| Midground | Sumbawa island silhouette, Tambora cone, rising ash plume, faint latitude rings | Island and mountain enter bottom over 36f; plume scales 0.82→1.0 from frames 48–150; rings draw from frames 250–298 |
| Text | `Bayangkan sebuah gunung di Sumbawa` then `cuaca dunia` | First phrase fades/rises from frames 24–76; second phrase scales in on the anchor at frames 263–298 |
| Foreground | Magma-red offset stroke around mountain; ash flecks crossing lower third | Stroke follows mountain entrance; ash flecks drift upward slowly and fade during the final pause |

**Prompt sheet**

- **Background:** Vertical 9:16 dark volcanic paper texture, obsidian black with
  subtle charcoal grain, sparse ash flecks, cinematic low-key lighting, clean
  central negative space for typography, no people, no text, static plate.
- **Midground:** Transparent editorial cut-out of Mount Tambora and a simplified
  Sumbawa island silhouette, side-lit volcanic ridge, dark charcoal with warm
  ember rim light, separated layers, transparent background. Add an ash plume
  that grows upward and a thin global latitude-ring graphic behind it.
- **Foreground:** Hand-painted magma-red marker silhouette offset 16px to the
  left of the mountain; sparse translucent ash particles, soft blur, no opaque
  black rectangle.
- **Assets:**
  - `SumbawaMap` — image · src `public/assets/tambora/sumbawa-map.png` · `760×620` · x 0 · y 220 · scale 0.86 · rotation 0° · opacity 0.92 · Enter: fade · 36f · delay 0 · transparent cut-out.
  - `TamboraSilhouette` — image · src `public/assets/tambora/tambora-silhouette.png` · `760×760` · x 0 · y 30 · scale 0.88 · rotation 0° · opacity 1 · Enter: bottom · 260px · 42f · delay 18f · red marker duplicate behind.
  - `AshPlume` — code-generated · `<AshPlume>` from `src/scene/AshPlume.tsx` · `900×1180` · x 0 · y -300 · scale 0.9 · rotation 0° · opacity 0.86 · Enter: scale · 102f · delay 48f · 2 layered stills, 120f loop, particles 0.55, boil 1. Still input plate: `ash-plume-still.png`.
  - `GlobalRings` — code-generated SVG · x 0 · y -60 · scale 1 · rotation 0° · opacity 0.22 · Enter: fade · 48f · delay 250f · draw rings with interpolation.
- **Scene transition:** Hard cut at global frame 323, with a 4f magma-red ash
  flicker overlay. No crossfade overlap because the VO timing manifest is
  authoritative.

## Scene 2 — Puncak Letusan 1815

**Component:** `TamboraScene02Id`
**Beat:** 2
**Global duration:** 362 frames / 12.08s
**Local frames:** `[0, 362)`
**VO:** 10.76–22.84s
**VO anchors:** `Tambora` at approximately local frames 32–60; `1815` at local
frames 85–153; `10 April` at local frames 210–246

**Events:** Match-cut from the ash plume into a historical map of Sumbawa. The
Tambora name appears as a stamped label, followed by a large 1815 date and a
specific 10 April marker. The scene should feel archival but cinematic, not like
a generic history presentation.

**Layers**

| Layer | Content | Animation |
| --- | --- | --- |
| Background | Same locked obsidian paper system with warm map wash | Locked (static) |
| Midground | Aged Sumbawa map, contour lines, Tambora location pin, archival smoke | Map scales 1.04→1.0 over 60f; contour lines draw 24–110f; pin drops on the Tambora anchor |
| Text | `TAMBORA`, `1815`, `10 APRIL` | Name types in over 24f; 1815 punches in over 30f; 10 APRIL slides from left over 24f |
| Foreground | Torn-paper date card and red underline stroke | Card rises from bottom over 42f; underline scribbles beneath the date over 18f |

**Prompt sheet**

- **Background:** Locked dark sepia volcanic paper, subtle archival fibers and
  red-brown edge vignette, high contrast center, no animated camera movement.
- **Midground:** Topographic Sumbawa map viewed from above, aged scientific atlas
  style, precise coast outline, Tambora location clearly readable, warm cream
  paper and charcoal ink, transparent or isolated map plate.
- **Foreground:** Torn archival paper card with rough fibers, red hand-drawn
  location marker, thin sulfur-gold date underline, transparent background.
- **Assets:**
  - `SumbawaTopographicMap` — image · src `public/assets/tambora/sumbawa-topographic-map.png` · `900×900` · x 0 · y 40 · scale 0.96 · rotation -2° · opacity 0.96 · Enter: scale · 60f · delay 0 · paper texture baked into asset.
  - `TamboraPin` — code-generated SVG · x 110 · y -80 · scale 1 · rotation 0° · opacity 1 · Enter: top · 180px · 24f · delay 62f.
  - `DateCard` — image · src `public/assets/tambora/archive-date-card.png` · `820×420` · x 0 · y 500 · scale 0.88 · rotation -3° · opacity 0.98 · Enter: bottom · 220px · 42f · delay 178f.
  - `DateText` — code-generated text · `1815` and `10 APRIL` · x 0 · y 410 · scale 1 · rotation 0° · opacity 1 · Enter: scale · 30f · delay 85f; use Indonesian-compatible Latin font.
- **Scene transition:** Hard cut at global frame 685. Carry a 6f ash texture
  flash from the previous scene into the VEI scale in Scene 3.

## Scene 3 — VEI 7

**Component:** `TamboraScene03Id`
**Beat:** 3
**Global duration:** 358 frames / 11.92s
**Local frames:** `[0, 358)`
**VO:** 22.84–33.90s speech, with a pause held through frame 358
**VO anchors:** `VEI 7` at local frames 43–99; `aliran piroklastik` at local
frames 223–267

**Events:** The eruption force is introduced with a giant VEI 7 label. The label
holds while ash particles climb through a vertical scale, then branching red
flows race down a simplified mountain cross-section. The visual language should
make the danger legible without showing graphic casualties.

**Layers**

| Layer | Content | Animation |
| --- | --- | --- |
| Background | Locked black/charcoal field with sulfur-gold measurement ticks | Locked (static) |
| Midground | Stylized volcano cross-section, ash column, VEI scale, pyroclastic-flow paths | VEI scale draws 0–80f; ash column rises 70–170f; flow paths draw 220–300f |
| Text | `VEI 7` and `ALIRAN PIROKLASTIK` | VEI 7 slams in on the spoken anchor; label tracks the flow draw from 220f |
| Foreground | Red impact lines, sulfur-gold fact chip, ash veil | Impact lines flicker for 6f; fact chip enters at 52f; ash veil fades during pause |

**Prompt sheet**

- **Background:** Locked obsidian-black scientific infographic field, fine ash
  grain, sparse sulfur-gold tick marks, strong negative space, portrait-safe.
- **Midground:** Clean editorial cutaway illustration of a stratovolcano with a
  tall ash column and branching pyroclastic-flow channels, charcoal, magma red,
  sulfur gold, transparent background, no labels baked into the art.
- **Foreground:** Hand-drawn red impact strokes, translucent ash veil, compact
  sulfur-gold `VEI 7` fact card with rough marker edges.
- **Assets:**
  - `VolcanoCrossSection` — code-generated SVG · `820×1000` · x 0 · y 110 · scale 0.9 · rotation 0° · opacity 1 · Enter: bottom · 260px · 48f · delay 20f.
  - `VEIScale` — code-generated SVG · `640×980` · x 280 · y -40 · scale 0.86 · rotation 0° · opacity 0.82 · Enter: fade · 60f · delay 0; draw scale marks programmatically.
  - `PyroclasticFlows` — code-generated SVG paths · x 0 · y 290 · scale 1 · rotation 0° · opacity 0.96 · Enter: none · draw from local frame 220 to 300 using stroke interpolation.
  - `VEIHeadline` — code-generated text `VEI 7` · x -230 · y -420 · scale 1 · rotation -4° · opacity 1 · Enter: scale · 32f · delay 43f.
- **Scene transition:** Hard cut at global frame 1043, matching the final flow
  line into the collapsed-height comparison.

## Scene 4 — Puncak yang Runtuh

**Component:** `TamboraScene04Id`
**Beat:** 4
**Global duration:** 299 frames / 9.96s
**Local frames:** `[0, 299)`
**VO:** 34.76–44.72s
**VO anchors:** `4.300 meter` at local frames 96–144; `kurang dari 3.000 meter`
at local frames 251–299

**Events:** Show a tall pre-eruption mountain against a measurement grid. On the
first number, the mountain reaches the 4.300-meter marker. At the second number,
the summit collapses downward into a crater, leaving a visible gap between the
old and new height.

**Layers**

| Layer | Content | Animation |
| --- | --- | --- |
| Background | Locked ash-gray measurement paper with vertical height grid | Locked (static) |
| Midground | Tall Tambora silhouette, then crater silhouette and falling summit fragments | Tall silhouette holds through 176f; summit fragments fall 180–235f; crater settles 235–285f |
| Text | `4.300 METER` then `KURANG DARI 3.000 METER` | First number rises with the measurement line; second number pops after the collapse |
| Foreground | Animated measurement bracket, red collapse slash, dust at crater edge | Bracket draws 70–145f; slash hits 185f; dust blooms 220–270f |

**Prompt sheet**

- **Background:** Locked pale ash paper with faint vertical survey grid, charcoal
  border marks, subtle warm gray grain, clean central measurement corridor.
- **Midground:** Two-layer transparent editorial mountain illustration: tall
  pre-1815 Tambora silhouette and lower post-eruption crater silhouette, rough
  ink contour, charcoal rock with magma-red edge accent.
- **Foreground:** Surveyor measurement bracket, sulfur-gold dimension line,
  red marker slash at the collapse point, restrained dust cloud.
- **Assets:**
  - `TallTambora` — image · src `public/assets/tambora/tambora-tall.png` · `760×1400` · x 0 · y 200 · scale 0.84 · rotation 0° · opacity 1 · Enter: bottom · 300px · 48f · delay 0.
  - `CollapsedTambora` — image · src `public/assets/tambora/tambora-crater.png` · `820×900` · x 0 · y 350 · scale 0.86 · rotation 0° · opacity 1 · Enter: bottom · 180px · 48f · delay 210f.
  - `HeightBracket` — code-generated SVG · x 260 · y 40 · scale 1 · rotation 0° · opacity 0.9 · Enter: none · draw from local frame 70 to 145.
  - `HeightLabels` — code-generated text · `4.300 METER` / `KURANG DARI 3.000 METER` · x 0 · y -560 / 650 · scale 1 · rotation 0° · opacity 1 · Enter: fade · 24f · delay at spoken anchors.
- **Scene transition:** Hard cut at global frame 1342. Use the red collapse
  slash as a visual match into the red mortality counter in Scene 5.

## Scene 5 — Korban yang Terus Bertambah

**Component:** `TamboraScene05Id`
**Beat:** 5
**Global duration:** 339 frames / 11.32s
**Local frames:** `[0, 339)`
**VO:** 44.72–55.08s speech, with a pause held through frame 339
**VO anchors:** `sebelas ribu` at local frames 75–97; `seratus ribu` at local
frames 264–310

**Events:** Begin with a restrained direct-impact counter, then widen the frame
to show the longer food-shortage consequence. The visual treatment should be
serious and human-centered: use silhouettes, empty fields, and ration marks,
not graphic bodies or sensational imagery.

**Layers**

| Layer | Content | Animation |
| --- | --- | --- |
| Background | Locked gray-black paper with faint empty-field texture | Locked (static) |
| Midground | Small Sumbawa settlement silhouette, empty crop rows, expanding population dots | Settlement fades in 0–60f; crop rows extend 110–210f; dots expand 245–310f |
| Text | `11.000` and `LEBIH DARI 100.000` | 11.000 counter resolves on spoken anchor; second number expands from the first with a controlled scale punch |
| Foreground | Thin red mortality line, ration-card strip, muted ash vignette | Line draws 65–110f; ration strip slides from bottom 190–250f; vignette deepens at hold |

**Prompt sheet**

- **Background:** Locked charcoal-gray documentary paper with barely visible
  empty farmland texture, desaturated, respectful, no graphic imagery, center
  space reserved for numbers.
- **Midground:** Minimal transparent silhouettes of a Sumbawa settlement and dry
  crop rows, sparse human-scale figures only as distant shapes, muted charcoal
  and ash, no identifiable faces.
- **Foreground:** Red mortality line, distressed ration-card strip, sulfur-gold
  number accents, soft edge vignette, editorial not sensational.
- **Assets:**
  - `SettlementSilhouette` — image · src `public/assets/tambora/settlement-silhouette.png` · `900×620` · x 0 · y 300 · scale 0.9 · rotation 0° · opacity 0.72 · Enter: fade · 60f · delay 0.
  - `EmptyCropRows` — code-generated SVG · `900×500` · x 0 · y 420 · scale 1 · rotation 0° · opacity 0.48 · Enter: left · 180px · 72f · delay 90f.
  - `DirectCounter` — code-generated number `11.000` · x 0 · y -170 · scale 1 · rotation 0° · opacity 1 · Enter: scale · 30f · delay 75f · hold on anchor.
  - `TotalCounter` — code-generated text `LEBIH DARI 100.000` · x 0 · y 70 · scale 0.92 · rotation 0° · opacity 1 · Enter: scale · 42f · delay 264f.
- **Scene transition:** Hard cut at global frame 1681. The red mortality line
  thins into an atmospheric line around the cooling globe.

## Scene 6 — Tahun Tanpa Musim Panas

**Component:** `TamboraScene06Id`
**Beat:** 6
**Global duration:** 402 frames / 13.40s
**Local frames:** `[0, 402)`
**VO:** 56.04–68.32s speech, with a pause held through frame 402
**VO anchors:** `belahan Bumi Utara` at local frames 69–109; `Tahun Tanpa Musim
Panas` at local frames 129–285

**Events:** The visual scale expands from the atmosphere around Tambora to a
cooling Northern Hemisphere. A blue-gray globe rotates slowly while ash
particles spread across the upper hemisphere. The phrase “Tahun Tanpa Musim
Panas” appears as a frozen 1816 calendar card with failed harvest marks.

**Layers**

| Layer | Content | Animation |
| --- | --- | --- |
| Background | Locked cold ash-blue paper gradient with static frost grain | Locked (static) |
| Midground | Globe, northern-hemisphere highlight, atmospheric ash veil, failed-harvest iconography | Globe scales 0.86→1.0 over 80f; ash veil drifts 90–230f; hemisphere ring draws 70–110f |
| Text | `BELAHAN BUMI UTARA` and `TAHUN TANPA MUSIM PANAS` | First label fades on anchor; second types/blocks in over 130–285f with 2f letter stagger |
| Foreground | 1816 calendar card, frost edges, thin blue temperature line | Calendar drops from top 220–270f; temperature line draws 280–350f |

**Prompt sheet**

- **Background:** Locked cold blue-gray volcanic atmosphere, subtle frost and ash
  paper grain, restrained cyan edge glow, no animated background plate.
- **Midground:** Editorial globe viewed from above the equator, Northern
  Hemisphere highlighted in cold blue, translucent ash band circling the upper
  atmosphere, clean transparent globe asset with no baked text.
- **Foreground:** Aged 1816 calendar card, frost along the edges, failed-harvest
  symbols, thin cold-blue temperature line, transparent paper elements.
- **Assets:**
  - `CoolingGlobe` — image or code-generated SVG · src `public/assets/tambora/cooling-globe.png` · `900×900` · x 0 · y -50 · scale 0.94 · rotation 0° · opacity 0.94 · Enter: scale · 80f · delay 0.
  - `AshAtmosphere` — code-generated · `<AshPlume>` from `src/scene/AshPlume.tsx` · `1080×820` · x 0 · y -260 · scale 1 · rotation 0° · opacity 0.34 · Enter: fade · 70f · delay 72f · 2 layered stills, 120f loop, cool-gray particles 0.3, boil 0.7. Still input plate: `ash-atmosphere-still.png`.
  - `Calendar1816` — image · src `public/assets/tambora/calendar-1816.png` · `760×520` · x 0 · y 420 · scale 0.82 · rotation 3° · opacity 0.98 · Enter: top · 180px · 48f · delay 220f.
  - `ClimateText` — code-generated text `TAHUN TANPA MUSIM PANAS` · x 0 · y 650 · scale 0.82 · rotation 0° · opacity 1 · Enter: fade · 150f · delay 130f · letter-stagger 2f.
- **Scene transition:** Hard cut at global frame 2083. Match the cold-blue
  temperature line into the global map in Scene 7.

## Scene 7 — Dampak Global

**Component:** `TamboraScene07Id`
**Beat:** 7
**Global duration:** 321 frames / 10.68s
**Local frames:** `[0, 321)`
**VO:** 69.44–79.96s speech, with a 0.16s tail through frame 321
**VO anchors:** `dampak global` at local frames 79–111; `Sumbawa` at local frames
111–154; `kehidupan manusia` at local frames 255–291

**Events:** Resolve the visual story by pulling back from a global weather map to
Sumbawa, then return to a wide world view. The closing copy should be spacious
and confident. Hold the final statement long enough to land before a restrained
fade to black.

**Layers**

| Layer | Content | Animation |
| --- | --- | --- |
| Background | Locked near-black paper with cold-blue global grid | Locked (static) |
| Midground | World map/globe, Sumbawa locator, thin climate arcs | World map eases from local to global scale 0–130f; locator pulses at 111–154f; arcs draw 150–250f |
| Text | `BENCANA LOKAL` → `DAMPAK GLOBAL` → final closing sentence | First phrase rises 60–110f; second phrase lands on anchor; final two-line copy fades in 190–291f and holds |
| Foreground | Red locator point, ash-to-blue gradient veil, final vignette | Locator pops 111f; veil sweeps 130–210f; vignette fades 285–321f |

**Prompt sheet**

- **Background:** Locked almost-black volcanic paper with a subtle cold-blue
  latitude grid and soft center glow, cinematic end-card negative space, no
  motion.
- **Midground:** Clean editorial world map with Indonesia and Sumbawa clearly
  locatable, thin climate arcs connecting the island to the Northern Hemisphere,
  charcoal/cold-blue map plate, transparent background.
- **Foreground:** Small magma-red Sumbawa locator dot, translucent ash-to-blue
  atmospheric veil, soft closing vignette, no extra logos.
- **Assets:**
  - `WorldMap` — image or code-generated SVG · src `public/assets/tambora/world-map.png` · `980×900` · x 0 · y 0 · scale 0.92 · rotation 0° · opacity 0.82 · Enter: scale · 100f · delay 0.
  - `ClimateArcs` — code-generated SVG paths · x 0 · y 0 · scale 1 · rotation 0° · opacity 0.65 · Enter: none · draw over local frames 150–250.
  - `GlobalImpactText` — code-generated text `BENCANA LOKAL` / `DAMPAK GLOBAL` · x 0 · y -400 / -250 · scale 0.9 · rotation 0° · opacity 1 · Enter: bottom · 80px · 36f · delay 60f.
  - `ClosingText` — code-generated text `Di Sumbawa, sebuah gunung runtuh.` and `Di dunia, cuaca dan kehidupan manusia ikut berubah.` · x 0 · y 250 · scale 0.82 · rotation 0° · opacity 1 · Enter: fade · 48f · delay 190f · max width 820px.
- **Scene transition:** Hold the final text through local frame 299 and fade all
  layers to black from frames 299–321. Do not extend beyond the 2404-frame master
  duration.

## Asset-generation handoff

The detailed generation-ready prompts for every external background, midground,
and foreground asset are in:

```text
content/tambora/id-ID/asset-prompts.md
content/tambora/id-ID/asset-prompts.json
```

The asset prompt manifest classifies each visual as `image`, `video`, or
`code-generated`, and records filenames, target dimensions, transparency, alpha
video requirements, negative prompts, preparation steps, Remotion transforms,
and spoken-anchor frames. Generate or collect the external assets before
Remotion implementation. Build code-generated graphics directly in Remotion.

## Master assembly and audio

- Use the seven scene durations from the timing manifest: `323, 362, 358, 299,
  339, 402, 321` frames.
- Use hard cuts at every scene boundary for this version. Set master transition
  overlap to `0`; do not use the starter project's 24-frame crossfade because it
  would change the voiceover alignment.
- Place `content/tambora/id-ID/voiceover.mp3` under `public/audio/` before
  Remotion rendering, or update the audio prop to the final public path.
- Keep VO at full volume. Music, if added, should duck below the VO and fade out
  over the final 30–50 frames.
- The final master composition should be `2404` frames at `30fps`, `1080×1920`,
  locale `id-ID`, with ID `MasterVideoId`.
- The high-confidence visual anchors are the semantic phrases in the manifest;
  verify low-confidence number/date anchors by ear in Remotion Studio before
  saving final props.

## Handoff to Remotion

| Storyboard field | Remotion target |
| --- | --- |
| `TamboraSceneNNId` | Dedicated composition ID and `src/scenes/TamboraSceneNNId.tsx` |
| Global frame window | Scene duration and master `Sequence` placement |
| Local frame window | Internal `Asset`, `AnimatedText`, SVG, and media animation frames |
| Locked visual system | Composition size, shared palette, typography, and background constants |
| Background | Static `Scene.background` layer |
| Midground | `Scene.midground` with `<Asset>` wrappers |
| Text | `<AnimatedText>` or code-generated counters/charts/typewriter text |
| Foreground | `Scene.foreground` with markers, cards, overlays, and vignette |
| Asset specs | `asset-prompts.md`/`.json` plus `<Asset>` transforms and `Image`/`Video` wrappers |
| Spoken anchors | Local animation start frames from `voiceover-timing.json` |
| Hard cuts | `MasterVideo` sequences with zero transition overlap |
| Indonesian copy | Locale-specific props and inline `defaultProps` for Studio |

The Remotion agent must not invent a shorter duration, replace Indonesian copy
with English, or remove the pause holds without updating the timing manifest.
