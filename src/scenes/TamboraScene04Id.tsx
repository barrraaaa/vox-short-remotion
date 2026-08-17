import { staticFile } from "remotion";
import { interpolate, useCurrentFrame } from "remotion";
import { AnimatedText } from "../scene/AnimatedText";
import { Asset } from "../scene/Asset";
import { Image } from "../scene/media";
import { Scene } from "../scene/Scene";
import { DriftParticles, Vignette } from "../scene/tambora/treatments";
import { FONT_BODY, FONT_DISPLAY, PALETTE } from "../scene/tambora/theme";

export type TamboraScene04IdProps = {
  locale?: string;
  language?: string;
  copyTall?: string;
  copyShortPrefix?: string;
  copyShortNumber?: string;
  tallX?: number;
  tallY?: number;
  tallScale?: number;
  craterX?: number;
  craterY?: number;
  craterScale?: number;
  tallParallax?: number;
  craterParallax?: number;
  bracketParallax?: number;
  slashParallax?: number;
  labelParallax?: number;
  tallLabelY?: number;
  shortPrefixY?: number;
  shortNumberY?: number;
  slashStartFrame?: number;
  backgroundZ?: number;
  midgroundZ?: number;
  textZ?: number;
  foregroundZ?: number;
};

/** Survey measurement bracket and dimension line drawn 70–145f. */
const HeightBracket: React.FC<{ startFrame?: number; durationInFrames?: number }> = ({
  startFrame = 70,
  durationInFrames = 75,
}) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [startFrame, startFrame + durationInFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const topY = -380;
  const bottomY = 420;
  const drawY = topY + (bottomY - topY) * p;
  return (
    <svg width={300} height={900} viewBox="-150 -450 300 900">
      <line x1={60} y1={topY} x2={60} y2={drawY} stroke={PALETTE.sulfur} strokeWidth={5} strokeLinecap="round" />
      <line x1={34} y1={topY} x2={86} y2={topY} stroke={PALETTE.sulfur} strokeWidth={5} />
      <line x1={34} y1={bottomY} x2={86} y2={bottomY} stroke={PALETTE.sulfur} strokeWidth={5} />
      {/* Tick marks along the drawn portion. */}
      {Array.from({ length: 9 }).map((_, i) => {
        const y = topY + ((bottomY - topY) * (i + 1)) / 10;
        const shown = y <= drawY;
        return shown ? (
          <line key={i} x1={44} y1={y} x2={76} y2={y} stroke={PALETTE.sulfur} strokeWidth={3} />
        ) : null;
      })}
    </svg>
  );
};

/** Red slash that hits at the collapse point (185f). */
const CollapseSlash: React.FC<{ startFrame?: number }> = ({ startFrame = 185 }) => {
  const frame = useCurrentFrame();
  const local = frame - startFrame;
  const p = interpolate(local, [0, 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const flash = Math.max(0, 1 - local * 0.04);
  return (
    <svg width={520} height={260} viewBox="0 0 520 260" style={{ opacity: p }}>
      <line
        x1={30}
        y1={200}
        x2={490}
        y2={40}
        stroke={PALETTE.magma}
        strokeWidth={14}
        strokeLinecap="round"
        strokeDasharray={560}
        strokeDashoffset={560 * (1 - p)}
        style={{ filter: `drop-shadow(0 0 ${18 * flash}px ${PALETTE.magma})` }}
      />
    </svg>
  );
};

export const TamboraScene04Id: React.FC<TamboraScene04IdProps> = ({
  locale = "id-ID",
  language = "Indonesian",
  copyTall = "4.300 METER",
  copyShortPrefix = "KURANG DARI",
  copyShortNumber = "3.000 METER",
  tallX = 0,
  tallY = 200,
  tallScale = 0.84,
  craterX = 0,
  craterY = 350,
  craterScale = 0.86,
  tallParallax = 0.5,
  craterParallax = 0.6,
  bracketParallax = 0.4,
  slashParallax = 0.8,
  labelParallax = 0.35,
  tallLabelY = -560,
  shortPrefixY = 560,
  shortNumberY = 650,
  slashStartFrame = 185,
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
          src={staticFile("assets/tambora/tambora-background-survey.png")}
          width={1080}
          height={1920}
        />
      }
      midground={
        <>
          {/* Tall pre-eruption mountain rises 0–48f and holds through 176f. */}
          <Asset
            x={tallX}
            y={tallY}
            scale={tallScale}
            parallax={tallParallax}
            enter={{ from: "bottom", distance: 300, durationInFrames: 48, delayInFrames: 0 }}
          >
            <Image
              src={staticFile("assets/tambora/tambora-tall.png")}
              width={760}
              height={1400}
            />
          </Asset>
          {/* Crater silhouette enters after the collapse and settles 235–285f. */}
          <Asset
            x={craterX}
            y={craterY}
            scale={craterScale}
            parallax={craterParallax}
            enter={{ from: "bottom", distance: 180, durationInFrames: 48, delayInFrames: 210 }}
          >
            <Image
              src={staticFile("assets/tambora/tambora-crater.png")}
              width={820}
              height={900}
            />
          </Asset>
          {/* Measurement bracket draws 70–145f next to the tall mountain. */}
          <Asset x={260} y={40} opacity={0.9} parallax={bracketParallax}>
            <HeightBracket startFrame={70} durationInFrames={75} />
          </Asset>
        </>
      }
      foreground={
        <>
          {/* Red collapse slash hits at 185f. */}
          <Asset x={0} y={60} scale={0.85} parallax={slashParallax}>
            <CollapseSlash startFrame={slashStartFrame} />
          </Asset>
          {/* Dust blooms at the crater edge 220–270f. */}
          <DriftParticles
            count={22}
            color={PALETTE.ash}
            opacity={0.5}
            minSize={6}
            maxSize={18}
            blur={4}
            xMin={-160}
            xMax={160}
            yMin={180}
            yMax={360}
            speed={1.1}
            direction="down"
            sway={20}
            startFrame={220}
            fadeOutStartFrame={270}
            fadeOutDurationInFrames={29}
          />
          <Vignette intensity={0.85} />
        </>
      }
    >
      {/* First height — display face, rises with the measurement line (anchor 96–144f). */}
      <Asset x={0} y={tallLabelY} parallax={labelParallax} enter={{ from: "bottom", distance: 26, durationInFrames: 24, delayInFrames: 96 }}>
        <AnimatedText
          text={copyTall}
          fontSize={92}
          color={PALETTE.obsidian}
          fontWeight={400}
          fontFamily={FONT_DISPLAY}
          letterSpacing={3}
          wordGapInFrames={3}
        />
      </Asset>
      {/* Collapse label — tracked caption above a big magma number. */}
      <Asset x={0} y={shortPrefixY} parallax={labelParallax} enter={{ from: "fade", durationInFrames: 20, delayInFrames: 251 }}>
        <AnimatedText
          text={copyShortPrefix}
          fontSize={34}
          color={PALETTE.ash}
          fontWeight={600}
          fontFamily={FONT_BODY}
          letterSpacing={8}
          wordGapInFrames={4}
        />
      </Asset>
      <Asset x={0} y={shortNumberY} parallax={labelParallax + 0.1} enter={{ from: "bottom", distance: 30, durationInFrames: 26, delayInFrames: 256 }}>
        <AnimatedText
          text={copyShortNumber}
          fontSize={78}
          color={PALETTE.magma}
          fontWeight={400}
          fontFamily={FONT_DISPLAY}
          letterSpacing={2}
          wordGapInFrames={3}
        />
      </Asset>
    </Scene>
  );
};
