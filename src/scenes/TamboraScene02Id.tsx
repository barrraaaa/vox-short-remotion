import { staticFile } from "remotion";
import { interpolate } from "remotion";
import { useCurrentFrame } from "remotion";
import { AnimatedText } from "../scene/AnimatedText";
import { Asset } from "../scene/Asset";
import { Bar } from "../scene/elements";
import { Image } from "../scene/media";
import { Scene } from "../scene/Scene";
import { AshFlicker, Vignette } from "../scene/tambora/treatments";
import { FONT_BODY, FONT_DISPLAY, PALETTE } from "../scene/tambora/theme";

export type TamboraScene02IdProps = {
  locale?: string;
  language?: string;
  copyName?: string;
  copyYear?: string;
  copyDate?: string;
  mapX?: number;
  mapY?: number;
  mapScale?: number;
  mapRotation?: number;
  mapOpacity?: number;
  pinX?: number;
  pinY?: number;
  cardX?: number;
  cardY?: number;
  cardScale?: number;
  cardRotation?: number;
  mapParallax?: number;
  pinParallax?: number;
  cardParallax?: number;
  nameParallax?: number;
  yearParallax?: number;
  dateParallax?: number;
  underlineParallax?: number;
  nameY?: number;
  yearY?: number;
  dateY?: number;
  flickerStartFrame?: number;
  backgroundZ?: number;
  midgroundZ?: number;
  textZ?: number;
  foregroundZ?: number;
};

/** Code-generated contour lines that draw across the map, 24–110f. */
const ContourLines: React.FC<{ startFrame?: number; durationInFrames?: number; color?: string }> = ({
  startFrame = 24,
  durationInFrames = 86,
  color = "#8a6d4f",
}) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [startFrame, startFrame + durationInFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const paths = [
    "M -180 -60 C -120 -120, 40 -130, 140 -70",
    "M -200 20 C -90 -40, 80 -50, 180 10",
    "M -160 110 C -60 40, 60 30, 160 80",
  ];
  return (
    <svg width={560} height={360} viewBox="-220 -150 440 300" style={{ position: "absolute", left: -280, top: -180 }}>
      {paths.map((d, i) => (
        <path
          key={i}
          d={d}
          fill="none"
          stroke={color}
          strokeWidth={1.5}
          strokeDasharray={420}
          strokeDashoffset={420 * (1 - Math.max(0, Math.min(1, p * 1.2 - i * 0.1)))}
          strokeLinecap="round"
          opacity={0.7}
        />
      ))}
    </svg>
  );
};

/** Magma-red SVG location pin that drops from the top onto the map. */
const TamboraPin: React.FC<{ color?: string }> = ({ color = PALETTE.magma }) => (
  <svg width={64} height={88} viewBox="0 0 64 88">
    <path
      d="M32 6 C 16 6 4 18 4 34 C 4 54 32 82 32 82 C 32 82 60 54 60 34 C 60 18 48 6 32 6 Z"
      fill={color}
      stroke={PALETTE.ash}
      strokeWidth={3}
    />
    <circle cx={32} cy={34} r={11} fill={PALETTE.obsidian} />
  </svg>
);

