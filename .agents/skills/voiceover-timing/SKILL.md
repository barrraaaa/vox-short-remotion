---
name: voiceover-timing
description: "Analyzes a manually prepared voiceover MP3 against the approved script and produces exact duration, transcript alignment, beat timing, frame ranges, spoken anchors, and mismatch warnings for storyboard and Remotion agents. Use after the voiceover is recorded and before visual storyboarding or scene coding."
---

# Voiceover Timing Analyzer

The recorded voiceover is the source of truth for timing. Analyze the actual
MP3 and align it to the approved script; never derive scene timing from word
count or a target duration once audio exists.

## Inputs

- The final approved `script.json` and/or `script.md`
- The voiceover MP3 path inside the project or an explicitly supplied file
- Explicit output language and BCP-47 locale, such as `Indonesian` / `id-ID`
- Explicit transcription language code, such as `id` or `en`
- Composition FPS, default `30`
- Optional target format and desired silence handling

Language, locale, transcription language, script version, and audio file must
be recorded in the output. Do not infer the language from the chat, filename,
or topic. If language or locale is missing, ask for it before analysis. If the
recording does not match the script, preserve what was spoken, report the
mismatch, and do not silently rewrite either input.

## Analysis procedure

1. Verify the audio file exists and inspect its duration, sample rate, channels,
   and any obvious encoding issue.
2. Set the transcription language explicitly from the manifest; do not rely on
   automatic language detection when an explicit language was supplied.
3. Transcribe or align the audio against the approved script using the
   transcription/alignment capability available in the environment.
4. Capture sentence/beat timestamps and word-level timestamps when available.
5. Use pauses and speech boundaries as evidence, but prefer aligned words over
   silence-only detection.
6. Convert seconds to frames with the declared FPS. Use half-open ranges:
   `startFrame` is inclusive and `endFrame` is exclusive.
7. Identify editorial anchors: words on which counters land, headlines appear,
   impacts occur, or a beat should hold.
8. Report confidence and unresolved regions. If no transcription capability is
   available, ask for a transcript with timestamps rather than inventing frame
   ranges.
9. Flag mixed-language passages, pronunciation uncertainty, and locale-sensitive
   numbers, dates, currency, or proper names.
10. Do not decide the visual layers or scene design. That belongs to the
   storyboard motion planner.

## Output contract

Produce both `voiceover-timing.md` and `voiceover-timing.json` when file output
is requested.

### JSON manifest

```json
{
  "manifestVersion": 1,
  "scriptVersion": 1,
  "language": "Indonesian",
  "locale": "id-ID",
  "transcriptionLanguage": "id",
  "audio": {
    "src": "public/audio/voiceover.mp3",
    "durationSeconds": 47.3,
    "durationInFrames": 1419,
    "fps": 30,
    "sampleRate": 44100,
    "channels": 2
  },
  "transcript": "The complete spoken transcript.",
  "beats": [
    {
      "id": 1,
      "scriptText": "The exact approved line.",
      "spokenText": "The exact words detected in the recording.",
      "startSeconds": 0,
      "endSeconds": 3.35,
      "startFrame": 0,
      "endFrame": 101,
      "anchorWords": [
        {
          "text": "deal",
          "startSeconds": 2.9,
          "startFrame": 87,
          "confidence": 0.98
        }
      ],
      "confidence": 0.96,
      "notes": []
    }
  ],
  "gaps": [],
  "mismatches": [],
  "warnings": []
}
```

Use one consistent frame convention throughout. When rounding causes adjacent
ranges to touch, ensure there are no gaps or accidental overlaps unless the
manifest explicitly represents an intentional pause.

### Markdown report

Include:

- Audio metadata and total duration
- Script/audio version information
- Full transcript
- Beat timing table with seconds and frames
- Word-level anchor table for important phrases
- Pauses, gaps, and confidence notes
- Script-versus-recording mismatches
- Recommended scene grouping candidates, clearly marked as recommendations
  rather than timing facts

## Validation rules

- `durationInFrames` must equal the rounded composition duration at the declared
  FPS.
- Manifest language, locale, and transcription language must match the approved
  script and intended recording.
- Beat IDs must match the approved script IDs.
- `startFrame < endFrame` for every beat.
- Beat ranges must be ordered and explain any intentional gaps.
- Anchor frames must fall inside their beat range.
- The last beat must not silently exceed the audio duration.
- A mismatch must be surfaced before downstream storyboarding.

## Handoff

Pass the manifest to `storyboard-script` for visual planning. The storyboard
planner may group adjacent beats into one dedicated scene, but must preserve
all beat IDs, source frame ranges, spoken anchors, language, and locale.

Pass the same manifest to `storyboard-to-remotion` and `remotion-assembly`.
Those agents use it to set composition durations, internal animation frames,
audio placement, and master timeline math.
