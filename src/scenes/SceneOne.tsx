import { AbsoluteFill } from "remotion";
import { AnimatedText } from "../scene/AnimatedText";
import { Asset } from "../scene/Asset";
import { Scene } from "../scene/Scene";
import { Bar, Circle, Logo, Ring } from "../scene/elements";

export type SceneOneProps = {
  headline?: string;
  subheadline?: string;
  accentColor?: string;
};

// Static ("locked") decoration: never animates.
const DOTS: { x: number; y: number; s: number }[] = [
  { x: 120, y: 140, s: 6 },
  { x: 300, y: 420, s: 4 },
  { x: 640, y: 90, s: 8 },
  { x: 980, y: 300, s: 5 },
  { x: 1300, y: 180, s: 6 },
  { x: 1640, y: 520, s: 4 },
  { x: 1760, y: 240, s: 7 },
  { x: 480, y: 760, s: 5 },
  { x: 1160, y: 820, s: 6 },
  { x: 1520, y: 900, s: 4 },
];

export const SceneOne: React.FC<SceneOneProps> = ({
  headline = "Build scenes, not slides",
  subheadline = "A reusable Remotion scene pattern",
  accentColor = "#7c5cff",
}) => {
  return (
    <Scene
      backgroundColor="#0b0b14"
      // ── Locked background: static gradient + dots, no animation. ──────────
      background={
        <AbsoluteFill
          style={{
            background:
              "linear-gradient(160deg, #1a1333 0%, #0b0b14 55%, #14101f 100%)",
          }}
        >
          {DOTS.map((dot, i) => (
            <div
              key={i}
              style={{
                position: "absolute",
                left: dot.x,
                top: dot.y,
                width: dot.s,
                height: dot.s,
                borderRadius: "50%",
                backgroundColor: "rgba(255, 255, 255, 0.06)",
              }}
            />
          ))}
        </AbsoluteFill>
      }
      // ── Midground: soft shapes behind the text. ────────────────────────────
      midground={
        <>
          <Asset
            x={-540}
            y={-200}
            scale={1.6}
            enter={{ from: "scale", durationInFrames: 45, damping: 160 }}
          >
            <Circle size={420} color="rgba(124, 92, 255, 0.16)" />
          </Asset>
          <Asset
            x={600}
            y={280}
            enter={{ from: "bottom", distance: 200, delayInFrames: 6 }}
          >
            <Ring size={360} color="rgba(255, 255, 255, 0.08)" thickness={2} />
          </Asset>
        </>
      }
      // ── Foreground: props in front of the text. ────────────────────────────
      foreground={
        <>
          <Asset x={0} y={380} enter={{ from: "fade", delayInFrames: 30 }}>
            <Bar width={520} height={6} color={accentColor} />
          </Asset>
          <Asset x={0} y={-360} scale={0.7} enter={{ from: "scale", delayInFrames: 20 }}>
            <Logo size={72} color={accentColor} />
          </Asset>
        </>
      }
    >
      {/* ── Content / text layer. ─────────────────────────────────────────── */}
      <Asset x={0} y={-40}>
        <AnimatedText
          text={headline}
          fontSize={96}
          color="#f4f2ff"
          wordGapInFrames={5}
        />
      </Asset>
      <Asset x={0} y={90} enter={{ from: "fade", delayInFrames: 18 }}>
        <AnimatedText
          text={subheadline}
          fontSize={36}
          color="#a9a3c9"
          fontWeight={500}
          wordGapInFrames={3}
          delayInFrames={18}
        />
      </Asset>
    </Scene>
  );
};