export const TamboraScene02Id: React.FC<TamboraScene02IdProps> = ({
  locale = "id-ID",
  language = "Indonesian",
  copyName = "TAMBORA",
  copyYear = "1815",
  copyDate = "10 APRIL",
  mapX = 0,
  mapY = 40,
  mapScale = 0.96,
  mapRotation = -2,
  mapOpacity = 0.96,
  pinX = 110,
  pinY = -80,
  cardX = 0,
  cardY = 500,
  cardScale = 0.88,
  cardRotation = -3,
  mapParallax = 0.45,
  pinParallax = 0.6,
  cardParallax = 1.0,
  nameParallax = 0.3,
  yearParallax = 0.5,
  dateParallax = 0.55,
  underlineParallax = 0.6,
  nameY = -420,
  yearY = 430,
  dateY = 530,
  flickerStartFrame = 350,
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
          src={staticFile("assets/tambora/tambora-background-archive.png")}
          width={1080}
          height={1920}
        />
      }
      midground={
        <>
          {/* Aged topographic map — settles in over 60f. */}
          <Asset
            x={mapX}
            y={mapY}
            scale={mapScale}
            rotation={mapRotation}
            opacity={mapOpacity}
            parallax={mapParallax}
            enter={{ from: "scale", durationInFrames: 60, delayInFrames: 0 }}
          >
            <div style={{ position: "relative", width: 900, height: 900 }}>
              <Image
                src={staticFile("assets/tambora/sumbawa-topographic-map.png")}
                width={900}
                height={900}
              />
              <ContourLines startFrame={24} durationInFrames={86} color="#8a6d4f" />
            </div>
          </Asset>
          {/* Tambora location pin — drops on the spoken "Tambora" anchor. */}
          <Asset
            x={pinX}
            y={pinY}
            parallax={pinParallax}
            enter={{ from: "top", distance: 180, durationInFrames: 24, delayInFrames: 62 }}
          >
            <TamboraPin />
          </Asset>
        </>
      }
      foreground={
        <>
          {/* Torn-paper date card rises from the bottom over 42f. */}
          <Asset
            x={cardX}
            y={cardY}
            scale={cardScale}
            rotation={cardRotation}
            opacity={0.98}
            parallax={cardParallax}
            enter={{ from: "bottom", distance: 220, durationInFrames: 42, delayInFrames: 178 }}
          >
            <Image
              src={staticFile("assets/tambora/archive-date-card.png")}
              width={820}
              height={420}
            />
          </Asset>
          {/* Date text must render ON TOP of the card: same layer, after it. */}
          <Asset
            x={0}
            y={yearY}
            parallax={yearParallax}
            enter={{ from: "scale", durationInFrames: 30, delayInFrames: 85, damping: 40, stiffness: 170 }}
          >
            <AnimatedText
              text={copyYear}
              fontSize={175}
              color={PALETTE.sulfur}
              fontWeight={400}
              fontFamily={FONT_DISPLAY}
              letterSpacing={4}
              byLetter
              letterGapInFrames={3}
            />
          </Asset>
          {/* Red underline scribbles beneath the year. */}
          <Asset
            x={0}
            y={yearY + 120}
            parallax={underlineParallax}
            enter={{ from: "scale", durationInFrames: 18, delayInFrames: 112, damping: 200 }}
          >
            <Bar width={520} height={9} color={PALETTE.magma} radius={5} />
          </Asset>
          <Asset
            x={0}
            y={dateY}
            parallax={dateParallax}
            enter={{ from: "left", distance: 160, durationInFrames: 24, delayInFrames: 210 }}
          >
            <AnimatedText
              text={copyDate}
              fontSize={46}
              color={PALETTE.magma}
              fontWeight={700}
              fontFamily={FONT_BODY}
              letterSpacing={10}
              wordGapInFrames={3}
            />
          </Asset>
          <Vignette intensity={0.85} />
          {/* 6f ash flash carried into the hard cut at frame 362. */}
          <AshFlicker
            startFrame={flickerStartFrame}
            durationInFrames={12}
            color={PALETTE.ash}
            intensity={0.16}
          />
        </>
      }
    >
      {/* Stamped name — display face, letters slam in like a letterpress. */}
      <Asset x={0} y={nameY} rotation={-2} parallax={nameParallax}>
        <AnimatedText
          text={copyName}
          fontSize={112}
          color={PALETTE.ash}
          fontWeight={400}
          fontFamily={FONT_DISPLAY}
          letterSpacing={14}
          byLetter
          letterGapInFrames={2}
          enterFrom="scale"
          durationInFrames={22}
          delayInFrames={30}
          damping={34}
          stiffness={190}
        />
      </Asset>
    </Scene>
  );
};
