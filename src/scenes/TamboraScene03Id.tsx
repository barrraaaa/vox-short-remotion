import { interpolate, useCurrentFrame } from "remotion";
import { AnimatedText } from "../scene/AnimatedText";
import { Asset } from "../scene/Asset";
import { Scene } from "../scene/Scene";
import { DriftParticles, Vignette } from "../scene/tambora/treatments";
import { FONT_BODY, FONT_DISPLAY, PALETTE } from "../scene/tambora/theme";

export type TamboraScene03IdProps = {
  locale?: string;
  language?: string;
  copyHeadline?: string;
  copyChip?: string;
  scaleX?: number;
  scaleY?: number;
  headlineX?: number;
  headlineY?: number;
  headlineRotation?: number;
  volcanoX?: number;
  volcanoY?: number;
  scaleParallax?: number;
  volcanoParallax?: number;
  flowParallax?: number;
  headlineParallax?: number;
  chipParallax?: number;
  chipX?: number;
  chipY?: number;
  impactStartFrame?: number;
  backgroundZ?: number;
  midgroundZ?: number;
  textZ?: number;
  foregroundZ?: number;
};

/**
 * Code-generated stratovolcano cutaway (820x1000). Strata bands are clipped
 * to the cone; an ash column rises from the crater between 70–170f.
 */
const VolcanoCrossSection: React.FC<{
  startFrame?: number;
  durationInFrames?: number;
  columnStartFrame?: number;
  columnDurationInFrames?: number;
}> = ({
  startFrame = 20,
  durationInFrames = 48,
  columnStartFrame = 70,
  columnDurationInFrames = 100,
}) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [startFrame, startFrame + durationInFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const colP = interpolate(
    frame,
    [columnStartFrame, columnStartFrame + columnDurationInFrames],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  // Entrance: rise from below.
  const rise = (1 - p) * 260;
  const colHeight = 180 + colP * 380;
  return (
    <svg
      width={820}
      height={1000}
      viewBox="0 0 820 1000"
      style={{ transform: `translateY(${rise}px)` }}
    >
      <defs>
        <clipPath id="tambora-cone">
          <path d="M 410 250 L 180 900 L 640 900 Z" />
        </clipPath>
        <linearGradient id="magma-glow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={PALETTE.ember} stopOpacity="0.9" />
          <stop offset="100%" stopColor={PALETTE.magma} stopOpacity="0.15" />
        </linearGradient>
      </defs>
      {/* Strata bands clipped to the cone. */}
      <g clipPath="url(#tambora-cone)">
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <rect
            key={i}
            x={120}
            y={250 + i * 92}
            width={580}
            height={92}
            fill={i % 2 === 0 ? "#262a33" : "#1d2129"}
          />
        ))}
        {/* Magma chamber glow near the base. */}
        <ellipse cx={410} cy={880} rx={150} ry={70} fill="url(#magma-glow)" />
      </g>
      {/* Cone outline. */}
      <path d="M 410 250 L 180 900 L 640 900 Z" fill="none" stroke="#3a3f4c" strokeWidth={4} />
      {/* Crater bowl. */}
      <path d="M 360 260 Q 410 330 460 260" fill="none" stroke={PALETTE.ember} strokeWidth={6} strokeLinecap="round" />
      {/* Rising ash column. */}
      <rect
        x={392}
        y={260 - colHeight}
        width={36}
        height={colHeight}
        rx={18}
        fill={PALETTE.ash}
        opacity={0.35 + colP * 0.3}
      />
      <ellipse
        cx={410}
        cy={260 - colHeight}
        rx={40 + colP * 26}
        ry={26 + colP * 18}
        fill={PALETTE.ash}
        opacity={0.28 * colP}
      />
    </svg>
  );
};

/** Vertical VEI scale with sulfur tick marks revealed 0–80f. */
const VEIScale: React.FC<{ startFrame?: number; durationInFrames?: number }> = ({
  startFrame = 0,
  durationInFrames = 80,
}) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [startFrame, startFrame + durationInFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const levels = [0, 1, 2, 3, 4, 5, 6, 7, 8];
  return (
    <svg width={640} height={980} viewBox="0 0 640 980">
      {levels.map((level, i) => {
        const y = 880 - i * 100;
        const revealed = Math.max(0, Math.min(1, p * 1.4 - i * 0.12));
        const isSeven = level === 7;
        return (
          <g key={level} opacity={revealed}>
            <line
              x1={180}
              y1={y}
              x2={isSeven ? 420 : 360}
              y2={y}
              stroke={isSeven ? PALETTE.magma : PALETTE.sulfur}
              strokeWidth={isSeven ? 10 : 5}
              strokeLinecap="round"
            />
            <text
              x={160}
              y={y + 12}
              textAnchor="end"
              fill={isSeven ? PALETTE.magma : PALETTE.sulfur}
              fontSize={isSeven ? 64 : 44}
              fontFamily={FONT_BODY}
              fontWeight={800}
            >
              {level}
            </text>
          </g>
        );
      })}
      <text
        x={430}
        y={52}
        fill={PALETTE.cold}
        fontFamily={FONT_BODY}
        fontSize={34}
        fontWeight={700}
        letterSpacing={4}
        opacity={p}
      >
        SKALA
      </text>
    </svg>
  );
};

