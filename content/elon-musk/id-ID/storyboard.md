# Storyboard — Seberapa Kaya Elon Musk?

**Version:** 2 (figure-first, asset-led reset)
**Script version:** 1 · **Timing manifest version:** 1
**Output language:** Indonesian · **Locale:** `id-ID` · **On-screen language:** Indonesian
**Format:** portrait `1080x1920` · **FPS:** 30
**Total duration:** 1477 frames / 49.240813 s (exact audio duration)
**Timing source:** `content/elon-musk/id-ID/voiceover-timing.json` (authoritative)

---

## Master visual system (locked)

This system is locked for the whole video. Every scene obeys it; scene pages
below only list deltas.

**Philosophy (the reset):** this is a **figure-first, asset-led documentary
reel** — Elon Musk is the emotional subject in every scene, staged
photographically. Each scene runs on a small prepared pack: **one background,
one figure, one or two props**. Code is reserved for *motion, light, shadows,
text and the film treatment* — not for drawing the world. The reference model
is the Netflix-vs-Blockbuster reel: real photographs + cut-out figures, with
one bespoke "signature move" per beat.

**Format:** portrait `1080x1920` (9:16)
**Safe zones:** 250 px top / 300 px bottom (platform UI, captions, handles) · 80 px left/right
**Grid:** centered single column; the figure dominates the central band `y −700…+700`.

**Palette (warm vintage paper):**
- paper `#F1E8D2` · paper-2 `#FBF6EA` · card `#FFFCF4`
- ink `#16110D` · ink-soft `#7a6f55` · faint `#a59a80` · hairline `#e1d8c0`
- marigold `#FFBE2E` (accent) · marigold-deep `#C9821A`
- up `#2e7d32` (gains) · down `#E04329` (losses / crash)

**Type scale** (Playfair Display serif / Archivo body, loaded via
`@remotion/google-fonts`, bundled at render):
- display number **170px** · headline **120px** · subheadline **52px** · caption **30px, letterspacing 0.2em**
- **Caption style:** serif italic (`fontStyle: "italic"`) is the signature
  documentary caption; UI labels and ticker text use Archivo.

**Film treatment (the shared engine — applied to every scene):**
- **grain** (SVG turbulence tile, stepped at the posterize rate, opacity ~0.1)
- **scan lines** (vertical 1.6px ink at 16%, repeating 8px, blurred 0.7px)
- **vignette** (radial, clear until ~55%, fades toward black at the edges)
- **warm grade** (saturate 0.86 · contrast 1.08 · sepia 0.16 · brightness 0.95)
- **gate-weave** (whole-frame stepped jitter ~5px at 12fps, scaled 1.012)
- **12fps posterize** — all motion (and the grain/weave) snaps to 12fps steps,
  so the piece stutters like stop-motion instead of gliding.
- Implemented once in `src/scene/elon/filmLook.tsx`; every scene wraps itself in
  `<FilmLook>` and exposes its knobs as props.

**Figure rule:** the Musk figure appears in **every scene** (the emotional
anchor). It is always a photographic cut-out (transparent PNG, real photo —
never AI-generated likeness). It **boils**: a subtle breathe + sway snapped to
the 12fps step (the `Asset.boil` prop) so it reads alive. Where a bespoke
cut-out isn't sourced yet, fall back to the existing `musk-photo.png`.

**Asset rules:** one background · one figure · one or two props per scene.
Code-generated visuals are limited to: captions/numbers, light & shadow,
one signature move per scene, and the film treatment. No abstract SVG charts,
rings, orbs, stacks, crowns or ticker chrome.

**Motion rules:** spring damping ~200 for impact slams (overshoot),
word-stagger 5f, letter-stagger 2f for numbers, ease-out for camera pushes,
hard cuts between scenes (0 f overlap). Background *assets* stay locked; camera
moves are scene-level transforms, not asset animation.
**Parallax depth factors:** background `0` (locked) · midground props `0.35–0.55` ·
text `0.3–0.45` · foreground overlays `0.9–1.1` · the figure `0.5` (front-of-mid).

**Audio roles:** VO baked at full volume in the master (no ducking — no music
bed yet). Optional stems delivered separately: dark ambient music at −20 dB
with −6 dB ducking under VO; SFX cues listed per scene.

---

## Master timeline (global)

Scene durations are half-open `[start, nextStart)`: each scene holds its beat's
speech window **plus** the trailing inter-beat pause, so the master sums exactly
to the audio. Hard cuts at every boundary, zero overlap.

| Scene | Beat | Scene frames | Time | Beat speech window (local frames) | Signature move |
| ----- | ---- | ------------ | ---- | --------------------------------- | -------------- |
| 1 | 1 | 0–154 | 0.00–5.13s | 0–132 | Portal zoom-through: framed archival photo → fly through the frame to Elon |
| 2 | 2 | 154–430 | 5.13–14.33s | 0–253 | Money falls behind the seated figure; camera pushes to him; the number lands |
| 3 | 3 | 430–641 | 14.33–21.37s | 0–183 | Tesla & SpaceX plates enter from opposite edges; "bukan uang tunai" struck red |
| 4 | 4 | 641–845 | 21.37–28.17s | 0–204 | Rocket-launch flare is the light; "1 TRILIUN DOLAR" lands on the flare |
| 5 | 5 | 845–1102 | 28.17–36.73s | 0–257 | Pull back from the figure to reveal world-map scale; one "1 ORANG > 1 NEGARA" annotation |
| 6 | 6 | 1102–1294 | 36.73–43.13s | 28–192 | Real market screen; slow push + red flicker; "NAIK TURUN" lands on it |
| 7 | 7 | 1294–1477 | 43.13–49.24s | 28–155 | Return to the hero figure; slow push; "LEBIH KAYA"; fade to black |

