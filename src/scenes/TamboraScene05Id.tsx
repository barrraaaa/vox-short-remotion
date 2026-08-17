import { staticFile } from "remotion";
import { interpolate, useCurrentFrame } from "remotion";
import { AnimatedText } from "../scene/AnimatedText";
import { Asset } from "../scene/Asset";
import { Image } from "../scene/media";
import { Scene } from "../scene/Scene";
import { Counter, Vignette } from "../scene/tambora/treatments";
import { FONT_BODY, FONT_DISPLAY, PALETTE, TEXT_COLUMN } from "../scene/tambora/theme";

export type TamboraScene05IdProps = {
  locale?: string;
  language?: string;
  copyTotal?: string;
  settlementX?: number;
  settlementY?: number;
  settlementScale?: number;
  settlementOpacity?: number;
  counterY?: number;
  totalY?: number;
  settlementParallax?: number;
  rowsParallax?: number;
  dotsParallax?: number;
  counterParallax?: number;
  totalParallax?: number;
  lineParallax?: number;
  stripParallax?: number;
  stripY?: number;
  dotsStartFrame?: number;
  vignetteStartFrame?: number;
  backgroundZ?: number;
  midgroundZ?: number;
  textZ?: number;
  foregroundZ?: number;
};

/** Empty crop rows that extend across the lower midground, 110–210f. */
const EmptyCropRows: React.FC<{ startFrame?: number; durationInFrames?: number }> = ({
  startFrame = 110,
  durationInFrames = 100,
}) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [startFrame, startFrame + durationInFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const rows = Array.from({ length: 11 });
  return (
    <svg width={900} height={500} viewBox="-450 -250 900 500" style={{ opacity: 0.48 }}>
      {rows.map((_, i) => {
        const y = -230 + i * 46;
        const shown = Math.max(0, Math.min(1, p * 1.3 - i * 0.09));
        return (
          <line
            key={i}
            x1={-400}
            y1={y}
            x2={400}
            y2={y}
            stroke={PALETTE.ash}
            strokeWidth={3}
            strokeLinecap="round"
            strokeDasharray={820}
            strokeDashoffset={820 * (1 - shown)}
            opacity={shown}
          />
        );
      })}
    </svg>
  );
};

/** Thin red mortality line drawing 65–110f. */
const MortalityLine: React.FC<{ startFrame?: number; durationInFrames?: number }> = ({
  startFrame = 65,
  durationInFrames = 45,
}) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [startFrame, startFrame + durationInFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <svg width={700} height={120} viewBox="-350 -60 700 120">
      <line
        x1={-320}
        y1={20}
        x2={320}
        y2={-10}
        stroke={PALETTE.magma}
        strokeWidth={5}
        strokeLinecap="round"
        strokeDasharray={660}
        strokeDashoffset={660 * (1 - p)}
      />
    </svg>
  );
};

/** Distressed ration-card strip sliding up from the bottom, 190–250f. */
const RationStrip: React.FC<{ startFrame?: number; durationInFrames?: number }> = ({
  startFrame = 190,
  durationInFrames = 60,
}) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [startFrame, startFrame + durationInFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const rise = (1 - p) * 220;
  return (
    <div
      style={{
        width: 760,
        height: 110,
        transform: `translateY(${rise}px) rotate(-1.5deg)`,
        background: "rgba(215, 209, 197, 0.07)",
        border: `2px dashed rgba(215, 209, 197, 0.35)`,
        borderRadius: 8,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        opacity: p,
      }}
    >
      <span
        style={{
          color: PALETTE.ash,
          fontFamily: FONT_BODY,
          fontSize: 26,
          fontWeight: 600,
          letterSpacing: 8,
          opacity: 0.6,
        }}
      >
        RANSUM PANGAN
      </span>
    </div>
  );
};

/** Population dots that expand outward from the settlement, 245–310f. */
const ExpandingDots: React.FC<{ startFrame?: number; durationInFrames?: number }> = ({
  startFrame = 245,
  durationInFrames = 65,
}) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [startFrame, startFrame + durationInFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <svg width={900} height={500} viewBox="-450 -250 900 500" style={{ opacity: 0.55 }}>
      {Array.from({ length: 14 }).map((_, i) => {
        const angle = (i / 14) * Math.PI * 2;
        const dist = 60 + p * (120 + (i % 3) * 40);
        const x = Math.cos(angle) * dist;
        const y = Math.sin(angle) * dist * 0.6;
        return (
          <circle
            key={i}
            cx={x}
            cy={y}
            r={7 + (i % 2) * 5}
            fill={PALETTE.sulfur}
            opacity={(1 - p) * 0.8 + 0.2}
          />
        );
      })}
    </svg>
  );
};

