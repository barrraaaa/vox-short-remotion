# Asset Prompts — Seberapa Kaya Elon Musk?

**Manifest version:** 3 (figure-first, asset-led reset)
**Language / locale / on-screen:** Indonesian · `id-ID` · Indonesian
**Source storyboard:** `content/elon-musk/id-ID/storyboard.md`
**Source script:** `content/elon-musk/id-ID/script.json`
**Source timing:** `content/elon-musk/id-ID/voiceover-timing.json`
**Format:** portrait `1080x1920` · 30 fps · 1477 frames
**Media directory:** `public/assets/elon-musk/`

## Summary

| Group | Count | Status |
| --- | --- | --- |
| Existing (already in `public/assets/elon-musk/`) | 9 | money-drop-alpha.webm, tesla-car, spacex-rocket, tesla-logo, spacex-logo, world-map-silhouette, city-skyline, grain.jpg, grunge.jpg |
| Source yourself (real photos) | 13 | scene backgrounds + distinct Musk cut-outs (each has a documented fallback) |
| Source optional (code fallback exists) | 1 | elon-s4-flare.webm |
| Code-generated (no media needed) | 7 | FilmLook, wealth-line, motion-blur burst, red slash, flare glow, red flood, fade-to-black |

**Production philosophy (the reset):** this is a **figure-first, asset-led documentary
reel**. Every scene runs on a small prepared pack — **one background, one figure,
one or two props**. Code only does *motion, light, shadows, text and the film
treatment* — it never draws the world. No abstract SVG charts, rings, orbs,
stacks, crowns or ticker chrome (all removed from v1).

**Figure rule:** Elon appears in **every scene** as a photographic cut-out. Use a
real photo and remove the background — **never AI-generate a real person's
likeness**. Each cut-out carries a `boil` breathe. Where a bespoke cut-out isn't
sourced yet, fall back to the existing `musk-photo.png`.

**Sourcing rule:** Google Images is not a license. Use Wikimedia Commons, official
press/media pages (Tesla, SpaceX), or licensed stock; verify usage rights and record
them in `content/elon-musk/id-ID/asset-licenses.md`. No watermarks. Logos used
editorially are fine (no endorsement implied). Never bake Indonesian text into
media — Remotion renders all copy.

**Locked visual system:** warm vintage paper `#F1E8D2` / ink `#16110D` / marigold
`#FFBE2E` accent · Playfair Display (display) + Archivo (body). The film treatment
(grain · scan lines · vignette · warm grade · gate-weave · 12fps posterize) is
applied to every scene by `<FilmLook>` — do not bake grain or grade into the source
images.

---

## Shared treatment assets (copy — reused in every scene)

### `film-grain`
- **Type:** image · **Status:** copied from `reference/skool-practice-kit/assets/grain.jpg` (done)
- **Filename:** `grain.jpg` → `public/assets/elon-musk/grain.jpg` · 340×253 tile
- **Use:** the film engine's grain layer, **multiply** blend, inverted, brightness 1.35 / contrast 1.02, **55% opacity**, tiled, stepped at the posterize rate.

### `film-grunge`
- **Type:** image · **Status:** copied from `reference/skool-practice-kit/assets/grunge.jpg` (done)
- **Filename:** `grunge.jpg` → `public/assets/elon-musk/grunge.jpg` · 340×227 tile
- **Use:** paper-wear wash over the top of the grade, **colour-burn** blend, **16% opacity**, tiled.

---

## Scene 1 — Pembuka (portal zoom-through)

### `elon-s1-wall` — background · **SOURCE**
- **Filename:** `elon-s1-wall.jpg` · 1080×1920 fill
- **Prompt:** A warm paper museum wall — pale paper texture with a faint vertical seam, aged and clean, softly lit, no frame, no picture, no text.
- **Negative:** text, letters, numbers, watermark, frames, pictures, people, logos
- **Source guidance:** real photographic paper/texture plate (Wikimedia/Unsplash, license-recorded) or a clean generated texture.
- **Preparation:** crop to 1080×1920, flatten lighting.
- **Remotion:** `x 0 · y 0 · scale 1.16 · opacity 1 · z 0 · parallax 0 (locked)`

### `elon-s1-frame` — midground · **SOURCE/GENERATE**
- **Filename:** `elon-s1-frame.png` · 900×1200 (3:4), transparent centre
- **Prompt:** An ornate gold picture frame with a fully transparent centre opening, aged brass/gold patina, clean inner and outer edges.
- **Negative:** picture content, glass reflection, text, watermark, background
- **Source guidance:** gold-frame cut-out from an edit-pack, or generate + remove background.
- **Preparation:** remove centre to transparency, export RGBA PNG.
- **Remotion:** `x 0 · y -60 · scale 1 · opacity 1 · z 2` · `Enter: fade · 20f`

