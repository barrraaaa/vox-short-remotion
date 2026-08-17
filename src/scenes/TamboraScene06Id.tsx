import { staticFile } from "remotion";
import { interpolate, useCurrentFrame } from "remotion";
import { AnimatedText } from "../scene/AnimatedText";
import { Asset } from "../scene/Asset";
import { AshPlume } from "../scene/AshPlume";
import { Image } from "../scene/media";
import { Scene } from "../scene/Scene";
import { Vignette } from "../scene/tambora/treatments";
import { FONT_BODY, FONT_DISPLAY, PALETTE, TEXT_COLUMN } from "../scene/tambora/theme";

export type TamboraScene06IdProps = {
  locale?: string;
  language?: string;
  copyLabel?: string;
  copyClimate?: string;
  globeX?: number;
  globeY?: number;
  globeScale?: number;
  globeOpacity?: number;
  ashY?: number;
  ashOpacity?: number;
  calendarY?: number;
  climateTextY?: number;
  globeParallax?: number;
  ashParallax?: number;
  calendarParallax?: number;
  tempLineParallax?: number;
  labelParallax?: number;
  climateParallax?: number;
  tempLineY?: number;
  tempLineStartFrame?: number;
  backgroundZ?: number;
  midgroundZ?: number;
  textZ?: number;
  foregroundZ?: number;
};

/** Northern Hemisphere highlight arc drawn on the spoken anchor, 70–110f. */
const HemisphereArc: React.FC<{ startFrame?: number; durationInFrames?: number }> = ({
  startFrame = 70,
  durationInFrames = 40,
}) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [startFrame, startFrame + durationInFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const r = 300;
  const cx = 450;
  const cy = 450;
  const circumference = Math.PI * r; // top half
  return (
    <svg width={900} height={900} viewBox="0 0 900 900" style={{ position: "absolute", left: 0, top: 0 }}>
      <path
        d={`M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`}
        fill="none"
        stroke={PALETTE.cold}
        strokeWidth={6}
        strokeDasharray={circumference}
        strokeDashoffset={circumference * (1 - p)}
        strokeLinecap="round"
        opacity={0.9}
      />
      <ellipse
        cx={cx}
        cy={cy - r * 0.5}
        rx={r * 0.9}
        ry={r * 0.5}
        fill={PALETTE.cold}
        opacity={0.06 * p}
      />
    </svg>
  );
};

/** Thin cold-blue temperature line drawing 280–350f. */
const TemperatureLine: React.FC<{ startFrame?: number; durationInFrames?: number }> = ({
  startFrame = 280,
  durationInFrames = 70,
}) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [startFrame, startFrame + durationInFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <svg width={760} height={140} viewBox="-380 -70 760 140">
      <line
        x1={-340}
        y1={0}
        x2={340}
        y2={0}
        stroke={PALETTE.cold}
        strokeWidth={4}
        strokeLinecap="round"
        strokeDasharray={680}
        strokeDashoffset={680 * (1 - p)}
      />
      {Array.from({ length: 9 }).map((_, i) => {
        const x = -320 + i * 80;
        const shown = x <= -320 + 640 * p;
        return shown ? (
          <line key={i} x1={x} y1={-12} x2={x} y2={12} stroke={PALETTE.cold} strokeWidth={3} />
        ) : null;
      })}
      <circle cx={-340 + 680 * p} cy={0} r={9} fill={PALETTE.cold} opacity={p} />
    </svg>
  );
};

export const TamboraScene06Id: React.FC<TamboraScene06IdProps> = ({
  locale = "id-ID",
  language = "Indonesian",
  copyLabel = "BELAHAN BUMI UTARA",
  copyClimate = "TAHUN TANPA MUSIM PANAS",
  globeX = 0,
  globeY = -50,
  globeScale = 0.94,
  globeOpacity = 0.94,
  ashY = -260,
  ashOpacity = 0.34,
  calendarY = 420,
  climateTextY = 700,
  globeParallax = 0.45,
  ashParallax = 0.7,
  calendarParallax = 0.95,
  tempLineParallax = 1.0,
  labelParallax = 0.3,
  climateParallax = 0.4,
  tempLineY = 590,
  tempLineStartFrame = 280,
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
          src={staticFile("assets/tambora/tambora-background-cooling.png")}
          width={1080}
          height={1920}
        />
      }
      midground={
        <>
          {/* Globe scales in over 80f. */}
          <Asset
            x={globeX}
            y={globeY}
            scale={globeScale}
            opacity={globeOpacity}
            parallax={globeParallax}
            enter={{ from: "scale", durationInFrames: 80, delayInFrames: 0 }}
          >
            <div style={{ position: "relative", width: 900, height: 900 }}>
              <Image
                src={staticFile("assets/tambora/cooling-globe.png")}
                width={900}
                height={900}
              />
              <HemisphereArc startFrame={70} durationInFrames={40} />
            </div>
          </Asset>
          {/* Atmospheric ash band (code-generated) drifts around the globe. */}
          <Asset
            x={0}
            y={ashY}
            opacity={ashOpacity}
            parallax={ashParallax}
            enter={{ from: "fade", durationInFrames: 70, delayInFrames: 72 }}
          >
            <AshPlume
              src={staticFile("assets/tambora/ash-atmosphere-still.png")}
              width={1080}
              height={820}
              layers={2}
              particleDensity={0.3}
              particleColor={PALETTE.cold}
              particleOpacity={0.4}
              boilStrength={0.7}
              blendMode="screen"
            />
          </Asset>
        </>
      }
      foreground={
        <>
          {/* 1816 calendar card drops from the top 220–268f. */}
          <Asset
            x={0}
            y={calendarY}
            scale={0.82}
            rotation={3}
            opacity={0.98}
            parallax={calendarParallax}
            enter={{ from: "top", distance: 180, durationInFrames: 48, delayInFrames: 220 }}
          >
            <Image
              src={staticFile("assets/tambora/calendar-1816.png")}
              width={760}
              height={520}
            />
          </Asset>
          {/* Cold-blue temperature line draws 280–350f. */}
          <Asset x={0} y={tempLineY} parallax={tempLineParallax} enter={{ from: "none" }}>
            <TemperatureLine startFrame={tempLineStartFrame} durationInFrames={70} />
          </Asset>
          <Vignette intensity={0.85} />
        </>
      }
    >
      {/* First label fades on the "belahan Bumi Utara" anchor (69–109f). */}
      <Asset x={0} y={-420} parallax={labelParallax} enter={{ from: "fade", durationInFrames: 40, delayInFrames: 69 }}>
        <AnimatedText
          text={copyLabel}
          fontSize={50}
          color={PALETTE.magma}
          fontWeight={600}
          fontFamily={FONT_BODY}
          letterSpacing={6}
          wordGapInFrames={4}
        />
      </Asset>
      {/* Climate headline blocks in with a 2f letter stagger (130–285f). */}
      <Asset x={0} y={climateTextY} scale={0.82} parallax={climateParallax}>
        <AnimatedText
          text={copyClimate}
          fontSize={70}
          color={PALETTE.ash}
          fontWeight={400}
          fontFamily={FONT_DISPLAY}
          maxWidth={TEXT_COLUMN}
          lineHeight={1.18}
          letterSpacing={2}
          byLetter
          letterGapInFrames={2}
          enterFrom="fade"
          durationInFrames={150}
          delayInFrames={130}
        />
      </Asset>
    </Scene>
  );
};