Master = `154 + 276 + 211 + 204 + 257 + 192 + 183 = 1477 frames` ✔

---

## Scene 1 — Pembuka: Elon, sebelum menjadi orang terkaya

**Intent:** Introduce Elon as a *person* first — the humble underdog — before
any number. The hook is a photograph coming alive, not a data graphic.
**Mood / palette:** warm paper museum wall; marigold frame; archival photo.
**Duration:** 154 frames (5.13s @ 30fps) — speech window 0–132, 22f trailing hold.
**VO / script:** "Pernahkah kamu membayangkan, seberapa kaya orang terkaya di dunia?"
**Beat-to-scene mapping:** Beat 1 → Scene 1 (1:1)

### Timeline

| Beat | Frames (local) | Time | VO cue / spoken anchor | Event |
| ---- | -------------- | ---- | ---------------------- | ----- |
| 1 | 0–46 | 0.0–1.5s | "Pernahkah kamu membayangkan," | Slow push on the framed photo (scale 1.0→1.16) |
| 1 | 46–76 | 1.5–2.5s | "seberapa kaya" @62–84 | Zoom **through** the frame; photo blooms to full colour |
| 1 | 76–107 | 2.5–3.6s | "terkaya" @91–107 | Frame exits past edges; photo settles; caption "In 2003" plaque |
| 1 | 107–132 | 3.6–4.4s | "orang terkaya di dunia?" → "dunia" @112–132 | Headline "SEBERAPA KAYA" rises word-by-word |
| 1 | 132–154 | 4.4–5.1s | — (pause) | Hold; hard cut at 154 |

### Beat 1 — Pembuka

**Events:** A black-and-white framed photo — young Elon in front of an early
workshop — hangs on a paper museum wall with a small serif plaque reading
"In 2003" beneath it. The camera slowly pushes in (0–46), then **flies through
the frame** (46–76): the photo and gold frame travel as one welded unit, then
the frame detaches and accelerates out past the edges while the photo settles
and blooms from black-and-white to colour. A full-frame motion-blur burst peaks
at ~frame 61 to sell the speed. Captions land over the settled photo:
"SEBERAPA KAYA" rises word-by-word at 62, and the subheadline
"orang terkaya di dunia?" fades in at 107. Hard cut at 154.

**VO timing and editorial anchors:**
- `seberapa kaya` — global 62–84 / local 62–84 — headline enter trigger.
- `terkaya` — global 91–107 / local 91–107 — photo settles, plaque visible.
- `dunia` — global 112–132 / local 112–132 — subheadline in, hold.

**Layers** (back → front)

| Layer | Content | Animation |
| ----- | ------- | --------- |
| Background | Paper museum wall (`elon-s1-wall.jpg`) + film treatment | Locked · Parallax 0 · camera push 1.0→1.16 (0–46) is a scene-level transform |
| Midground | Weld unit: `elon-s1-photo.jpg` inside `elon-s1-frame.png` (content scale = 0.369 × wall scale) | Weld 0–62; detach after 62 — frame accelerates out, photo settles 0.75→1.0 · Parallax 0.5 |
| Text | Plaque "In 2003" (serif italic, ink-soft) → headline "SEBERAPA KAYA" (120px Playfair, ink) → sub "orang terkaya di dunia?" (52px Archivo) | Plaque: static under frame. Headline: word-stagger 5f · 30f · start 62. Sub: fade · 20f · start 107 · Parallax 0.35 |
| Foreground | Motion-blur burst + vignette (film engine) | Blur 0→9px→0 across 54/61/72 · Parallax 0.9 |

**Prompt sheet**

- **Background:** A warm paper museum wall — pale paper texture, faint vertical
  seam, aged and clean, no text. Real photographic texture (`elon-s1-wall.jpg`).
- **Midground:** An ornate gold frame with a transparent centre
  (`elon-s1-frame.png`); inside it a black-and-white photo of a young Elon in
  front of an early Tesla/SpaceX workshop (`elon-s1-photo.jpg`); a cut-out of
  the young figure (`elon-s1-portrait.png`) composites in front of the photo for
  depth.
- **Foreground:** A full-frame motion-blur burst at peak velocity; vignette from
  the film engine.
- **Assets:**
  - `elon-s1-wall.jpg` — SOURCE · 1080×1920 fill · paper museum wall · Parallax 0 · locked.
  - `elon-s1-frame.png` — SOURCE/GENERATE · transparent centre, ornate gold border · ~900×1200 · weld to photo · Parallax 0.5.
  - `elon-s1-photo.jpg` — SOURCE · real archival-style photo of an early workspace · 860×1080 · starts B&W, blooms to colour · Parallax 0.5.
  - `elon-s1-portrait.png` — SOURCE · young-Elon cut-out, transparent RGBA · ~700×900 · boil 0.5 · Parallax 0.55 · **fallback: `musk-photo.png`**.
- **Signature move:** portal zoom-through (weld → detach → colour bloom).
- **Scene transition:** Hard cut at 154 to Scene 2 (lands on the word "Elon").

---

## Scene 2 — Angka: Elon dan nominalnya

