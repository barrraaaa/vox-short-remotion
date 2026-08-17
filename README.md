# Remotion video pipeline

This repository contains a reusable Remotion scene system and a set of agent
skills for producing voiceover-synced videos in English, Indonesian, or another
explicitly selected language.

The pipeline is:

```text
Topic
  ↓
script-writer
  ↓
Approved script
  ↓
Manually recorded voiceover
  ↓
voiceover-timing
  ↓
Timed storyboard and motion plan
  ↓
storyboard-script
  ↓
Asset generation prompts
  ↓
asset-prompt-writer
  ↓
Generate or collect assets
  ↓
Remotion scene code
  ↓
storyboard-to-remotion
  ↓
Master timeline and audio assembly
  ↓
remotion-assembly
  ↓
Remotion Studio dashboard tuning
  ↓
remotion-qa
  ↓
Final render
```

The core rule is:

> The script defines the story, the recorded voiceover defines the timing, the
> storyboard defines the visuals, and Remotion renders the result.

## Prerequisites

- Node.js and npm
- A manually prepared voiceover MP3
- An approved script before voiceover analysis
- Any image, video, texture, or audio assets used by the storyboard
- A Remotion-compatible browser environment

Install dependencies:

```bash
npm install
```

Check that the local agent skills are discoverable:

```bash
npx --yes skills list
```

The project currently includes:

| Skill | Purpose |
| --- | --- |
| `script-writer` | Topic → approved narration script |
| `voiceover-timing` | MP3 + script → exact audio and frame timing |
| `storyboard-script` | Script + timing → visual storyboard and motion plan |
| `asset-prompt-writer` | Storyboard → generation-ready asset prompt manifests |
| `storyboard-to-remotion` | Storyboard + assets → dedicated Remotion scene compositions |
| `remotion-assembly` | Scenes → master timeline and audio delivery |
| `remotion-qa` | Final timing, visual, asset, and render validation |

## Language and locale are required

Always specify the video language explicitly. Do not rely on the language used
in the chat or the language of the topic.

Use separate content artifacts and voiceover timing for each language:

```text
content/
└── video-topic/
    ├── shared/
    │   └── visual-system.md
    ├── en-US/
    │   ├── script.json
    │   ├── voiceover-timing.json
    │   └── storyboard.md
    └── id-ID/
        ├── script.json
        ├── voiceover-timing.json
        └── storyboard.md
```

The visual system and Remotion components can be shared, but scripts, spoken
copy, voiceover files, timing manifests, text layout, and final master
compositions should remain language-specific.

Distinguish these values when they differ:

- **Source/topic language:** language of the research or original topic.
- **Output language:** language of the generated narration.
- **Voiceover language:** language spoken in the MP3.
- **On-screen language:** language rendered in the video.
- **Locale:** regional formatting, such as `en-US` or `id-ID`.
- **Transcription language:** language code used to analyze the MP3, such as
  `en` or `id`.

For example:

```text
Output language: Indonesian
Locale: id-ID
Voiceover language: Indonesian
On-screen language: Indonesian
Transcription language: id
```

English and Indonesian both use left-to-right text, but their speech duration,
line lengths, word breaks, numbers, dates, currency, and emphasis can differ.
Never reuse English scene timings for Indonesian.

## Step 1: Generate the script

Load the `script-writer` skill and provide the topic, audience, format, target
duration, and language.

### Indonesian example

```text
Load the script-writer skill.

Create a 45-second portrait documentary video script about the history of
Indonesian batik.

Source/topic language: Indonesian
Output language: Indonesian
Locale: id-ID
Voiceover language: Indonesian
On-screen language: Indonesian
Audience: Indonesian-speaking viewers
Format: portrait 1080x1920
FPS: 30
Tone: cinematic, informative, emotionally engaging

Create stable numbered beat IDs and natural Indonesian narration. Do not write
Remotion code or invent frame-accurate timings.
```

### English example

```text
Load the script-writer skill.

Create a 45-second landscape documentary video script about the history of
Indonesian batik for an international audience.

Source/topic language: Indonesian
Output language: English
Locale: en-US
Voiceover language: English
On-screen language: English
Audience: international English-speaking viewers
Format: landscape 1920x1080
FPS: 30
Tone: cinematic, informative, emotionally engaging

Keep the same stable concept beat IDs that could be used by a localized
Indonesian version. Do not write Remotion code or invent frame-accurate timings.
```

The approved script should produce:

```text
script.md
script.json
```

Do not record the voiceover until the script wording and beat order are
approved. If the script changes after approval, increment its version.

## Step 2: Prepare the voiceover manually

