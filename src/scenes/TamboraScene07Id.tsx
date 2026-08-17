import { staticFile } from "remotion";
import { interpolate, useCurrentFrame } from "remotion";
import { AnimatedText } from "../scene/AnimatedText";
import { Asset } from "../scene/Asset";
import { Image } from "../scene/media";
import { Scene } from "../scene/Scene";
import { EaseScaleImage } from "../scene/tambora/treatments";
import { FONT_BODY, FONT_DISPLAY, PALETTE, TEXT_COLUMN } from "../scene/tambora/theme";

export type TamboraScene07IdProps = {
  locale?: string;
  language?: string;
  copyLocal?: string;
  copyGlobal?: string;
  copyClosingLine1?: string;
  copyClosingLine2?: string;
  mapY?: number;
  mapOpacity?: number;
  localTextY?: number;
  globalTextY?: number;
  closingTextY?: number;
  locatorX?: number;
  locatorY?: number;
  mapParallax?: number;
  arcParallax?: number;
  locatorParallax?: number;
  textParallax?: number;
  veilStartFrame?: number;
  closingFadeStartFrame?: number;
  backgroundZ?: number;
  midgroundZ?: number;
  textZ?: number;
  foregroundZ?: number;
};

/** Pulsing magma-red locator dot over Sumbawa, 111–154f. */
const SumbawaLocator: React.FC<{ startFrame?: number; durationInFrames?: number }> = ({
  startFrame = 111,
  durationInFrames = 43,
}) => {
  const frame = useCurrentFrame();
  const local = frame - startFrame;
  const active = local >= 0 && local < durationInFrames;
  const pulse = active ? 0.5 + 0.5 * Math.sin((local / durationInFrames) * Math.PI * 4) : 0;
  return (
    <div style={{ position: "relative", width: 40, height: 40 }}>
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: 40,
          height: 40,
          borderRadius: "50%",
          background: "rgba(230, 74, 46, 0.25)",
          transform: `scale(${1 + pulse * 1.4})`,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 12,
          top: 12,
          width: 16,
          height: 16,
          borderRadius: "50%",
          backgroundColor: PALETTE.magma,
          boxShadow: `0 0 14px ${PALETTE.magma}`,
        }}
      />
    </div>
  );
};

/** Climate arcs from Sumbawa to the Northern Hemisphere, drawn 150–250f. */
const ClimateArcs: React.FC<{ startFrame?: number; durationInFrames?: number }> = ({
  startFrame = 150,
  durationInFrames = 100,
}) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [startFrame, startFrame + durationInFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const arcs = [
    { d: "M 80 260 C -160 40, -340 -140, -120 -330", color: PALETTE.cold },
    { d: "M 140 280 C -80 20, -240 -160, 40 -340", color: PALETTE.cold },
  ];
  return (
    <svg width={720} height={720} viewBox="-360 -360 720 720" style={{ opacity: 0.65 }}>
      {arcs.map((arc, i) => (
        <path
          key={i}
          d={arc.d}
          fill="none"
          stroke={arc.color}
          strokeWidth={4}
          strokeLinecap="round"
          strokeDasharray={980}
          strokeDashoffset={980 * (1 - Math.max(0, Math.min(1, p * 1.2 - i * 0.15)))}
        />
      ))}
      <circle cx={80} cy={260} r={10} fill={PALETTE.magma} opacity={p} />
    </svg>
  );
};

/** Ash-to-blue atmospheric veil sweeping across, 130–210f. */
const Veil: React.FC<{ startFrame?: number; durationInFrames?: number }> = ({
  startFrame = 130,
  durationInFrames = 80,
}) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [startFrame, startFrame + durationInFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        background:
          "linear-gradient(180deg, rgba(127, 166, 197, 0.18) 0%, rgba(17, 19, 26, 0.35) 55%, rgba(17, 19, 26, 0.65) 100%)",
        opacity: p,
        mixBlendMode: "screen",
      }}
    />
  );
};