**Intent:** Deliver the staggering number with Elon *in the frame* — the money
falls around him, the camera pushes to him, and the number lands as editorial
typography over the scene.
**Mood / palette:** dark money-room; marigold number; warm film grade.
**Duration:** 276 frames (9.20s @ 30fps) — speech window 0–253, 23f trailing hold.
**VO / script:** "Elon Musk. Kekayaannya diperkirakan lebih dari delapan ratus miliar dolar Amerika. Sekitar empat belas ribu triliun rupiah."
**Beat-to-scene mapping:** Beat 2 → Scene 2 (1:1)

### Timeline

| Beat | Frames (local) | Time | VO cue / spoken anchor | Event |
| ---- | -------------- | ---- | ---------------------- | ----- |
| 2 | 0–24 | 0.0–0.8s | "Elon Musk" @0–24 | "ELON MUSK" stamps in (letterpress, tilted −2°) |
| 2 | 24–107 | 0.8–3.6s | "Kekayaannya diperkirakan lebih dari…" | Money drop fades in behind; camera pushes to the seated figure |
| 2 | 107–147 | 3.6–4.9s | "delapan ratus miliar dolar" @107–147 | "$ 800 MILIAR +" counts up (slot-style); wealth-line draws |
| 2 | 147–196 | 4.9–6.5s | "Amerika. Sekitar…" | Hold number; second line preps |
| 2 | 196–253 | 6.5–8.4s | "empat belas ribu triliun rupiah" @196–253 | "≈ 14.000 TRILIUN RUPIAH" lands as a paper card |
| 2 | 253–276 | 8.4–9.2s | — (pause) | Hold; hard cut at 276 |

### Beat 2 — Angka

**Events:** The scene opens cut onto a dark money-room. "ELON MUSK" stamps in
at 0 (Playfair, ink, letter-stamped −2° with a quick scale overshoot). The
money-drop VFX fades in behind the seated Elon cut-out (20–107) and the camera
slow-pushes toward him. At "delapan ratus miliar dolar" (107) the hero display
"$ 800 MILIAR +" counts up slot-reel style with the wealth-line drawing beneath.
At 196 the rupiah conversion "≈ 14.000 TRILIUN RUPIAH" lands as a small paper
card below the number. Hold; hard cut at 276.

**VO timing and editorial anchors:**
- `Elon Musk` — global 154–178 / local 0–24 — name stamp trigger.
- `miliar dolar` — global 261–301 / local 107–147 — dollar counter lands.
- `empat belas ribu triliun rupiah` — global 350–407 / local 196–253 — rupiah card.

**Layers** (back → front)

| Layer | Content | Animation |
| ----- | ------- | --------- |
| Background | Dark money-room plate (`elon-s2-moneyroom.jpg`) + film treatment | Locked · Parallax 0 |
| Midground | Money-drop VFX (alpha video, full width) → seated Elon cut-out (`elon-s2-seated.png`) | MoneyDrop: fade 20f @20 · loop · Parallax 0.5. Figure: fade 30f @30 · **boil 0.5** · Parallax 0.55 |
| Text | Name "ELON MUSK" (120px Playfair ink) → display "$ 800 MILIAR +" (170px Playfair marigold) → paper card "≈ 14.000 TRILIUN RUPIAH" (60px Archivo) | Name: scale 1.35→1 · 18f · −2° · start 0. Display: letter-stagger 2f · 40f · start 107 · counter 0→800. Card: bottom · 40px · 24f · start 196 · Parallax 0.4 |
| Foreground | Wealth-line under the number; vignette (film engine) | Line draws 12f at 107 · Parallax 0.9 |

**Prompt sheet**

- **Background:** A dark, moody office or money-room — a desk and warm key
  light, cinematic, no text (`elon-s2-moneyroom.jpg`).
- **Midground:** The money-drop VFX (alpha) falling across the frame behind the
  figure; a cut-out of Elon seated or standing (`elon-s2-seated.png`), grounded
  around `y +120`, breathing via boil.
- **Foreground:** The wealth-line (2px marigold) under the number; film vignette.
- **Assets:**
  - `elon-s2-moneyroom.jpg` — SOURCE · 1080×1920 fill · dark office/money-room · Parallax 0 · locked.
  - `money-drop-alpha.webm` — **EXISTS** · 1080×607 · full width · x 0 · y -60 · opacity .55 · fade 20f @20 · loop · Parallax 0.5 · true-alpha VP9.
  - `elon-s2-seated.png` — SOURCE · seated Musk cut-out, transparent RGBA · ~760×1000 · x 0 · y 120 · **boil 0.5** · Parallax 0.55 · **fallback: `musk-photo.png`**.
- **Signature move:** slot-reel counter + money fall behind the figure.
- **Scene transition:** Hard cut at 276 to Scene 3.

---

## Scene 3 — Sumber kekayaan: Tesla & SpaceX

**Intent:** Show *where* the wealth comes from — Tesla and SpaceX — with the
real machines, not a generic chart. The "bukan uang tunai" beat is a struck
caption, then the two companies enter from opposite edges.
**Mood / palette:** workshop / launch-pad plate; marigold logo labels; red strike.
**Duration:** 211 frames (7.03s @ 30fps) — speech window 0–183, 28f trailing hold.
**VO / script:** "Tapi hampir semuanya bukan uang tunai. Melainkan nilai saham Tesla dan SpaceX yang ia miliki."
**Beat-to-scene mapping:** Beat 3 → Scene 3 (1:1)

### Timeline