Record or prepare the final voiceover using the approved script. Preserve the
beat order. Place the audio inside `public/`, for example:

```text
public/audio/batik-id.mp3
public/audio/batik-en.mp3
```

Do not assume the target duration is exact. The actual MP3 becomes the timing
source.

## Step 3: Analyze the voiceover timing

Load `voiceover-timing` with the final approved script and the actual MP3.

### Indonesian example

```text
Load the voiceover-timing skill.

Approved script: content/batik/id-ID/script.json
Voiceover MP3: public/audio/batik-id.mp3
Output language: Indonesian
Locale: id-ID
Voiceover language: Indonesian
Transcription language: id
FPS: 30

Align the recording to the approved beat IDs. Produce exact sentence and
word-level timing where available, half-open frame ranges, spoken anchor words,
confidence notes, and script/audio mismatch warnings.
```

### English example

```text
Load the voiceover-timing skill.

Approved script: content/batik/en-US/script.json
Voiceover MP3: public/audio/batik-en.mp3
Output language: English
Locale: en-US
Voiceover language: English
Transcription language: en
FPS: 30

Align the recording to the approved beat IDs. Produce exact sentence and
word-level timing where available, half-open frame ranges, spoken anchor words,
confidence notes, and script/audio mismatch warnings.
```

The timing stage should produce:

```text
voiceover-timing.md
voiceover-timing.json
```

The JSON manifest should include at least:

```json
{
  "manifestVersion": 1,
  "scriptVersion": 1,
  "language": "Indonesian",
  "locale": "id-ID",
  "transcriptionLanguage": "id",
  "audio": {
    "src": "public/audio/batik-id.mp3",
    "durationSeconds": 45.2,
    "durationInFrames": 1356,
    "fps": 30
  },
  "beats": []
}
```

If the recording does not match the script, report the mismatch. Do not
silently rewrite the script or guess the missing timings.

## Step 4: Generate the storyboard and motion plan

Load `storyboard-script` with the approved script and timing manifest.

```text
Load the storyboard-script skill.

Create a timed storyboard for:

Script: content/batik/id-ID/script.json
Voiceover timing: content/batik/id-ID/voiceover-timing.json
Output language: Indonesian
Locale: id-ID
On-screen language: Indonesian
Format: portrait 1080x1920
FPS: 30

Use the timing manifest as authoritative. Create one page per topic/scene.
Lock the visual system first. For every beat include the background, midground,
text, foreground, layer animations, asset prompts, exact transforms, spoken
anchors, and scene transitions.
```

The storyboard must specify:

- Format and safe zones
- Locked visual system
- Exact scene and beat frame ranges
- Events for every beat
- Background, midground, text, and foreground layers
- Asset type, source, dimensions, alpha/keying, crop, trim, and loop behavior
- Language-specific copy and line breaks
- Spoken words that trigger visual events
- Scene transition behavior

Expected output:

```text
storyboard.md
```

## Step 5: Generate the asset prompts

Load `asset-prompt-writer` after the storyboard and before Remotion coding.

```text
Load the asset-prompt-writer skill.

Create generation-ready asset prompts for:

Storyboard: content/tambora/id-ID/storyboard.md
Script: content/tambora/id-ID/script.json
Timing manifest: content/tambora/id-ID/voiceover-timing.json
Output language: Indonesian
Locale: id-ID

Create one manifest entry for every external background, midground, and
foreground asset. Include asset IDs, scene IDs, beat IDs, layers, filenames,
target dimensions, transparent-background or alpha-video requirements, full
prompts, negative prompts, preparation steps, Remotion transforms, and spoken
anchor frames. Mark charts, counters, labels, maps, and text as code-generated
instead of writing image prompts for them.
```

The asset stage should produce:

```text
asset-prompts.md
asset-prompts.json
```

Generate or collect the listed external assets next. Store final local files
under `public/` using the exact manifest filenames. Do not let the Remotion agent
silently substitute missing assets.

## Step 6: Add or generate Remotion scenes

Load `storyboard-to-remotion` with the storyboard, timing manifest, assets, and
existing Remotion project.

```text
Load the storyboard-to-remotion skill.

Implement the storyboard at:
content/batik/id-ID/storyboard.md
using timing data from:
content/batik/id-ID/voiceover-timing.json

Output language: Indonesian
Locale: id-ID
On-screen language: Indonesian

Create one dedicated Remotion composition per topic/scene. Use the existing
Scene, Asset, AnimatedText, Image, and Video components. Keep all localized
copy and tunable transforms prop-driven. Register inline defaultProps so the
scene can be tuned from Remotion Studio. Preserve any existing Studio-saved
props instead of overwriting them.
```