### `elon-s1-photo` — midground · **SOURCE** (provided)
- **Filename:** `elon-s1-photo-grayscale.jpg` + `elon-s1-photo-colour.jpg` · 860×1080 (4:5) each
- **Prompt:** A black-and-white archival-style photo of a young Elon in front of an early Tesla/SpaceX workshop — humble startup setting, documentary framing.
- **Negative:** text, watermark, logos, modern colour grade
- **Source guidance:** real early photo of Musk / Tesla / SpaceX workshop (Wikimedia/press, license-recorded). Two files provided — grayscale (start) + colour (bloom target).
- **Preparation:** done — crossfade grayscale→colour in Remotion for the bloom.
- **Remotion:** `x 0 · y -60 · scale 1 · opacity 1 · z 1` (welded to the frame 0–62, detaches, settles; B&W→colour crossfade over 46–76)
- **Anchor:** `terkaya` 91–107 (global)

### `elon-s1-portrait` — midground · **SOURCE** (fallback `musk-photo.png`)
- **Filename:** `elon-s1-portrait.png` · 700×900 (7:9), transparent RGBA
- **Prompt:** A young Elon cut-out (waist-up, forward facing) on fully transparent background, clean hair/edge detail.
- **Negative:** background, watermark, text, other people
- **Source guidance:** real photo of young Musk, background removed (never AI-generate a real person's likeness).
- **Preparation:** background removal, clean edge, export RGBA PNG.
- **Remotion:** `x 0 · y 120 · scale 1 · opacity 1 · z 3 · boil 0.5`

---

## Scene 2 — Angka (slot counter + money fall)

### `elon-s2-moneyroom` — background · **SOURCE**
- **Filename:** `elon-s2-moneyroom.jpg` · 1080×1920 fill
- **Prompt:** A dark, moody office or money-room — a desk and a single warm key light, cinematic depth, no people, no text.
- **Negative:** text, watermark, people, logos
- **Source guidance:** licensed stock/Wikimedia interior (dark office/study).
- **Preparation:** crop to 1080×1920; provide 1.2× headroom for the camera push.
- **Remotion:** `x 0 · y 0 · scale 1.08 · opacity 1 · z 0 · parallax 0 (locked)`

### `money-drop-alpha` — midground · **EXISTS**
- **Filename:** `money-drop-alpha.webm` → already in `public/assets/elon-musk/`
- **Size:** 1080×607 (16:9 scaled to full width), **true-alpha VP9 WebM** (loops across the scene)
- **Preparation:** done — blue `#0033b9` chroma-keyed to transparent, two-pass VP9 alpha encode.
- **Compositing:** native alpha — no blend mode.
- **Remotion:** `x 0 · y -60 · scale 1 · opacity 0.55 · z 1` · `Enter: fade · 20f · delay 20f`
- **Anchor:** `miliar dolar` 261–301 (global)

### `elon-s2-seated` — midground · **SOURCE** (fallback `musk-photo.png`)
- **Filename:** `elon-s2-seated.png` · 760×1000 (4:5.3), transparent RGBA
- **Prompt:** A seated Elon cut-out (relaxed, hands clasped) on fully transparent background, grounded for a chair pose.
- **Negative:** background, watermark, text, other people
- **Source guidance:** real Musk photo, background removed (never AI-generate a real person's likeness).
- **Preparation:** background removal, clean edge, export RGBA PNG.
- **Remotion:** `x 0 · y 120 · scale 1 · opacity 1 · z 3 · boil 0.5` · `Enter: fade · 30f · delay 30f`

---

## Scene 3 — Tesla & SpaceX (plates from opposite edges)

### `elon-s3-bg` — background · **SOURCE**
- **Filename:** `elon-s3-bg.jpg` · 1080×1920 fill
- **Prompt:** A warm, industrial workshop / factory floor or launch pad, cinematic, no people, no text.
- **Negative:** text, watermark, people, logos
- **Source guidance:** licensed Tesla factory or SpaceX facility photo (Wikimedia/press, license-recorded).
- **Preparation:** crop to 1080×1920.
- **Remotion:** `x 0 · y 0 · scale 1 · opacity 1 · z 0 · parallax 0 (locked)`

### `tesla-car` — midground · **EXISTS**
- **Filename:** `tesla-car.png` · 620×280 (2.2:1), transparent
- **Remotion:** `x -320 · y 340 · scale 1 · opacity 0.9 · z 1` · `Enter: left · 320px · 26f · delay 117`
- **Anchor:** `Tesla dan SpaceX` 547–581 (global)

### `spacex-rocket` — midground · **EXISTS**
- **Filename:** `spacex-rocket.png` · 420×560 (3:4), transparent
- **Remotion:** `x 300 · y -320 · scale 1 · opacity 0.9 · z 1` · `Enter: right · 320px · 26f · delay 123`
- **Anchor:** `Tesla dan SpaceX` 547–581 (global)

### `tesla-logo` — midground · **EXISTS**
- **Filename:** `tesla-logo.png` · 360×120 (3:1), transparent
- **Remotion:** `x -180 · y 250 · scale 1 · opacity 1 · z 2` · `Enter: scale · 18f · delay 151`

### `spacex-logo` — midground · **EXISTS**
- **Filename:** `spacex-logo.png` · 360×120 (3:1), transparent
- **Remotion:** `x 180 · y 250 · scale 1 · opacity 1 · z 2` · `Enter: scale · 18f · delay 157`

---

## Scene 4 — Satu triliun (launch flare)

### `elon-s4-launch` — background · **SOURCE**
- **Filename:** `elon-s4-launch.jpg` · 1080×1920 fill
- **Prompt:** A rocket on the launch pad or at ignition — dramatic engine flare at the lower third, warm glow, no text.
- **Negative:** text, watermark, people, logos
- **Source guidance:** real SpaceX launch photo (Wikimedia/SpaceX press kit, license-recorded).
- **Preparation:** crop to 1080×1920; keep the flare region clear for the glow.
- **Remotion:** `x 0 · y 0 · scale 1 · opacity 1 · z 0 · parallax 0 (locked)`

### `elon-s4-flare` — midground · **SOURCE OPTIONAL** (fallback: code glow)
- **Filename:** `elon-s4-flare.webm` · 900×900 (1:1), on-black or alpha
- **Prompt:** A rocket engine flare / smoke glow on black, screen-blend composited over the launch plate.
- **Negative:** text, watermark
- **Source guidance:** edit-pack flare/glow clip (on black). Optional — a code glow is the fallback.
- **Preparation:** trim to loop; keep on-black, composite with `mixBlendMode: screen`.
- **Remotion:** `x 0 · y 420 · scale 1 · opacity 0.8 · z 1`
- **Anchor:** `satu triliun dolar` 805–845 (global)

### `elon-s4-profile` — midground · **SOURCE** (fallback `musk-photo.png`)
- **Filename:** `elon-s4-profile.png` · 700×900 (7:9), transparent RGBA
- **Prompt:** A Musk profile/silhouette cut-out (side profile, shoulders up) on fully transparent background.
- **Negative:** background, watermark, text
- **Source guidance:** real Musk profile photo, background removed (never AI-generate a real person's likeness).
- **Preparation:** background removal, clean edge, export RGBA PNG.
- **Remotion:** `x 0 · y 120 · scale 1 · opacity 1 · z 3 · boil 0.5` · `Enter: top · 120px · 20f · delay 93`
- **Anchor:** `manusia pertama` 734–764 (global)

---

## Scene 5 — Perbandingan (pull back to world-map scale)

### `world-map-silhouette` — background · **EXISTS**
- **Filename:** `world-map-silhouette.png` · 900×520, transparent RGBA
- **Remotion:** `x 0 · y 120 · scale 1 · opacity 0.5 · z 0 · parallax 0.35`

### `city-skyline` — background · **EXISTS**
- **Filename:** `city-skyline.png` · 1000×500, transparent RGBA
- **Remotion:** `x 0 · y 180 · scale 1 · opacity 0.35 · z 0 · parallax 0.35`

### `elon-s5-portrait` — midground · **SOURCE** (fallback `musk-photo.png`)
- **Filename:** `elon-s5-portrait.png` · 760×1000 (4:5.3), transparent RGBA
- **Prompt:** A Musk portrait cut-out (waist-up, arms crossed or neutral) on fully transparent background.
- **Negative:** background, watermark, text, other people
- **Source guidance:** real Musk portrait photo, background removed (never AI-generate a real person's likeness).
- **Preparation:** background removal, clean edge, export RGBA PNG.
- **Remotion:** `x 0 · y 0 · scale 1 · opacity 1 · z 3 · boil 0.5` · `Enter: fade · 30f · delay 20f`
- **Anchor:** `satu orang` 1006–1036 (global)

---

## Scene 6 — Fluktuatif (real market screen)

### `elon-s6-marketscreen` — background · **SOURCE**
- **Filename:** `elon-s6-marketscreen.jpg` · 1080×1920 fill
- **Prompt:** A real stock-market screen or trading terminal — a monitor full of candles/ticks, slightly out of focus, no legible brand.
- **Negative:** legible text, brand names, watermark, people
- **Source guidance:** real trading-screen/stock photo (Wikimedia/Unsplash, license-recorded).
- **Preparation:** crop to 1080×1920; provide 1.1× headroom for the camera push.
- **Remotion:** `x 0 · y 0 · scale 1.08 · opacity 1 · z 0 · parallax 0 (locked)`

---

## Scene 7 — Penutup (hero bookend)

### `elon-s7-bg` — background · **SOURCE** (fallback `city-skyline.png`)
- **Filename:** `elon-s7-bg.jpg` · 1080×1920 fill
- **Prompt:** A city skyline or a rocket on a sky at dusk — wide, calm, no people, no text.
- **Negative:** text, watermark, people
- **Source guidance:** real dusk skyline or launch photo. Fallback: `city-skyline.png`.
- **Preparation:** crop to 1080×1920; provide 1.1× headroom for the slow push.
- **Remotion:** `x 0 · y 0 · scale 1.08 · opacity 1 · z 0 · parallax 0 (locked)`

### `elon-s7-hero` — midground · **SOURCE** (fallback `musk-photo.png`)
- **Filename:** `elon-s7-hero.png` · 800×1000 (4:5), transparent RGBA
- **Prompt:** A hero Musk portrait cut-out (confident, looking slightly off-camera) on fully transparent background.
- **Negative:** background, watermark, text
- **Source guidance:** real Musk portrait photo, background removed (never AI-generate a real person's likeness).
- **Preparation:** background removal, clean edge, export RGBA PNG.
- **Remotion:** `x 0 · y 40 · scale 1 · opacity 1 · z 3 · boil 0.5` · `Enter: fade · 30f`
- **Anchor:** `lebih kaya` 1407–1426 (global)

---

## Code-generated assets (the only code effects allowed — no image prompts)

| ID | Layer | Used in | Implementation |
| --- | --- | --- | --- |
| `FilmLook` | foreground | all scenes | `src/scene/elon/filmLook.tsx` — grain, scan lines, vignette, warm grade (saturate 0.86 / contrast 1.08 / sepia 0.16 / brightness 0.95), gate-weave, 12fps posterize. Knobs exposed as props. |
| `wealth-line` | foreground | S2, S4, S7 | 2px marigold rule drawing left→right over 12f beneath the headline/number (S2 local 107 · S4 local 164 · S7 local 132). |
| `motion-blur-burst` | foreground | S1 | Full-frame blur 0→9px→0 across local 54/61/72 (portal zoom-through peak velocity). |
| `red-slash` | foreground | S3 | Red slash stroke (2px, rotate −8°) sweeping across the caption at local 45. |
| `flare-glow` | midground | S4 | Screen-blended engine-flare glow brightening over 123–164, pulse at 164 (fallback if `elon-s4-flare.webm` absent). |
| `red-flood` | midground | S6 | Red light flood (screen-blend) washing over the market screen 0→0.35 over local 165–172. |
| `fade-to-black` | foreground | S7 | Full-frame black overlay fading 0→1 over the final 6 frames (177–183). |

Nothing else is drawn in code. The rings, orb, coin stack, crown, country bars,
comparison bar, banknote, sparkline, chart window, volatility polyline and ticker
chrome from v1 are **removed**.

---

## Handoff

1. **Copy** `grain.jpg` and `grunge.jpg` from `reference/skool-practice-kit/assets/` into `public/assets/elon-musk/`.
2. **Source** the `SOURCE` assets (scene backgrounds + distinct Musk cut-outs) per the briefs above; place them in `public/assets/elon-musk/` with the exact filenames. Each cut-out's background must be removed (RGBA PNG).
3. Record every license/attribution in `content/elon-musk/id-ID/asset-licenses.md`.
4. Pass this manifest + `storyboard.md` + `voiceover-timing.json` to `storyboard-to-remotion`.
5. The Remotion agent must treat missing `SOURCE` assets as their documented fallbacks (`musk-photo.png`, `city-skyline.png`, code glow) — **never block the build**; missing `EXISTS` assets are already present and are real blockers if deleted.
