import type { FC, ReactNode } from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { ParallaxProvider } from "./scene/parallax";
import { TamboraScene01Id, type TamboraScene01IdProps } from "./scenes/TamboraScene01Id";
import { TamboraScene02Id, type TamboraScene02IdProps } from "./scenes/TamboraScene02Id";
import { TamboraScene03Id, type TamboraScene03IdProps } from "./scenes/TamboraScene03Id";
import { TamboraScene04Id, type TamboraScene04IdProps } from "./scenes/TamboraScene04Id";
import { TamboraScene05Id, type TamboraScene05IdProps } from "./scenes/TamboraScene05Id";
import { TamboraScene06Id, type TamboraScene06IdProps } from "./scenes/TamboraScene06Id";
import { TamboraScene07Id, type TamboraScene07IdProps } from "./scenes/TamboraScene07Id";

/**
 * Master timeline for the Tambora video (locale id-ID, portrait 1080x1920).
 *
 * The storyboard requires hard cuts at every scene boundary — the starter
 * project's 24-frame crossfade is intentionally replaced with `0` overlap so
 * the 80.12-second voiceover stays frame-aligned to the timing manifest.
 *
 * The Indonesian VO is baked into this composition at full volume. Scene
 * props flow through from the Remotion Studio dashboard so polished values
 * survive into the final render.
 */

const SCENE_DURATIONS = [323, 362, 358, 299, 339, 402, 321] as const;

export const MASTER_ID_DURATION_IN_FRAMES = SCENE_DURATIONS.reduce(
  (sum, duration) => sum + duration,
  0,
); // 2404 frames = 80.1175s @ 30fps

export type MasterVideoIdProps = {
  locale?: string;
  language?: string;
  scene01Props?: TamboraScene01IdProps;
  scene02Props?: TamboraScene02IdProps;
  scene03Props?: TamboraScene03IdProps;
  scene04Props?: TamboraScene04IdProps;
  scene05Props?: TamboraScene05IdProps;
  scene06Props?: TamboraScene06IdProps;
  scene07Props?: TamboraScene07IdProps;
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

export const MasterVideoId: FC<MasterVideoIdProps> = ({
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
    { render: () => <TamboraScene01Id {...scene01Props} />, durationInFrames: SCENE_DURATIONS[0] },
    { render: () => <TamboraScene02Id {...scene02Props} />, durationInFrames: SCENE_DURATIONS[1] },
    { render: () => <TamboraScene03Id {...scene03Props} />, durationInFrames: SCENE_DURATIONS[2] },
    { render: () => <TamboraScene04Id {...scene04Props} />, durationInFrames: SCENE_DURATIONS[3] },
    { render: () => <TamboraScene05Id {...scene05Props} />, durationInFrames: SCENE_DURATIONS[4] },
    { render: () => <TamboraScene06Id {...scene06Props} />, durationInFrames: SCENE_DURATIONS[5] },
    { render: () => <TamboraScene07Id {...scene07Props} />, durationInFrames: SCENE_DURATIONS[6] },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: "#11131A" }}>
      {/* Baked Indonesian voiceover — full volume, hard-cut timeline. */}
      <Audio src={staticFile("audio/tambora-id-vo.mp3")} />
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