### Scene implementation rules

The layer order is fixed:

```text
Background (locked) → Midground → Text → Foreground
```

Use the existing building blocks:

- `src/scene/Scene.tsx` — four-layer scene skeleton
- `src/scene/Asset.tsx` — position, scale, rotation, opacity, and animation
- `src/scene/AnimatedText.tsx` — word and letter reveals
- `src/scene/elements.tsx` — reusable shapes
- `src/scene/media.tsx` — real images and video footage

Local media belongs in `public/` and should use `staticFile()`:

```tsx
import { staticFile } from "remotion";
import { Image, Video } from "../scene/media";

<Image src={staticFile("assets/subject.png")} width={800} height={800} />
<Video src={staticFile("assets/clip.webm")} width={1920} height={1080} muted loop />
```

For localized outputs, use explicit composition IDs such as:

```text
SceneOneId
MasterVideoId
SceneOneEn
MasterVideoEn
```

The code can remain shared while the props, copy, audio, and timing remain
locale-specific.

## Step 7: Tune scenes in Remotion Studio

Start the dashboard:

```bash
npm run dev
```

Then:

1. Select the dedicated scene composition.
2. Adjust props while scrubbing the timeline.
3. Tune position, scale, rotation, opacity, colors, text, and animation timing.
4. Save props from Remotion Studio.
5. Select the locale-specific master composition.
6. Apply or reproduce the saved scene props in the master props panel.
7. Check the polished scene in context with neighboring scenes.

Keep `defaultProps` as **plain inline object literals** in `src/Composition.tsx`
— no spreads or references to module constants, which break Studio's "save
props" extraction. The project includes `.prettierrc` so Studio can format saved
prop changes.

For typed, clamped, drag-to-change controls (and color pickers), register a Zod
`schema` on each scene composition:

```tsx
<Composition id="SceneOneId" component={SceneOneId} schema={SceneOneIdSchema} … />
```

Reuse the field helpers in `src/scene/<topic>/schema.ts` (`positionField`,
`sizeField`, `scaleField`, `frameField`, `colorField`, `unitField`,
`layerZFields`, `FILM_SCHEMA`, …). `zod` and `@remotion/zod-types` are project
dependencies.

Remember that a standalone scene composition and the master composition have
separate props. A value saved to `SceneOneId` must also be present in the
corresponding master props for the assembled render.

## Step 8: Assemble the master timeline

Load `remotion-assembly` after the scene compositions are implemented.

```text
Load the remotion-assembly skill.

Assemble the Indonesian video using:

Storyboard: content/batik/id-ID/storyboard.md
Timing manifest: content/batik/id-ID/voiceover-timing.json
Locale: id-ID
Master composition ID: MasterVideoId
Voiceover: public/audio/batik-id.mp3

Preserve all Remotion Studio-saved scene props. Register the scenes in
storyboard order, use the manifest durations, apply the documented transitions,
and keep the voiceover language and scene copy consistent.
```

The assembly stage should verify:

- Scene order
- Scene start/end frames
- Transition overlap
- Master duration
- Locale-specific audio paths
- Baked audio versus separate-stem delivery
- Studio-saved props passed into the master

## Step 9: Run QA

Load `remotion-qa` after dashboard tuning and assembly.

```text
Load the remotion-qa skill.

Validate the Indonesian Remotion video.

Script: content/batik/id-ID/script.json
Timing manifest: content/batik/id-ID/voiceover-timing.json
Storyboard: content/batik/id-ID/storyboard.md
Expected language: Indonesian
Expected locale: id-ID
Expected transcription language: id
Master composition: MasterVideoId

Check composition registration, locale consistency, scene durations, spoken
anchors, text wrapping, safe zones, media transparency, transitions, saved Studio
props, and final render readiness. Do not overwrite intentional dashboard edits.
```

Run the technical checks:

```bash
npx tsc --noEmit
npx eslint src
npx remotion compositions
```

Render representative stills before the full video:

```bash
npx remotion still SceneOneId out/scene-one-id.png --frame=45
npx remotion still MasterVideoId out/master-id-transition.png --frame=130
```

Compositions are registered per topic and locale — for example the Tambora
topic owns `TamboraScene01Id`…`TamboraScene07Id` + `MasterVideoId`, and the
Elon Musk topic owns `ElonMuskScene01Id`…`ElonMuskScene07Id` +
`ElonMuskMasterId`. Run `npx remotion compositions` to list whatever the current
implementation has registered.

## Step 10: Render the full video

