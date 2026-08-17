import type { FC, ReactNode } from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { ParallaxProvider } from "./scene/parallax";
import { ElonMuskScene01Id, type ElonMuskScene01IdProps } from "./scenes/ElonMuskScene01Id";
import { ElonMuskScene02Id, type ElonMuskScene02IdProps } from "./scenes/ElonMuskScene02Id";
import { ElonMuskScene03Id, type ElonMuskScene03IdProps } from "./scenes/ElonMuskScene03Id";
import { ElonMuskScene04Id, type ElonMuskScene04IdProps } from "./scenes/ElonMuskScene04Id";
import { ElonMuskScene05Id, type ElonMuskScene05IdProps } from "./scenes/ElonMuskScene05Id";
import { ElonMuskScene06Id, type ElonMuskScene06IdProps } from "./scenes/ElonMuskScene06Id";
import { ElonMuskScene07Id, type ElonMuskScene07IdProps } from "./scenes/ElonMuskScene07Id";

/**
 * Master timeline for "Seberapa Kaya Elon Musk?" (locale id-ID, portrait
 * 1080x1920). The composition id is `ElonMuskMasterId` rather than the
 * storyboard's generic "MasterVideoId" because the Tambora video already owns
 * that id in this project — the timeline math below is identical to the
 * storyboard's handoff spec.
 *
 * The storyboard requires hard cuts at every scene boundary (0-frame overlap)
 * so the 49.24-second voiceover stays frame-aligned to the timing manifest.
 * Scene durations absorb the inter-beat pauses: 154 / 276 / 211 / 204 / 257 /
 * 192 / 183 = 1477 frames.
 *
 * The Indonesian VO is baked into this composition at full volume. Scene
 * props flow through from the Remotion Studio dashboard so polished values
 * survive into the final render.
 */

const SCENE_DURATIONS = [154, 276, 211, 204, 257, 192, 183] as const;

export const ELON_MASTER_ID_DURATION_IN_FRAMES = SCENE_DURATIONS.reduce(
  (sum, duration) => sum + duration,
  0,
); // 1477 frames = 49.240813s @ 30fps

export type ElonMuskMasterIdProps = {
  locale?: string;
  language?: string;
  scene01Props?: ElonMuskScene01IdProps;
  scene02Props?: ElonMuskScene02IdProps;
  scene03Props?: ElonMuskScene03IdProps;
  scene04Props?: ElonMuskScene04IdProps;
  scene05Props?: ElonMuskScene05IdProps;
  scene06Props?: ElonMuskScene06IdProps;
  scene07Props?: ElonMuskScene07IdProps;
};

// Start frame of each scene = cumulative sum of prior durations (hard cuts,
// no overlap).
const START_FRAMES = SCENE_DURATIONS.map((_, i) =>
  SCENE_DURATIONS.slice(0, i).reduce((sum, duration) => sum + duration, 0),
);

type SlotProps = {
  children: ReactNode;
};

const SceneSlot: FC<SlotProps> = ({ children }) => {
  return <AbsoluteFill>{children}</AbsoluteFill>;
};

export const ElonMuskMasterId: FC<ElonMuskMasterIdProps> = ({
  locale = "id-ID",
  language = "Indonesian",
  scene01Props = {},
  scene02Props = {},
  scene03Props = {},
  scene04Props = {},
  scene05Props = {},
  scene06Props = {},
  scene07Props = {},
}) => {
  void locale;
  void language;
  const scenes = [
    { render: () => <ElonMuskScene01Id {...scene01Props} />, durationInFrames: SCENE_DURATIONS[0] },
    { render: () => <ElonMuskScene02Id {...scene02Props} />, durationInFrames: SCENE_DURATIONS[1] },
    { render: () => <ElonMuskScene03Id {...scene03Props} />, durationInFrames: SCENE_DURATIONS[2] },
    { render: () => <ElonMuskScene04Id {...scene04Props} />, durationInFrames: SCENE_DURATIONS[3] },
    { render: () => <ElonMuskScene05Id {...scene05Props} />, durationInFrames: SCENE_DURATIONS[4] },
    { render: () => <ElonMuskScene06Id {...scene06Props} />, durationInFrames: SCENE_DURATIONS[5] },
    { render: () => <ElonMuskScene07Id {...scene07Props} />, durationInFrames: SCENE_DURATIONS[6] },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: "#0a0a0f" }}>
      {/* Baked Indonesian voiceover — full volume, hard-cut timeline. */}
      <Audio src={staticFile("audio/elon-musk-id-vo.mp3")} />
      {scenes.map(({ render, durationInFrames }, i) => (
        <Sequence key={i} from={START_FRAMES[i]} durationInFrames={durationInFrames}>
          {/* Offset parallax by the global start frame so the camera drift
              stays continuous across hard cuts instead of restarting. */}
          <ParallaxProvider offset={START_FRAMES[i]}>
            <SceneSlot>{render()}</SceneSlot>
          </ParallaxProvider>
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
