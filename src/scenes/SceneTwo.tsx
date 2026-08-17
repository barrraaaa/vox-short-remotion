import { AbsoluteFill } from "remotion";
import { AnimatedText } from "../scene/AnimatedText";
import { Asset } from "../scene/Asset";
import { Scene } from "../scene/Scene";
import { Bar, Circle, Ring } from "../scene/elements";

export type SceneTwoProps = {
  headline?: string;
  accentColor?: string;
};

export const SceneTwo: React.FC<SceneTwoProps> = ({
  headline = "Same pattern, new scene",
  accentColor = "#22d3a7",
}) => {
  return (
    <Scene
      backgroundColor="#071112"
      // ── Locked background. ────────────────────────────────────────────────
      background={
        <AbsoluteFill
          style={{
            background:
              "radial-gradient(circle at 50% 120%, #123b38 0%, #071112 70%)",
          }}
        />
      }
      // ── Midground. ────────────────────────────────────────────────────────
      midground={
        <>
          <Asset
            x={-620}
            y={120}
            rotation={-15}
            enter={{ from: "left", distance: 260, durationInFrames: 40 }}
          >
            <Ring size={300} color="rgba(34, 211, 167, 0.18)" thickness={3} />
          </Asset>
          <Asset
            x={640}
            y={-180}
            enter={{ from: "scale", delayInFrames: 8, damping: 140 }}
          >
            <Circle size={260} color="rgba(34, 211, 167, 0.12)" />
          </Asset>
        </>
      }
      // ── Foreground. ────────────────────────────────────────────────────────
      foreground={
        <Asset
          x={0}
          y={360}
          enter={{ from: "bottom", distance: 120, delayInFrames: 24 }}
        >
          <Bar width={300} height={8} color={accentColor} radius={8} />
        </Asset>
      }
    >
      {/* ── Content / text layer. ─────────────────────────────────────────── */}
      <Asset x={0} y={0}>
        <AnimatedText
          text={headline}
          fontSize={88}
          color="#eafffa"
          byLetter
          letterGapInFrames={2}
          enterFrom="top"
        />
      </Asset>
    </Scene>
  );
};
