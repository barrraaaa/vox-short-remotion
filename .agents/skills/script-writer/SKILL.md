---
name: script-writer
description: "Creates production-ready narration scripts from a topic before voiceover recording. Defines the story angle, audience, format, runtime target, beat IDs, spoken copy, and emotional progression without inventing frame-accurate timing. Use when starting a new video from a topic or concept."
---

# Script Writer

Create the narration script that starts the video-production pipeline. Write for
the ear, not the page: every beat should communicate one clear idea and be
comfortable to speak aloud.

## Inputs

- Topic or question
- Audience and intended platform, when known
- Output language, such as `English` or `Indonesian`
- BCP-47 locale, such as `en-US` or `id-ID`
- Desired format: landscape `1920x1080` or portrait `1080x1920`
- Target duration, if known
- Tone, point of view, and editorial constraints
- Required facts, names, products, or calls to action

Language and locale are required. Do not infer the video language from the
language of the user's message or from the topic. If they are missing, ask for
them before writing the script.

If format or duration is missing, choose sensible defaults and state them:
`1920x1080`, `30fps`, and a 30–60 second documentary/explainer script unless
the topic clearly targets short-form social video, in which case use
`1080x1920`.

## Responsibilities

- Establish one clear angle, promise, or argument.
- Structure the narration with a strong opening, progressive development, and
  memorable ending.
- Divide the script into stable numbered beats. Beat IDs must not change when
  the same script is later recorded.
- Keep each beat focused on one visualizable idea.
- Write spoken copy that sounds natural in the requested language, not as a
  literal translation from another language.
- Identify emphasis words and likely editorial anchors without assigning frames.
- Keep source/topic language, output language, voiceover language, and on-screen
  language distinct when they differ.
- Estimate duration from word count only as a planning estimate.
- Flag facts that need verification instead of presenting uncertainty as fact.

## Do not do

- Do not produce Remotion code.
- Do not design detailed layers, asset prompts, or transitions; the storyboard
  planner owns those decisions.
- Do not invent MP3 timings. Actual scene timing comes from the recorded VO.
- Do not silently rewrite the script after the user has approved it. If a
  revision is needed, increment the script version.

## Output contract

Produce both a human-readable `script.md` and a machine-readable
`script.json` when file output is requested.

### `script.md`

```markdown
# [Video title]

**Script version:** 1
**Topic:** [topic]
**Source/topic language:** [language]
**Output language:** [language]
**Locale:** [BCP-47 locale, e.g. `id-ID`]
**Voiceover language:** [language]
**On-screen language:** [language]
**Audience:** [audience]
**Format:** [landscape `1920x1080` | portrait `1080x1920`]
**FPS:** 30
**Target duration:** [estimate or `unspecified`]
**Tone:** [tone]

## Editorial premise
[One or two sentences describing the angle.]

## Beat map

| Beat | Purpose | Spoken copy | Emphasis / anchor words |
| ---- | ------- | ----------- | ----------------------- |
| 1 | [purpose] | [exact copy] | [words] |
| 2 | [purpose] | [exact copy] | [words] |

## Narration

### Beat 1 — [short name]
[Exact spoken copy.]

### Beat 2 — [short name]
[Exact spoken copy.]
```

### `script.json`

```json
{
  "version": 1,
  "title": "...",
  "sourceLanguage": "id",
  "language": "Indonesian",
  "locale": "id-ID",
  "voiceoverLanguage": "Indonesian",
  "onScreenLanguage": "Indonesian",
  "format": { "width": 1920, "height": 1080, "fps": 30 },
  "targetDurationSeconds": null,
  "beats": [
    {
      "id": 1,
      "name": "...",
      "purpose": "...",
      "spokenText": "...",
      "anchorWords": ["..."],
      "estimatedDurationSeconds": 3.2
    }
  ]
}
```

## Handoff rules

- The user may edit the script before recording. The voiceover analyzer must
  receive the final approved `script.json`, not an earlier draft.
- The user should record the beats in order and avoid changing their wording
  without updating the script version.
- If the source topic is in one language but the output is another, preserve
  both metadata fields and write natural copy in the requested output language.
- The user should confirm the locale before recording so pronunciation,
  numbers, dates, currency, and names are appropriate.
- A beat can later be grouped with another beat into one visual scene, but the
  original beat IDs remain stable.
- After recording, pass the final script and MP3 to `voiceover-timing`.