| Beat | Frames (local) | Time | VO cue / spoken anchor | Event |
| ---- | -------------- | ---- | ---------------------- | ----- |
| 3 | 0–45 | 0.0–1.5s | "Tapi hampir semuanya…" | Background plate fades in; caption "BUKAN UANG TUNAI" rises |
| 3 | 45–71 | 1.5–2.4s | "bukan uang tunai" @45–71 | Red strike cuts the caption (the "no" beat) |
| 3 | 71–117 | 2.4–3.9s | "Melainkan nilai saham…" | Caption fades; the two company plates prep |
| 3 | 117–151 | 3.9–5.0s | "Tesla dan SpaceX" @117–151 | Tesla car plate enters left; SpaceX rocket plate enters right |
| 3 | 151–183 | 5.0–6.1s | "yang ia miliki." | Logos settle as labels; headline "NILAI SAHAM" confirms |
| 3 | 183–211 | 6.1–7.0s | — (pause) | Hold; hard cut at 211 |

### Beat 3 — Sumber kekayaan

**Events:** A workshop/launch-pad plate fades in at 0 while the caption "BUKAN
UANG TUNAI" rises. At "bukan uang tunai" (45) a red slash strikes through the
caption — the denial beat. The caption clears at 71. At "Tesla dan SpaceX" (117)
the Tesla car plate slides in from the left and the SpaceX rocket plate from
the right, each with a soft spring settle; the Tesla and SpaceX logos land
beneath as editorial labels. Headline "NILAI SAHAM" confirms at 151. Hard cut
at 211.

**VO timing and editorial anchors:**
- `bukan uang tunai` — global 475–501 / local 45–71 — red strike trigger.
- `Tesla dan SpaceX` — global 547–581 / local 117–151 — plates + logos trigger.

**Layers** (back → front)

| Layer | Content | Animation |
| ----- | ------- | --------- |
| Background | Workshop/launch-pad plate (`elon-s3-bg.jpg`) + film treatment | Locked · Parallax 0 |
| Midground | Tesla car plate (`tesla-car.png`) left · SpaceX rocket plate (`spacex-rocket.png`) right · logos below | Car: left · 320px · 26f · start 117. Rocket: right · 320px · 26f · start 123. Logos: scale · 18f · start 151 / 157 · Parallax 0.5 |
| Text | Caption "BUKAN UANG TUNAI" (52px Archivo, struck red) → headline "NILAI SAHAM" (88px Playfair ink) | Caption: bottom · 40px · 24f · 10f · red strike 20f @45. Headline: bottom · 50px · 24f · start 151 · Parallax 0.4 |
| Foreground | Red slash stroke over the caption; vignette (film engine) | Slash: left · 240px · 10f · start 45 · rotate −8° · Parallax 1.0 |

**Prompt sheet**

- **Background:** A workshop, factory floor or launch pad — warm, industrial,
  no text (`elon-s3-bg.jpg`).
- **Midground:** The Tesla car plate and the SpaceX rocket plate, entered from
  opposite edges; the two logos as labels beneath them.
- **Foreground:** A red slash across the caption; film vignette.
- **Assets:**
  - `elon-s3-bg.jpg` — SOURCE · 1080×1920 fill · workshop/launch pad · Parallax 0 · locked.
  - `tesla-car.png` — **EXISTS** · ~620×280 · x -320 · y 340 · left enter · Parallax 0.5.
  - `spacex-rocket.png` — **EXISTS** · ~420×560 · x 300 · y -320 · right enter · Parallax 0.5.
  - `tesla-logo.png` — **EXISTS** · ~360×120 · x -180 · y 250 · scale enter · Parallax 0.5.
  - `spacex-logo.png` — **EXISTS** · ~360×120 · x 180 · y 250 · scale enter · Parallax 0.5.
- **Signature move:** two plates entering from opposite edges + the struck "no".
- **Scene transition:** Hard cut at 211 to Scene 4.

---

## Scene 4 — Momen bersejarah: satu triliun dolar

**Intent:** The climax — the first human to touch one trillion dollars (2026).
The rocket launch is the metaphor: the flare is the light source and the number
lands on it.
**Mood / palette:** launch pad; marigold flare; maximum impact.
**Duration:** 204 frames (6.80s @ 30fps) — speech window 0–204 (no trailing hold).
**VO / script:** "Bahkan pada tahun 2026, ia sempat menjadi manusia pertama yang menyentuh kekayaan satu triliun dolar."
**Beat-to-scene mapping:** Beat 4 → Scene 4 (1:1)

### Timeline

| Beat | Frames (local) | Time | VO cue / spoken anchor | Event |
| ---- | -------------- | ---- | ---------------------- | ----- |
| 4 | 0–17 | 0.0–0.6s | "Bahkan pada tahun…" | Launch plate fades in; flare glow begins |
| 4 | 17–39 | 0.6–1.3s | "tahun 2026" @17–39 | "2026" chip stamps in (human-verified year) |
| 4 | 39–93 | 1.3–3.1s | "ia sempat menjadi manusia pertama yang…" | Caption "MANUSIA PERTAMA" tracked rise; flare brightens |
| 4 | 93–123 | 3.1–4.1s | "manusia pertama" @93–123 | Musk profile cut-out lands over the launch |
| 4 | 123–164 | 4.1–5.5s | "menyentuh kekayaan…" | Beat; display preps |
| 4 | 164–204 | 5.5–6.8s | "satu triliun dolar" @164–204 | "1 TRILIUN DOLAR" slams on the flare; glow pulse |

### Beat 4 — Momen bersejarah