List compositions and confirm the exact ID first:

```bash
npx remotion compositions
```

Render a full master composition:

```bash
npx remotion render MasterVideo out/final-video.mp4
```

Render a locale-specific composition when registered:

```bash
npx remotion render MasterVideoId out/batik-id-final.mp4
npx remotion render MasterVideoEn out/batik-en-final.mp4
```

You can also render a scene independently:

```bash
npx remotion render SceneOne out/scene-one.mp4
```

The output files are written to `out/`. Use a separate output filename for each
locale so one render cannot overwrite another.

### Optional clean video with separate audio stems

If the assembly plan specifies separate stems, render the video without baked
audio and deliver the stems beside it:

```text
out/batik-id-video.mp4
public/audio/batik-id.mp3
public/audio/batik-id-music.mp3
public/audio/batik-id-sfx/
```

If audio should be mixed into the final video, configure the master composition
to include the VO, music, and SFX and render the MP4 normally.

## Useful development commands

Start Remotion Studio:

```bash
npm run dev
```

Run lint and TypeScript checks:

```bash
npm run lint
```

Run the checks separately:

```bash
npx tsc --noEmit
npx eslint src
```

List compositions:

```bash
npx remotion compositions
```

Render a still:

```bash
npx remotion still MasterVideo out/master-frame.png --frame=120
```

Create a production bundle:

```bash
npm run build
```

The bundle command prepares the Remotion project; `npx remotion render` creates
the actual video file.

## Project structure

```text
src/
├── scene/
│   ├── Scene.tsx          # Background/midground/text/foreground skeleton
│   ├── Asset.tsx          # Transform and animation wrapper
│   ├── AnimatedText.tsx   # Staggered text animation
│   ├── elements.tsx       # Circle, Ring, Bar, Logo
│   ├── media.tsx          # Image and Video wrappers
│   ├── types.ts           # Shared scene and animation types
│   ├── elon/              # Topic-scoped locked system: theme, filmLook, treatments, schema
│   └── tambora/           # Same shape for a second topic
├── scenes/
│   ├── ElonMuskScene01Id.tsx … ElonMuskScene07Id.tsx   # One file per scene
│   └── TamboraSceneNNId.tsx                             # Second topic's scenes
├── Composition.tsx        # Scene + master registrations
├── ElonMuskMasterId.tsx   # Master timeline (ONE master per topic/locale)
├── MasterVideoId.tsx      # Tambora topic master
└── Root.tsx               # Remotion root

.agents/skills/
├── script-writer/
├── voiceover-timing/
├── storyboard-script/
├── asset-prompt-writer/
├── storyboard-to-remotion/
├── remotion-assembly/
└── remotion-qa/

public/                    # Local images, videos, textures, and audio
reference/                 # Reference packs; excluded from TypeScript builds
out/                       # Rendered stills and videos
```

## Reference packs

The repository contains reference production packs under `reference/`, including
per-scene specifications, prompt sheets, assets, audio examples, and Remotion
patterns. Use them as visual and production references, not as source code to
copy blindly.

Important patterns from the references include:

- Voiceover-driven scene timing
- One dedicated scene composition per topic
- One master timeline per topic/locale (not a shared master)
- Locked shared backgrounds
- Background → midground → foreground compositing
- Figure-first, asset-led scenes (real subject media as the hero; code-generated
  graphics only for charts/counters/labels, capped at 1–2 layers per scene)
- Transparent cut-outs and alpha video (key flat-color clips to true alpha WebM)
- Code-generated charts, counters, headlines, and typewriter text
- Separate voiceover and music stems

## Troubleshooting

### The scene works alone but not in the master

Confirm that the master composition passes the scene's saved props instead of
rendering the scene without props. Also verify that the localized master uses
the matching locale-specific copy and audio.

### The MP3 duration does not match the target duration

Use the actual MP3 duration. Re-run `voiceover-timing`; do not stretch scene
ranges to match the old estimate.

### English text appears in an Indonesian render

Check all of these values:

- `locale`
- `language`
- `onScreenLanguage`
- Composition ID
- Master props
- Audio source
- Storyboard copy

### The dashboard does not save props

Confirm that:

- The composition has inline `defaultProps`.
- `.prettierrc` exists.
- The values being tuned are declared as component props.
- You are saving the intended standalone or master composition.

### Transparent footage has a black background

Verify that the source footage actually contains an alpha channel and that the
scene is using the media wrapper and blend/keying treatment specified by the
storyboard.

## License

Note that for some entities a company license is needed. [Read the terms here](https://github.com/remotion-dev/remotion/blob/main/LICENSE.md).
