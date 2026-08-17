# Tambora Voiceover Timing Report

**Script:** `content/tambora/id-ID/script.json`
**Script version:** 1
**Language:** Indonesian
**Locale:** `id-ID`
**Transcription language:** `id`
**Audio:** `content/tambora/id-ID/voiceover.mp3`
**Audio duration:** 80.1175 seconds
**Composition FPS:** 30
**Audio duration in frames:** 2404
**Frame convention:** half-open ranges; `startFrame` is inclusive and `endFrame` is exclusive
**Transcription engine:** OpenAI Whisper `tiny`, with word timestamps

## Status

**PASS WITH WARNING** — all seven approved beat IDs are aligned, but the
recording is approximately 80 seconds instead of the script estimate of 45–60
seconds. The actual recording must drive the storyboard and Remotion durations
unless the voiceover is re-recorded.

## Beat timing

The beat windows include the pauses after spoken lines so the ranges are
contiguous for downstream scene assembly. `Speech` shows the detected spoken
portion inside each beat window.

| Beat | Beat window | Frames | Speech | Speech frames | Main anchors |
| --- | --- | ---: | --- | ---: | --- |
| 1 | 0.00–10.76s | `[0, 323)` | 0.00–9.92s | `[0, 298)` | Sumbawa; cuaca dunia |
| 2 | 10.76–22.84s | `[323, 685)` | 10.76–22.84s | `[323, 685)` | Tambora; 1815; 10 April |
| 3 | 22.84–34.76s | `[685, 1043)` | 22.84–33.90s | `[685, 1017)` | VEI 7; aliran piroklastik |
| 4 | 34.76–44.72s | `[1043, 1342)` | 34.76–44.72s | `[1043, 1342)` | 4.300 meter; kurang dari 3.000 meter |
| 5 | 44.72–56.04s | `[1342, 1681)` | 44.72–55.08s | `[1342, 1652)` | sebelas ribu; seratus ribu |
| 6 | 56.04–69.44s | `[1681, 2083)` | 56.04–68.32s | `[1681, 2050)` | belahan Bumi Utara; Tahun Tanpa Musim Panas |
| 7 | 69.44–80.1175s | `[2083, 2404)` | 69.44–79.96s | `[2083, 2399)` | dampak global; Sumbawa; kehidupan manusia |

## Spoken anchor timing

These are word-level evidence points from Whisper. Proper names, dates, and
large numbers were normalized against the approved script where the model's
spelling was uncertain.

| Beat | Canonical anchor | Time | Frames | Confidence | Note |
| --- | --- | --- | ---: | ---: | --- |
| 1 | Sumbawa | 1.78–2.54s | `[53, 76)` | 0.66 | Heard as `disumbawa` |
| 1 | cuaca dunia | 8.76–9.92s | `[263, 298)` | 0.47–0.98 | Final phrase timing |
| 2 | Tambora | 11.84–12.78s | `[355, 383)` | 0.60 | Heard as `tamburah` |
| 2 | 1815 | 13.60–15.86s | `[408, 476)` | 0.54 | Date pronunciation needs ear-check |
| 2 | 10 April | 17.78–18.96s | `[533, 569)` | 0.64 | Low-confidence date spelling |
| 3 | VEI 7 | 24.28–26.14s | `[728, 784)` | 0.45 | Verify before precise graphic timing |
| 3 | aliran piroklastik | 30.26–31.72s | `[908, 952)` | 0.58 | `peroklastik` in transcription |
| 4 | 4.300 meter | 37.96–39.56s | `[1139, 1187)` | 0.57 | Normalized from spoken number |
| 4 | kurang dari 3.000 meter | 43.12–44.72s | `[1294, 1342)` | 0.68 | Model omitted the thousands marker |
| 5 | sebelas ribu | 47.22–47.98s | `[1417, 1439)` | 0.73 | — |
| 5 | seratus ribu | 53.52–55.08s | `[1606, 1652)` | 0.83 | — |
| 6 | belahan Bumi Utara | 58.32–59.66s | `[1750, 1790)` | 0.76 | — |
| 6 | Tahun Tanpa Musim Panas | 60.32–65.54s | `[1810, 1966)` | 0.55 | Year transcription was uncertain |
| 7 | dampak global | 72.06–73.12s | `[2162, 2194)` | 0.70 | `global` heard as `lobal` |
| 7 | Sumbawa | 73.12–74.56s | `[2194, 2237)` | 0.55 | Heard as `sungbahwa` |
| 7 | kehidupan manusia | 77.94–79.12s | `[2338, 2374)` | 0.95 | — |

## Pauses and tail

- `9.92–10.76s` — pause between Beats 1 and 2
- `33.90–34.76s` — pause between Beats 3 and 4
- `55.08–56.04s` — pause between Beats 5 and 6
- `68.32–69.44s` — pause between Beats 6 and 7
- `79.96–80.1175s` — final audio tail

A larger Whisper model produced repeated words after the actual audio duration;
those hallucinated segments were excluded from this manifest.

## Mismatch warnings

1. **Duration warning:** the audio is 80.1175 seconds, outside the approved
   45–60 second estimate.
2. **Recognition warning:** the audio is semantically aligned to all seven beats,
   but the small model is uncertain about proper names, dates, VEI terminology,
   and large numbers. Check these anchor moments by ear before animating exact
   number or text hits.
3. **No confirmed content mismatch:** the valid audio contains the seven
   approved beats through the closing sentence. No additional beat was accepted.

## Recommended next decision

Choose one of these before storyboarding:

- Keep the 80.12-second recording and use this manifest as the timing source.
- Re-record or edit the voiceover to fit the original 45–60 second target, then
  regenerate this manifest.

Do not proceed with guessed 45–60 second scene durations while using the current
MP3.