**Events:** A rocket-launch plate fades in at 0 with a warm flare glow beginning
at the engine. At "tahun 2026" (17) the year chip "2026" stamps in small and
marigold near the top. The tracked caption "MANUSIA PERTAMA" rises from 39 and
the flare brightens. At "manusia pertama" (93) a Musk profile cut-out lands in
front of the launch. The frame holds from 123. At "satu triliun dolar" (164) the
display "1 TRILIUN DOLAR" slams in (Playfair, marigold, scale overshoot), the
flare pulse fires, and the wealth-line draws. The scene ends at 204 — the
boundary at global 845 is contiguous with the next beat's first word.

**VO timing and editorial anchors:**
- `tahun 2026` — global 658–680 / local 17–39 — year chip (human-verified 2026).
- `manusia pertama` — global 734–764 / local 93–123 — profile cut-out lands.
- `satu triliun dolar` — global 805–845 / local 164–204 — display slam + flare pulse.

**Layers** (back → front)

| Layer | Content | Animation |
| ----- | ------- | --------- |
| Background | Rocket-launch plate (`elon-s4-launch.jpg`) + film treatment | Locked · Parallax 0 |
| Midground | Flare glow (code, screen-blend) + optional flare VFX (`elon-s4-flare.webm`) + Musk profile cut-out (`elon-s4-profile.png`) | Flare: brighten 0→full over 123–164 · pulse 12f @164 · Parallax 0.5. Profile: top · 120px · 20f · start 93 · **boil 0.5** · Parallax 0.55 |
| Text | Chip "2026" (44px Playfair marigold, bordered) → caption "MANUSIA PERTAMA" (30px tracked ink-soft) → display "1 TRILIUN DOLAR" (170px Playfair marigold) | Chip: scale 1.3→1 · 14f · start 17. Caption: word-stagger 5f · 30f · start 39. Display: scale 1.5→1 · 26f · damping 200 · start 164 · letter-stagger 2f · Parallax 0.4 |
| Foreground | Wealth-line under the display; vignette (film engine) | Line draws 12f @164 · Parallax 0.9 |

**Prompt sheet**

- **Background:** A rocket on the launch pad or at ignition — dramatic, warm,
  no text (`elon-s4-launch.jpg`).
- **Midground:** The engine flare as a screen-blended glow; the Musk profile
  cut-out in front; the number lands over the flare.
- **Foreground:** Wealth-line; film vignette.
- **Assets:**
  - `elon-s4-launch.jpg` — SOURCE · 1080×1920 fill · rocket launch/ignition · Parallax 0 · locked.
  - `elon-s4-flare.webm` — SOURCE OPTIONAL · on-black flare/glow, screen-blend · ~900×900 · Parallax 0.5 · fallback: code glow only.
  - `elon-s4-profile.png` — SOURCE · Musk profile/silhouette cut-out, transparent RGBA · ~700×900 · x 0 · y 120 · **boil 0.5** · Parallax 0.55 · **fallback: `musk-photo.png`**.
- **Signature move:** the launch flare as the light source, the number landing on it.
- **Scene transition:** Hard cut at 204 (contiguous with Scene 5 at global 845).

---

## Scene 5 — Perbandingan dengan negara

**Intent:** Put the number in perspective — one person exceeds whole countries —
without turning the frame into a bar chart. Pull back from the figure to reveal
world-map scale, then one annotation.
**Mood / palette:** world-map plate; marigold annotation; dusk skyline.
**Duration:** 257 frames (8.57s @ 30fps) — speech window 0–257 (contiguous).
**VO / script:** "Angka itu lebih besar dari pendapatan banyak negara di dunia. Bayangkan, satu orang, melebihi ekonomi satu negara."
**Beat-to-scene mapping:** Beat 5 → Scene 5 (1:1)

### Timeline

| Beat | Frames (local) | Time | VO cue / spoken anchor | Event |
| ---- | -------------- | ---- | ---------------------- | ----- |
| 5 | 0–56 | 0.0–1.9s | "Angka itu lebih besar dari pendapatan banyak negara…" | World-map plate + skyline fade in; caption rises |
| 5 | 56–98 | 1.9–3.3s | "pendapatan banyak negara" @56–98 | Pull back from the figure to reveal map scale |
| 5 | 98–161 | 3.3–5.4s | "di dunia. Bayangkan, satu orang…" | The figure stays anchored; map widens behind |
| 5 | 161–191 | 5.4–6.4s | "satu orang" @161–191 | "1 ORANG" label pops beside the figure |
| 5 | 191–208 | 6.4–6.9s | "melebihi…" | Beat |
| 5 | 208–257 | 6.9–8.6s | "ekonomi satu negara" @208–257 | "1 ORANG > 1 NEGARA" annotation lands; hold |

### Beat 5 — Perbandingan

**Events:** The world-map plate and a dusk city skyline fade in at 0 behind a
Musk portrait cut-out. At "pendapatan banyak negara" (56) the camera pulls back
from the figure, revealing the map's scale while the figure stays anchored in
the foreground. At "satu orang" (161) a small marigold label "1 ORANG" pops
beside the figure. At "ekonomi satu negara" (208) the single annotation
"1 ORANG > 1 NEGARA" lands in marigold beneath — a caption, not a bar chart.
Hold to 257; hard cut.

**VO timing and editorial anchors:**
- `pendapatan banyak negara` — global 901–943 / local 56–98 — pull-back reveal.
- `satu orang` — global 1006–1036 / local 161–191 — "1 ORANG" label.
- `ekonomi satu negara` — global 1053–1102 / local 208–257 — verdict annotation.

**Layers** (back → front)

