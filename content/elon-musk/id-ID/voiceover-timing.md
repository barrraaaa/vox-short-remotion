# Voiceover Timing Report — Seberapa Kaya Elon Musk?

**Manifest version:** 1 · **Script version:** 1
**Language:** Indonesian · **Locale:** `id-ID` · **Transcription language:** `id`
**FPS:** 30

## Audio metadata

| Property | Value |
| --- | --- |
| File | `content/elon-musk/id-ID/voiceover.mp3` |
| Duration | 49.240813 s |
| Frames | 1477 |
| Sample rate | 44100 Hz |
| Channels | 1 (mono) |
| Codec | MP3 |
| Transcription engine | openai-whisper (tiny), word-level timestamps |

> ⚠️ The recording is **49.24 s** — ~4.2 s longer than the 45 s script estimate. The recording is the timing source of truth.

## Full transcript

> Pernahkah kamu membayangkan, seberapa kaya orang terkaya di dunia? Elon Musk. Kekayaannya diperkirakan lebih dari delapan ratus miliar dolar Amerika. Sekitar empat belas ribu triliun rupiah. Tapi hampir semuanya bukan uang tunai, melainkan nilai saham Tesla dan SpaceX yang ia miliki. Bahkan pada tahun 2026, ia sempat menjadi manusia pertama yang menyentuh kekayaan satu triliun dolar. Angka itu lebih besar dari pendapatan banyak negara di dunia. Bayangkan, satu orang, melebihi ekonomi satu negara. Namun kekayaan sebesar itu bisa naik turun dalam semalam, mengikuti pergerakan harga saham. Jadi, seberapa kaya Elon Musk? Lebih kaya dari yang bisa kita bayangkan.

## Beat timing table

| Beat | Name | Start (s) | End (s) | Start frame | End frame | Duration (f) | Conf |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Pembuka: rasa penasaran | 0.00 | 4.40 | 0 | 132 | 132 | 0.85 |
| 2 | Angka: nominal kekayaan | 5.14 | 13.56 | 154 | 407 | 253 | 0.72 |
| 3 | Sumber kekayaan | 14.32 | 20.44 | 430 | 613 | 183 | 0.82 |
| 4 | Momen bersejarah | 21.36 | 28.18 | 641 | 845 | 204 | 0.78 |
| 5 | Perbandingan dengan negara | 28.18 | 36.74 | 845 | 1102 | 257 | 0.74 |
| 6 | Kekayaan yang fluktuatif | 37.66 | 43.14 | 1130 | 1294 | 164 | 0.87 |
| 7 | Penutup | 44.08 | 49.24 | 1322 | 1477 | 155 | 0.89 |
| **Total** | | 0.00 | **49.24** | 0 | **1477** | 1477 | |

Beat boundaries are half-open: `startFrame` inclusive, `endFrame` exclusive.
Inter-beat pauses (in frames): 132→154, 407→430, 613→641, 1102→1130, 1294→1322, plus a 1471→1477 tail.
Beat 4→Beat 5 is contiguous (both at frame 845) — a natural hard cut.

## Word-level anchors

| Beat | Anchor | Start (s) | End (s) | Start frame | End frame | Conf | Observed |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | seberapa kaya | 2.08 | 2.80 | 62 | 84 | 0.72 | — |
| 1 | terkaya | 3.04 | 3.56 | 91 | 107 | 0.79 | — |
| 1 | dunia | 3.74 | 4.40 | 112 | 132 | 0.99 | — |
| 2 | Elon Musk | 5.14 | 5.94 | 154 | 178 | 0.64 | Elon Musk |
| 2 | miliar dolar | 8.70 | 10.04 | 261 | 301 | 0.90 ✓ | 18 miliar $1. (verified: delapan ratus miliar dolar Amerika) |
| 2 | empat belas ribu triliun rupiah | 11.68 | 13.56 | 350 | 407 | 0.60 | empat belas ribut rilium rupia |
| 3 | bukan uang tunai | 15.82 | 16.70 | 475 | 501 | 0.77 | — |
| 3 | Tesla dan SpaceX | 18.24 | 19.38 | 547 | 581 | 0.81 | — |
| 4 | tahun 2026 | 21.92 | 22.68 | 658 | 680 | 0.90 ✓ | tahun 2002 (verified: 2026) |
| 4 | manusia pertama | 24.48 | 25.46 | 734 | 764 | 0.97 | — |
| 4 | satu triliun dolar | 26.84 | 28.18 | 805 | 845 | 0.54 | satu rilium $1. |
| 5 | pendapatan banyak negara | 30.04 | 31.42 | 901 | 943 | 0.93 | — |
| 5 | satu orang | 33.54 | 34.54 | 1006 | 1036 | 0.47 | — |
| 5 | ekonomi satu negara | 35.10 | 36.74 | 1053 | 1102 | 0.82 | — |
| 6 | naik turun dalam semalam | 39.56 | 40.94 | 1187 | 1228 | 0.84 | — |
| 6 | harga saham | 42.22 | 43.14 | 1267 | 1294 | 0.89 | — |
| 7 | seberapa kaya Elon Musk | 44.74 | 46.28 | 1342 | 1388 | 0.84 | — |
| 7 | lebih kaya | 46.90 | 47.52 | 1407 | 1426 | 0.84 | — |
| 7 | kita bayangkan | 48.26 | 49.02 | 1448 | 1471 | 0.98 | — |

## Mismatches & resolutions

1. **Duration** — recording is 49.24 s vs the 45 s target; the recording wins as the timing source of truth.
2. ~~Beat 4 year~~ — **resolved by ear:** the recording says **2026**, matching the script (Whisper had misheard "2002").
3. ~~Beat 2 figure~~ — **resolved by ear:** the recording says **"delapan ratus miliar dolar Amerika"**, matching the script (Whisper had compressed it to "18 miliar $1.").

## Confidence & pronunciation notes

- Overall alignment to all 7 approved beats is **semantically complete** — no missing or extra beats detected.
- Fast-speech elisions heard: "Angka itu" → "Angkaya", "melebihi" → "melubih", "ia" → "iya", "menyentuh" → "menyentuk". All are common Indonesian fast-speech variants; the script text remains canonical.
- Numbers/currency ("empat belas ribu triliun rupiah") carry the lowest remaining model confidence — expected from the tiny model; timings are evidence, not exact wording proof.
- The year **2026** and the phrase **"delapan ratus miliar dolar Amerika"** were human-verified against the recording and now carry confidence 0.90 in the manifest.
- Raw engine output preserved at `content/elon-musk/id-ID/whisper-raw.json`.

## Recommended scene grouping (recommendations only, not timing facts)

- **Default (1:1):** seven dedicated scenes, one per beat — matches the "one dedicated Remotion composition per topic/scene" pattern, with hard cuts at each beat boundary (frames 132, 407, 613, 845, 1102, 1294, 1477).
- **Optional tighter cut (6 scenes):** merge Beat 5 + Beat 6 into one "skala vs fluktuasi" scene (frames 845→1294); the pause between them (36.74→37.66 s) can carry a transition.
- Beat 2 is the longest scene (253 frames ≈ 8.4 s) and is the natural home of the opening title card "Elon Musk".

## Handoff

Pass `content/elon-musk/id-ID/voiceover-timing.json` to `storyboard-script` for visual planning, and to `storyboard-to-remotion` / `remotion-assembly` for composition durations, internal animation frames, audio placement, and master timeline math.
