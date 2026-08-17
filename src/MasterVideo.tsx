import type { FC, ReactNode } from "react";
import {
  AbsoluteFill,
  interpolate,
  Sequence,
  useCurrentFrame,
} from "remotion";
import { SceneOne, type SceneOneProps } from "./scenes/SceneOne";
import { SceneTwo, type SceneTwoProps } from "./scenes/SceneTwo";

/**
 * Master timeline — assembles every scene into one video, crossfading between
 * them.
 *
 * Scene props are intentionally passed through this composition. Tune a scene
 * in the Remotion Studio props panel, then use the MasterVideo props panel for
 * the final timeline so the polished values are present in the assembled render.
 */

const TRANSITION_IN_FRAMES = 24; // 0.8s crossfade @ 30fps. 0 = hard cuts.

const SCENE_DURATIONS = [150, 120] as const;

export type MasterVideoProps = {
  sceneOneProps?: SceneOneProps;
  sceneTwoProps?: SceneTwoProps;
};

const DEFAULT_SCENE_ONE_PROPS: SceneOneProps = {
  headline: "Build scenes, not slides",
  subheadline: "A reusable Remotion scene pattern",
  accentColor: "#7c5cff",
};

const DEFAULT_SCENE_TWO_PROPS: SceneTwoProps = {
  headline: "Same pattern, new scene",
  accentColor: "#22d3a7",
};

// Start frame of each scene: sum of prior durations minus one overlap per
// preceding boundary.
const START_FRAMES = SCENE_DURATIONS.map((_, i) => {
  const prior = SCENE_DURATIONS.slice(0, i).reduce(
    (sum, duration) => sum + duration,
    0,
  );
  return prior - i * TRANSITION_IN_FRAMES;
});

export const MASTER_DURATION_IN_FRAMES =
  SCENE_DURATIONS.reduce((sum, duration) => sum + duration, 0) -
  (SCENE_DURATIONS.length - 1) * TRANSITION_IN_FRAMES;

const CLAMP = {
  extrapolateLeft: "clamp",
  extrapolateRight: "clamp",
} as const;

const SceneSlot: FC<{
  durationInFrames: number;
  fadeIn: boolean;
  fadeOut: boolean;
  children: ReactNode;
}> = ({ durationInFrames, fadeIn, fadeOut, children }) => {
  const frame = useCurrentFrame();

  const inOpacity = fadeIn
    ? interpolate(frame, [0, TRANSITION_IN_FRAMES], [0, 1], CLAMP)
    : 1;

  const outOpacity = fadeOut
    ? interpolate(
        frame,
        [durationInFrames - TRANSITION_IN_FRAMES, durationInFrames],
        [1, 0],
        CLAMP,
      )
    : 1;

  return (
    <AbsoluteFill style={{ opacity: inOpacity * outOpacity }}>
      {children}
    </AbsoluteFill>
  );
};

export const MasterVideo: FC<MasterVideoProps> = ({
  sceneOneProps = DEFAULT_SCENE_ONE_PROPS,
  sceneTwoProps = DEFAULT_SCENE_TWO_PROPS,
}) => {
  const scenes = [
    {
      render: () => <SceneOne {...sceneOneProps} />,
      durationInFrames: SCENE_DURATIONS[0],
    },
    {
      render: () => <SceneTwo {...sceneTwoProps} />,
      durationInFrames: SCENE_DURATIONS[1],
    },
  ];

  return (
    <>
      <AbsoluteFill>
        {scenes.map(({ render, durationInFrames }, i) => (
          <Sequence
            key={i}
            from={START_FRAMES[i]}
            durationInFrames={durationInFrames}
          >
            <SceneSlot
              durationInFrames={durationInFrames}
              fadeIn={i > 0}
              // `i < scenes.length - 1` crossfades between scenes only. Use `true`
              // instead to also fade the final scene to black at the end.
              fadeOut={i < scenes.length - 1}
            >
              {render()}
            </SceneSlot>
          </Sequence>
        ))}
      </AbsoluteFill>
    </>
  );
};