| Layer | Content | Animation |
| ----- | ------- | --------- |
| Background | World-map plate (`world-map-silhouette.png`) + dusk skyline (`city-skyline.png`) + film treatment | Locked · Parallax 0 |
| Midground | Musk portrait cut-out (`elon-s5-portrait.png`) | Fade 30f @20 · **boil 0.5** · Parallax 0.55 |
| Text | Caption "LEBIH BESAR DARI PENDAPATAN NEGARA" (30px tracked) → "1 ORANG" (52px marigold) → "1 ORANG > 1 NEGARA" (64px Playfair marigold) | Caption: bottom · 40px · 24f · start 56. Label: scale · 18f · start 161. Verdict: scale 1.3→1 · 20f · start 208 · Parallax 0.4 |
| Foreground | Single thin annotation rule under the verdict; vignette (film engine) | Rule draws 12f @208 · Parallax 0.9 |

**Prompt sheet**

- **Background:** A world-map silhouette (transparent) over a dusk city skyline
  — flat, editorial, no text.
- **Midground:** A Musk portrait cut-out anchored in the foreground of the map.
- **Foreground:** One thin marigold annotation rule; film vignette.
- **Assets:**
  - `world-map-silhouette.png` — **EXISTS** · 900×520 · x 0 · y 120 · opacity .5 · Parallax 0.35 · transparent PNG.
  - `city-skyline.png` — **EXISTS** · 1000×500 · x 0 · y 180 · opacity .35 · Parallax 0.35.
  - `elon-s5-portrait.png` — SOURCE · Musk portrait cut-out, transparent RGBA · ~760×1000 · x 0 · y 0 · **boil 0.5** · Parallax 0.55 · **fallback: `musk-photo.png`**.
- **Signature move:** pull back from the figure to world-map scale; one annotation.
- **Scene transition:** Hard cut at 257 to Scene 6.

---

## Scene 6 — Kekayaan yang fluktuatif

**Intent:** The reality check — this wealth can swing wildly with the stock
price. A real market screen carries the beat; a slow push + red flicker sells
the risk, and "NAIK TURUN" lands over it.
**Mood / palette:** market screen; red flicker; ink headline.
**Duration:** 192 frames (6.40s @ 30fps) — 28f pre-roll + speech window 28–192.
**VO / script:** "Namun kekayaan sebesar itu bisa naik turun dalam semalam, mengikuti pergerakan harga saham."
**Beat-to-scene mapping:** Beat 6 → Scene 6 (1:1)

### Timeline

| Beat | Frames (local) | Time | VO cue / spoken anchor | Event |
| ---- | -------------- | ---- | ---------------------- | ----- |
| 6 | 0–28 | 0.0–0.9s | — (pre-roll) | Market screen slides in; flat, calm |
| 6 | 28–85 | 0.9–2.8s | "Namun kekayaan sebesar itu bisa…" | Slow camera push on the screen |
| 6 | 85–126 | 2.8–4.2s | "naik turun dalam semalam" @85–126 | Screen flickers; caption "MENGIKUTI PERGERAKAN HARGA SAHAM" |
| 6 | 126–165 | 4.2–5.5s | "mengikuti pergerakan…" | Tension hold |
| 6 | 165–192 | 5.5–6.4s | "harga saham" @165–192 | Red light flood; "NAIK TURUN" lands (NAIK green, TURUN red) |

### Beat 6 — Fluktuatif

**Events:** A real stock-market screen plate slides in at 0 (pre-roll before the
VO). At 28 a slow camera push begins. At "naik turun dalam semalam" (85) the
screen flickers (a brief brightness/colour stutter) and the caption
"MENGIKUTI PERGERAKAN HARGA SAHAM" settles in. From 126 the frame holds its
tension. At "harga saham" (165) a red light floods the screen and the headline
"NAIK TURUN" lands — "NAIK" in green, "TURUN" in red — over the real market
imagery. Hard cut at 192.

**VO timing and editorial anchors:**
- `naik turun dalam semalam` — global 1187–1228 / local 85–126 — screen flicker.
- `harga saham` — global 1267–1294 / local 165–192 — red flood + headline.

**Layers** (back → front)

| Layer | Content | Animation |
| ----- | ------- | --------- |
| Background | Stock-market screen plate (`elon-s6-marketscreen.jpg`) + film treatment | Locked · Parallax 0 · slow camera push 1.0→1.08 over 28–192 |
| Midground | Red light flood (code, screen-blend) | Flood 0→.35 over 165–172 · Parallax 0.5 |
| Text | Headline "NAIK TURUN" (120px Playfair; NAIK green, TURUN red) → caption "MENGIKUTI PERGERAKAN HARGA SAHAM" (30px tracked ink-soft) | Headline: bottom · 60px · 24f · start 165 · Parallax 0.4. Caption: fade · 20f · start 126 |
| Foreground | Vignette (film engine) | Parallax 0.9 |

**Prompt sheet**

- **Background:** A real stock-market screen or trading terminal — a monitor
  full of candles/ticks, slightly out-of-focus, no legible brand, no text we
  didn't license (`elon-s6-marketscreen.jpg`).
- **Midground:** A red light flood that washes over the screen on the crash beat.
- **Foreground:** Film vignette.
- **Assets:**
  - `elon-s6-marketscreen.jpg` — SOURCE · 1080×1920 fill · market screen / trading terminal · Parallax 0 · locked.
- **Signature move:** slow push on a real market screen + red flicker; "NAIK TURUN" lands on it.
- **Scene transition:** Hard cut at 192 to Scene 7.