export const TamboraScene05Id: React.FC<TamboraScene05IdProps> = ({
  locale = "id-ID",
  language = "Indonesian",
  copyTotal = "LEBIH DARI 100.000",
  settlementX = 0,
  settlementY = 300,
  settlementScale = 0.9,
  settlementOpacity = 0.72,
  counterY = -170,
  totalY = 70,
  settlementParallax = 0.5,
  rowsParallax = 0.6,
  dotsParallax = 0.65,
  counterParallax = 0.3,
  totalParallax = 0.4,
  lineParallax = 0.7,
  stripParallax = 0.85,
  stripY = 640,
  dotsStartFrame = 245,
  vignetteStartFrame = 290,
  backgroundZ = 0,
  midgroundZ = 1,
  textZ = 2,
  foregroundZ = 3,
}) => {
  void locale;
  void language;
  return (
    <Scene
      backgroundColor={PALETTE.obsidian}
      backgroundZ={backgroundZ}
      midgroundZ={midgroundZ}
      textZ={textZ}
      foregroundZ={foregroundZ}
      background={
        <Image
          src={staticFile("assets/tambora/tambora-background-human-cost.png")}
          width={1080}
          height={1920}
        />
      }
      midground={
        <>
          {/* Settlement silhouette fades in 0–60f. */}
          <Asset
            x={settlementX}
            y={settlementY}
            scale={settlementScale}
            opacity={settlementOpacity}
            parallax={settlementParallax}
            enter={{ from: "fade", durationInFrames: 60, delayInFrames: 0 }}
          >
            <Image
              src={staticFile("assets/tambora/settlement-silhouette.png")}
              width={900}
              height={620}
            />
          </Asset>
          {/* Empty crop rows extend 110–210f. */}
          <Asset
            x={0}
            y={420}
            parallax={rowsParallax}
            enter={{ from: "left", distance: 180, durationInFrames: 72, delayInFrames: 90 }}
          >
            <EmptyCropRows startFrame={110} durationInFrames={100} />
          </Asset>
          {/* Expanding population dots 245–310f. */}
          <Asset x={0} y={300} opacity={0.6} parallax={dotsParallax}>
            <ExpandingDots startFrame={dotsStartFrame} durationInFrames={65} />
          </Asset>
        </>
      }
      foreground={
        <>
          {/* Thin red mortality line draws 65–110f. */}
          <Asset x={0} y={140} parallax={lineParallax} enter={{ from: "none" }}>
            <MortalityLine startFrame={65} durationInFrames={45} />
          </Asset>
          {/* Ration strip slides from the bottom 190–250f. */}
          <Asset x={0} y={stripY} parallax={stripParallax} enter={{ from: "none" }}>
            <RationStrip startFrame={190} durationInFrames={60} />
          </Asset>
          {/* Vignette deepens at the hold. */}
          <Vignette intensity={0.95} startFrame={vignetteStartFrame} durationInFrames={49} />
        </>
      }
    >
      {/* 11.000 counter resolves on the spoken anchor (75–97f). */}
      <Asset x={0} y={counterY} parallax={counterParallax} enter={{ from: "scale", durationInFrames: 30, delayInFrames: 75 }}>
        <Counter
          from={0}
          to={11000}
          startFrame={75}
          durationInFrames={22}
          fontSize={185}
          color={PALETTE.sulfur}
          fontFamily={FONT_DISPLAY}
          fontWeight={400}
        />
      </Asset>
      {/* Total counter expands from the first with a scale punch (264f). */}
      <Asset
        x={0}
        y={totalY}
        scale={0.92}
        parallax={totalParallax}
        enter={{ from: "scale", durationInFrames: 42, delayInFrames: 264 }}
      >
        <AnimatedText
          text={copyTotal}
          fontSize={80}
          color={PALETTE.magma}
          fontWeight={400}
          fontFamily={FONT_DISPLAY}
          maxWidth={TEXT_COLUMN}
          letterSpacing={1}
          wordGapInFrames={4}
        />
      </Asset>
    </Scene>
  );
};