/** Branching pyroclastic-flow paths drawn down the cone, 220–300f. */
const PyroclasticFlows: React.FC<{ startFrame?: number; durationInFrames?: number }> = ({
  startFrame = 220,
  durationInFrames = 80,
}) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [startFrame, startFrame + durationInFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const flows = [
    { d: "M 0 -120 C -20 60, -120 140, -240 300", w: 24, color: PALETTE.magma },
    { d: "M 0 -120 C 10 40, 60 120, 130 260", w: 30, color: PALETTE.ember },
    { d: "M 0 -120 C -2 -20, -4 90, 0 230", w: 18, color: PALETTE.magma },
  ];
  return (
    <svg width={640} height={520} viewBox="-280 -160 560 520">
      {flows.map((flow, i) => (
        <path
          key={i}
          d={flow.d}
          fill="none"
          stroke={flow.color}
          strokeWidth={flow.w}
          strokeLinecap="round"
          strokeDasharray={520}
          strokeDashoffset={520 * (1 - Math.max(0, Math.min(1, p * 1.15 - i * 0.12)))}
          opacity={0.9}
        />
      ))}
    </svg>
  );
};

/** Red impact strokes that flicker for a few frames after the headline lands. */
const ImpactLines: React.FC<{ startFrame?: number; durationInFrames?: number }> = ({
  startFrame = 78,
  durationInFrames = 6,
}) => {
  const frame = useCurrentFrame();
  const local = frame - startFrame;
  const active = local >= 0 && local < durationInFrames;
  if (!active) {
    return null;
  }
  const flicker = Math.sin(local * 2.7) > 0 ? 0.85 : 0.2;
  return (
    <svg width={320} height={240} viewBox="0 0 320 240" style={{ opacity: flicker }}>
      <line x1={40} y1={60} x2={200} y2={140} stroke={PALETTE.magma} strokeWidth={8} strokeLinecap="round" />
      <line x1={80} y1={180} x2={240} y2={100} stroke={PALETTE.ember} strokeWidth={6} strokeLinecap="round" />
    </svg>
  );
};

export const TamboraScene03Id: React.FC<TamboraScene03IdProps> = ({
  locale = "id-ID",
  language = "Indonesian",
  copyHeadline = "VEI 7",
  copyChip = "SKALA LEDAKAN VULKANIK",
  scaleX = 280,
  scaleY = -40,
  headlineX = -230,
  headlineY = -420,
  headlineRotation = -4,
  volcanoX = 0,
  volcanoY = 110,
  scaleParallax = 0.3,
  volcanoParallax = 0.5,
  flowParallax = 0.7,
  headlineParallax = 0.35,
  chipParallax = 0.8,
  chipX = 170,
  chipY = -340,
  impactStartFrame = 78,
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
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(ellipse at 50% 42%, #1a1d26 0%, #11131A 62%, #0b0d12 100%)",
          }}
        />
      }
      midground={
        <>
          {/* VEI scale draws in 0–80f. */}
          <Asset
            x={scaleX}
            y={scaleY}
            scale={0.86}
            opacity={0.82}
            parallax={scaleParallax}
            enter={{ from: "fade", durationInFrames: 60, delayInFrames: 0 }}
          >
            <VEIScale startFrame={0} durationInFrames={80} />
          </Asset>
          {/* Volcano cross-section rises 20–68f. */}
          <Asset
            x={volcanoX}
            y={volcanoY}
            scale={0.9}
            parallax={volcanoParallax}
            enter={{ from: "bottom", distance: 260, durationInFrames: 48, delayInFrames: 20 }}
          >
            <VolcanoCrossSection
              startFrame={20}
              durationInFrames={48}
              columnStartFrame={70}
              columnDurationInFrames={100}
            />
          </Asset>
          {/* Pyroclastic flows race down the cone 220–300f. */}
          <Asset x={0} y={290} parallax={flowParallax} enter={{ from: "none" }}>
            <PyroclasticFlows startFrame={220} durationInFrames={80} />
          </Asset>
        </>
      }
      foreground={
        <>
          {/* Sulfur-gold fact chip enters at 52f with rough marker edges. */}
          <Asset x={chipX} y={chipY} scale={0.92} parallax={chipParallax} enter={{ from: "scale", durationInFrames: 32, delayInFrames: 52 }}>
            <div
              style={{
                padding: "18px 34px",
                border: `3px dashed ${PALETTE.sulfur}`,
                borderRadius: 14,
                background: "rgba(241, 182, 44, 0.08)",
                transform: "rotate(2deg)",
              }}
            >
              <span
                style={{
                  color: PALETTE.sulfur,
                  fontFamily: FONT_BODY,
                  fontSize: 26,
                  fontWeight: 700,
                  letterSpacing: 4,
                }}
              >
                {copyChip}
              </span>
            </div>
          </Asset>
          {/* Red impact strokes flicker after the headline lands. */}
          <Asset x={-230} y={-420}>
            <ImpactLines startFrame={impactStartFrame} durationInFrames={6} />
          </Asset>
          {/* Ash veil fades out during the final pause. */}
          <DriftParticles
            count={12}
            color={PALETTE.ash}
            opacity={0.3}
            minSize={8}
            maxSize={22}
            blur={5}
            yMin={-500}
            yMax={300}
            speed={0.6}
            fadeOutStartFrame={330}
            fadeOutDurationInFrames={28}
          />
          <Vignette intensity={0.9} />
        </>
      }
    >
      {/* VEI 7 slams in on the spoken anchor. */}
      <Asset
        x={headlineX}
        y={headlineY}
        rotation={headlineRotation}
        parallax={headlineParallax}
        enter={{ from: "scale", durationInFrames: 32, delayInFrames: 43, damping: 36, stiffness: 180 }}
      >
        <AnimatedText
          text={copyHeadline}
          fontSize={185}
          color={PALETTE.sulfur}
          fontWeight={400}
          fontFamily={FONT_DISPLAY}
          letterSpacing={2}
          wordGapInFrames={3}
        />
      </Asset>
    </Scene>
  );
};