---

## Scene 7 — Penutup: lebih kaya dari yang kita bayangkan

**Intent:** Bookend the opening — return to the figure, answer the question, and
fade to black on Elon, not an abstract graphic.
**Mood / palette:** hero figure on a city/rocket sky; marigold answer; ink fade.
**Duration:** 183 frames (6.10s @ 30fps) — 28f pre-roll + speech window 28–155, fade 177–183.
**VO / script:** "Jadi, seberapa kaya Elon Musk? Lebih kaya dari yang bisa kita bayangkan."
**Beat-to-scene mapping:** Beat 7 → Scene 7 (1:1)

### Timeline

| Beat | Frames (local) | Time | VO cue / spoken anchor | Event |
| ---- | -------------- | ---- | ---------------------- | ----- |
| 7 | 0–28 | 0.0–0.9s | — (pre-roll) | Hero figure + background fade in |
| 7 | 28–48 | 0.9–1.6s | "Jadi, seberapa kaya…" | Lead "JADI," tracked rise |
| 7 | 48–94 | 1.6–3.1s | "seberapa kaya Elon Musk" @48–94 | Question "SEBERAPA KAYA?" rises word-by-word |
| 7 | 94–113 | 3.1–3.8s | "Lebih kaya dari…" | Slow push; beat |
| 7 | 113–132 | 3.8–4.4s | "lebih kaya" @113–132 | Answer "LEBIH KAYA" slams in marigold |
| 7 | 132–154 | 4.4–5.1s | "dari yang bisa kita bayangkan." | Answer completes; wealth-line draws |
| 7 | 154–177 | 5.1–5.9s | "kita bayangkan" @154–177 | Hold; one gentle pulse |
| 7 | 177–183 | 5.9–6.1s | — (tail) | Fade to black (6f) |

### Beat 7 — Penutup

**Events:** A hero Musk portrait fades in over a city/rocket sky at 0 — the
figure is the bookend. At 28 the tracked lead "JADI," rises; at "seberapa kaya
Elon Musk" (48) the question "SEBERAPA KAYA?" rises word-by-word in Playfair.
The camera slow-pushes through the pause. At "lebih kaya" (113) the answer
"LEBIH KAYA" slams in marigold with a scale overshoot, followed by
"DARI YANG KITA BAYANGKAN" with the wealth-line drawing at 132. One gentle
pulse at 154, then the final 6 frames (177–183) fade everything to black.

**VO timing and editorial anchors:**
- `seberapa kaya Elon Musk` — global 1342–1388 / local 48–94 — question headline.
- `lebih kaya` — global 1407–1426 / local 113–132 — answer slam.
- `kita bayangkan` — global 1448–1471 / local 154–177 — pulse, then fade.

**Layers** (back → front)

| Layer | Content | Animation |
| ----- | ------- | --------- |
| Background | City/rocket sky plate (`elon-s7-bg.jpg`) + film treatment | Locked · Parallax 0 · slow push 1.0→1.08 over 0–177 |
| Midground | Hero Musk portrait (`elon-s7-hero.png`) | Fade 30f @0 · **boil 0.5** · pulse 12f @154 · Parallax 0.55 |
| Text | Lead "JADI," (30px tracked ink-soft) → question "SEBERAPA KAYA?" (120px Playfair ink) → answer "LEBIH KAYA" (120px Playfair marigold) + sub "DARI YANG KITA BAYANGKAN" (52px Archivo) | Lead: bottom · 40px · 20f · start 28. Question: word-stagger 5f · 30f · start 48. Answer: scale 1.5→1 · 26f · damping 200 · start 113. Sub: bottom · 50px · 24f · start 132. All fade out 177–183 · Parallax 0.4 |
| Foreground | Wealth-line under the answer; fade-to-black overlay (6f @177) | Line draws 12f @132 · fade 0→1 over 177–183 · Parallax 0.9 |

**Prompt sheet**

- **Background:** A city skyline or rocket on a sky at dusk — wide, calm, no
  text (`elon-s7-bg.jpg`). **Fallback: `city-skyline.png`**.
- **Midground:** A hero Musk portrait cut-out, breathing via boil.
- **Foreground:** Wealth-line; a full-frame fade-to-black.
- **Assets:**
  - `elon-s7-bg.jpg` — SOURCE · 1080×1920 fill · city/rocket sky · Parallax 0 · locked · **fallback: `city-skyline.png`**.
  - `elon-s7-hero.png` — SOURCE · hero Musk portrait cut-out, transparent RGBA · ~800×1000 · x 0 · y 40 · **boil 0.5** · Parallax 0.55 · **fallback: `musk-photo.png`**.
- **Signature move:** slow push on the figure; fade to black on the answer.
- **Scene transition:** Fade to black over 177–183 (6f); video ends on black.

---

## Asset inventory