export const TamboraScene07Id: React.FC<TamboraScene07IdProps> = ({
  locale = "id-ID",
  language = "Indonesian",
  copyLocal = "BENCANA LOKAL",
  copyGlobal = "DAMPAK GLOBAL",
  copyClosingLine1 = "Di Sumbawa, sebuah gunung runtuh.",
  copyClosingLine2 = "Di dunia, cuaca dan kehidupan manusia ikut berubah.",
  mapY = 0,
  mapOpacity = 0.82,
  localTextY = -400,
  globalTextY = -250,
  closingTextY = 250,
  locatorX = -40,
  locatorY = 150,
  mapParallax = 0.4,
  arcParallax = 0.5,
  locatorParallax = 0.6,
  textParallax = 0.4,
  veilStartFrame = 130,
  closingFadeStartFrame = 299,
  backgroundZ = 0,
  midgroundZ = 1,
  textZ = 2,
  foregroundZ = 3,
}) => {
  const frame = useCurrentFrame();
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
          src={staticFile("assets/tambora/tambora-background-global.png")}
          width={1080}
          height={1920}
        />
      }
      midground={
        <>
          {/* World map eases from local to global scale over 0–130f. */}
          <Asset x={0} y={mapY} opacity={mapOpacity} parallax={mapParallax}>
            <EaseScaleImage
              src={staticFile("assets/tambora/world-map.png")}
              width={980}
              height={900}
              scaleFrom={1.06}
              scaleTo={0.92}
              startFrame={0}
              durationInFrames={130}
            />
          </Asset>
          {/* Climate arcs draw 150–250f. */}
          <Asset x={0} y={mapY} parallax={arcParallax} enter={{ from: "none" }}>
            <ClimateArcs startFrame={150} durationInFrames={100} />
          </Asset>
          {/* Red locator pops on the "Sumbawa" anchor and pulses. */}
          <Asset x={locatorX} y={locatorY} parallax={locatorParallax} enter={{ from: "scale", durationInFrames: 12, delayInFrames: 111 }}>
            <SumbawaLocator startFrame={111} durationInFrames={43} />
          </Asset>
        </>
      }
      foreground={
        <>
          {/* Ash-to-blue veil sweeps 130–210f. */}
          <Veil startFrame={veilStartFrame} durationInFrames={80} />
          {/* Closing vignette fades everything to black 299–321f. */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              backgroundColor: "#05060a",
              opacity: interpolate(
                frame,
                [closingFadeStartFrame, 321],
                [0, 1],
                { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
              ),
            }}
          />
        </>
      }
    >
      {/* BENCANA LOKAL rises 60–96f. */}
      <Asset
        x={0}
        y={localTextY}
        scale={0.9}
        parallax={textParallax}
        enter={{ from: "bottom", distance: 80, durationInFrames: 36, delayInFrames: 60 }}
      >
        <AnimatedText
          text={copyLocal}
          fontSize={56}
          color={PALETTE.ash}
          fontWeight={700}
          fontFamily={FONT_BODY}
          letterSpacing={8}
          wordGapInFrames={4}
        />
      </Asset>
      {/* DAMPAK GLOBAL lands on the "dampak global" anchor (72–79f). */}
      <Asset
        x={0}
        y={globalTextY}
        scale={0.9}
        parallax={textParallax + 0.1}
        enter={{ from: "bottom", distance: 80, durationInFrames: 36, delayInFrames: 72 }}
      >
        <AnimatedText
          text={copyGlobal}
          fontSize={104}
          color={PALETTE.magma}
          fontWeight={400}
          fontFamily={FONT_DISPLAY}
          letterSpacing={3}
          wordGapInFrames={4}
        />
      </Asset>
      {/* Closing sentences fade in 190–238f and hold. */}
      <Asset
        x={0}
        y={closingTextY}
        scale={0.82}
        parallax={textParallax}
        enter={{ from: "fade", durationInFrames: 48, delayInFrames: 190 }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 18, alignItems: "center" }}>
          <AnimatedText
            text={copyClosingLine1}
            fontSize={52}
            color={PALETTE.ash}
            fontWeight={700}
            fontFamily={FONT_BODY}
            maxWidth={TEXT_COLUMN}
            lineHeight={1.25}
            wordGapInFrames={3}
            enterFrom="fade"
            durationInFrames={36}
            delayInFrames={190}
          />
          <AnimatedText
            text={copyClosingLine2}
            fontSize={42}
            color={PALETTE.cold}
            fontWeight={500}
            fontFamily={FONT_BODY}
            maxWidth={TEXT_COLUMN}
            lineHeight={1.3}
            wordGapInFrames={3}
            enterFrom="fade"
            durationInFrames={36}
            delayInFrames={205}
          />
        </div>
      </Asset>
    </Scene>
  );
};