The reel is **asset-led**: every scene runs on a small prepared pack, and the
code only animates it. "EXISTS" means the file is already in
`public/assets/elon-musk/`; "SOURCE" means obtain it (Wikimedia Commons /
official press-media pages / licensed stock — **Google Images is not a
license**, record every license in `content/elon-musk/id-ID/asset-licenses.md`);
"GENERATE" means produce it (characters as cut-outs, never AI-generate a real
person's likeness — use a real photo and remove the background).

### Shared treatment assets

| ID | File | Status | Notes |
| --- | --- | --- | --- |
| `FilmGrain` | `public/assets/elon-musk/grain.jpg` | COPY (from `reference/skool-practice-kit/assets/grain.jpg`) | film grain texture |
| `FilmGrunge` | `public/assets/elon-musk/grunge.jpg` | COPY (from `reference/skool-practice-kit/assets/grunge.jpg`) | grunge wash |

### Per-scene packs

| Scene | Background | Figure | Props |
| ----- | ---------- | ------ | ----- |
| 1 | `elon-s1-wall.jpg` (SOURCE) | `elon-s1-portrait.png` (SOURCE · fallback `musk-photo.png`) | `elon-s1-frame.png` (SOURCE/GENERATE), `elon-s1-photo.jpg` (SOURCE) |
| 2 | `elon-s2-moneyroom.jpg` (SOURCE) | `elon-s2-seated.png` (SOURCE · fallback `musk-photo.png`) | `money-drop-alpha.webm` (**EXISTS**) |
| 3 | `elon-s3-bg.jpg` (SOURCE) | — (machines carry this scene) | `tesla-car.png` (**EXISTS**), `spacex-rocket.png` (**EXISTS**), `tesla-logo.png` (**EXISTS**), `spacex-logo.png` (**EXISTS**) |
| 4 | `elon-s4-launch.jpg` (SOURCE) | `elon-s4-profile.png` (SOURCE · fallback `musk-photo.png`) | `elon-s4-flare.webm` (SOURCE OPTIONAL · fallback code glow) |
| 5 | `world-map-silhouette.png` (**EXISTS**) + `city-skyline.png` (**EXISTS**) | `elon-s5-portrait.png` (SOURCE · fallback `musk-photo.png`) | — |
| 6 | `elon-s6-marketscreen.jpg` (SOURCE) | — | — |
| 7 | `elon-s7-bg.jpg` (SOURCE · fallback `city-skyline.png`) | `elon-s7-hero.png` (SOURCE · fallback `musk-photo.png`) | — |

### Code-generated (the only code effects allowed)

| ID | Used in | Notes |
| --- | --- | --- |
| `FilmLook` (grain/scanlines/vignette/grade/weave) | all | shared engine, `src/scene/elon/filmLook.tsx` |
| Wealth-line | S2, S4, S7 | 2px marigold rule under the number |
| Motion-blur burst | S1 | portal zoom-through peak |
| Red slash | S3 | strike over "BUKAN UANG TUNAI" |
| Flare glow / pulse | S4 | screen-blended light on the launch |
| Red light flood | S6 | crash wash over the market screen |
| Fade-to-black | S7 | final 6f |

Nothing else is drawn in code. The rings, orb, coin stack, crown, country bars,
comparison bar, banknote, sparkline, chart window, volatility polyline and
ticker chrome from v1 are **removed**.

---

## Transitions summary

- S1→S2, S2→S3, S3→S4, S4→S5, S5→S6, S6→S7: **hard cuts**, zero overlap, at
  global frames 154 / 430 / 641 / 845 / 1102 / 1294 — each cut lands exactly on
  the next beat's first spoken word.
- Video open: cut from black.
- Video close: fade to black over global frames 1471–1477 (6f).
- S4→S5 (frame 845) is a contiguous boundary — both beats share the cut frame.

## Audio plan

- **VO:** baked at full volume in the master timeline (`public/audio/elon-musk-id-vo.mp3`); scene compositions stay silent for focused Studio work (project convention).
- **Music (optional stem):** dark ambient bed at −20 dB, −6 dB ducking under VO, starts at 0, ends at fade-out.
- **SFX cues (optional stems):** soft whoosh at each cut (154/430/641/845/1102/1294) · coin chime at S2 local 107 (miliar dolar) · paper slash at S3 local 45 · launch rumble at S4 local 93 · impact boom at S4 local 164 · tick at S6 local 165 (crash) · final soft fade tone at S7 local 177.

## Handoff to the Remotion agent

- Composition spec: portrait `1080x1920`, 30 fps, master total **1477 frames**.
- Scene durations: **154 / 276 / 211 / 204 / 257 / 192 / 183** (sum 1477) with **hard cuts (0-frame overlap)** — do not use the starter's 24f crossfade.
- Per-scene VO placement: scenes 1–5 start their VO at local frame 0; scenes 6 and 7 have pre-roll (VO at local 28).
- Map `voiceover-timing.json` anchors to animation triggers exactly as listed per beat (local frame = global frame − scene start).
- **The figure-first system is already in the codebase:** warm-paper palette + fonts live in `src/scene/elon/theme.ts`; the film treatment (`<FilmLook>`, `posterize`, `useBoil`) lives in `src/scene/elon/filmLook.tsx`; `Asset` accepts a `boil` prop. Wrap every scene in `<FilmLook>`.
- Each scene = **one background + one figure + one or two props**, all as `<Image>`/`<Video>` inside `<Asset>`; the figure gets `boil={0.5}`. Only the listed code effects are drawn.
- All props, copy, transforms, and parallax factors must be prop-driven and mirrored in inline `defaultProps` so every knob is tunable from Remotion Studio.
- `MasterVideoId`/master must wrap each scene in `<ParallaxProvider offset={globalStartFrame}>` for drift continuity across cuts.
- All media lives in `public/assets/elon-musk/` (money drop is an alpha WebM `<Video>`; everything else is `<Image>`).
- Missing **SOURCE** assets use their documented fallbacks (`musk-photo.png`, `city-skyline.png`, code glow) — never block the build on them.
- Every scene registers as its own composition (`ElonMuskScene01Id`–`07Id`) plus the master, all with `locale: "id-ID"`, `language: "Indonesian"`.
