import { AbsoluteFill, Img, staticFile } from "remotion";
import { AnimatedText } from "../scene/AnimatedText";
import { Asset } from "../scene/Asset";
import { Image } from "../scene/media";
import { Scene } from "../scene/Scene";
import { FilmLook, type FilmLookProps } from "../scene/elon/filmLook";
import { CandlestickChart, CandlestickCounter, RedFlood } from "../scene/elon/treatments";
import { FONT_BODY, FONT_DISPLAY, PALETTE, TEXT_COLUMN } from "../scene/elon/theme";
import { z } from "zod";
import {
  FILM_SCHEMA,
  colorField,
  fontSizeField,
  frameField,
  layerZFields,
  localeFields,
  parallaxField,
  positionField,
  scaleField,
  sizeField,
  unitField,
} from "../scene/elon/schema";

/** Build an 8-direction drop-shadow outline (crisp stroke around a cut-out). */
const buildStroke = (color: string, width: number) => {
  const shadows: string[] = [];
  for (let a = 0; a < 8; a++) {
    const rad = (a * Math.PI) / 4;
    const dx = Math.round(Math.cos(rad) * width);
    const dy = Math.round(Math.sin(rad) * width);
    shadows.push(`drop-shadow(${dx}px ${dy}px 0 ${color})`);
  }
  return shadows.join(" ");
};

export type ElonMuskScene06IdProps = {
  locale?: string;
  language?: string;
  copyNaik?: string;
  copyTurun?: string;
  copyCaption?: string;
  // Grain background (grain.jpg tiled).
  grainOpacity?: number;
  grainScale?: number;
  // Chart (candlestick, naik-turun).
  chartX?: number;
  chartY?: number;
  chartScale?: number;
  chartWidth?: number;
  chartHeight?: number;
  chartCandles?: number;
  chartUpColor?: string;
  chartDownColor?: string;
  chartWickWidth?: number;
  chartOpacity?: number;
  chartStartFrame?: number;
  chartStaggerFrames?: number;
  chartDurationInFrames?: number;
  // Red flood (risk beat).
  floodStartFrame?: number;
  floodMaxOpacity?: number;
  floodParallax?: number;
  // Character (elon-s5.png, foreground — same as Scene 5).
  characterX?: number;
  characterY?: number;
  characterScale?: number;
  characterWidth?: number;
  characterHeight?: number;
  characterBoil?: number;
  characterOpacity?: number;
  characterDelayInFrames?: number;
  characterStrokeColor?: string;
  characterStrokeWidth?: number;
  // Wealth counter (ticks up/down with the candlesticks).
  counterX?: number;
  counterY?: number;
  counterScale?: number;
  counterFrom?: number;
  counterStepUp?: number;
  counterStepDown?: number;
  counterPrefix?: string;
  counterSuffix?: string;
  counterFontSize?: number;
  counterColor?: string;
  // Text.
  headlineY?: number;
  captionY?: number;
  textParallax?: number;
  headlineDelayInFrames?: number;
  captionDelayInFrames?: number;
  // Layer stacking.
  backgroundZ?: number;
  midgroundZ?: number;
  textZ?: number;
  foregroundZ?: number;
  /** Film-treatment tuning (grain / scanlines / grade / weave). */
  film?: Partial<FilmLookProps>;
};

/**
 * Scene 6 — Kekayaan yang fluktuatif. Grain-tile backdrop, a self-drawing
 * candlestick chart, the elon-s5 figure (foreground), and a wealth counter
 * that ticks up on green candles / down on red ones. The "NAIK TURUN" split
 * headline (NAIK green, TURUN red) and red flood sell the risk.
 */
export const ElonMuskScene06Id: React.FC<ElonMuskScene06IdProps> = ({
  locale = "id-ID",
  language = "Indonesian",
  copyNaik = "NAIK",
  copyTurun = "TURUN",
  copyCaption = "MENGIKUTI PERGERAKAN HARGA SAHAM",
  grainOpacity = 1,
  grainScale = 1,
  chartX = 0,
  chartY = -420,
  chartScale = 1,
  chartWidth = 920,
  chartHeight = 520,
  chartCandles = 24,
  chartUpColor = PALETTE.up,
  chartDownColor = PALETTE.down,
  chartWickWidth = 2,
  chartOpacity = 1,
  chartStartFrame = 28,
  chartStaggerFrames = 3,
  chartDurationInFrames = 14,
  floodStartFrame = 165,
  floodMaxOpacity = 0.3,
  floodParallax = 0.5,
  characterX = 0,
  characterY = 30,
  characterScale = 1.7,
  characterWidth = 860,
  characterHeight = 1080,
  characterBoil = 0.5,
  characterOpacity = 1,
  characterDelayInFrames = 0,
  characterStrokeColor = "#FFA500",
  characterStrokeWidth = 3,
  counterX = 320,
  counterY = -60,
  counterScale = 1,
  counterFrom = 800,
  counterStepUp = 25,
  counterStepDown = 30,
  counterPrefix = "$",
  counterSuffix = " M",
  counterFontSize = 120,
  counterColor = PALETTE.marigold,
  headlineY = 660,
  captionY = -700,
  textParallax = 0.4,
  headlineDelayInFrames = 165,
  captionDelayInFrames = 126,
  backgroundZ = 0,
  midgroundZ = 1,
  textZ = 2,
  foregroundZ = 3,
  film,
}) => {
  void locale;
  void language;

  // Tile the grain texture across the full 1080x1920 frame.
  const tileW = 340 * grainScale;
  const tileH = 253 * grainScale;
  const grainCols = Math.ceil(1080 / tileW);
  const grainRows = Math.ceil(1920 / tileH);

  const characterStyle =
    characterStrokeWidth > 0
      ? { filter: buildStroke(characterStrokeColor, characterStrokeWidth) }
      : undefined;

  return (
    <FilmLook {...film}>
      <Scene
        backgroundColor={PALETTE.bg}
        backgroundZ={backgroundZ}
        midgroundZ={midgroundZ}
        textZ={textZ}
        foregroundZ={foregroundZ}
        background={
          <AbsoluteFill style={{ opacity: grainOpacity, overflow: "hidden" }}>
            {Array.from({ length: grainCols * grainRows }).map((_, i) => {
              const col = i % grainCols;
              const row = Math.floor(i / grainCols);
              return (
                <div
                  key={i}
                  style={{
                    position: "absolute",
                    left: col * tileW,
                    top: row * tileH,
                    width: tileW,
                    height: tileH,
                  }}
                >
                  <Img
                    src={staticFile("assets/elon-musk/grain.jpg")}
                    width={tileW}
                    height={tileH}
                    style={{ objectFit: "cover" }}
                  />
                </div>
              );
            })}
          </AbsoluteFill>
        }
        midground={
          <>
            {/* Candlestick chart — sits upper, behind the character. */}
            <Asset x={chartX} y={chartY} scale={chartScale} opacity={chartOpacity}>
              <CandlestickChart
                width={chartWidth}
                height={chartHeight}
                candles={chartCandles}
                upColor={chartUpColor}
                downColor={chartDownColor}
                wickWidth={chartWickWidth}
                startFrame={chartStartFrame}
                staggerFrames={chartStaggerFrames}
                durationInFrames={chartDurationInFrames}
              />
            </Asset>
            {/* Red light flood on the "harga saham" beat. */}
            <Asset x={0} y={0} parallax={floodParallax}>
              <RedFlood startFrame={floodStartFrame} durationInFrames={7} maxOpacity={floodMaxOpacity} />
            </Asset>
          </>
        }
        foreground={
          <>
            {/* Character — elon-s5 with orange stroke, in front of the chart. */}
            <Asset
              x={characterX}
              y={characterY}
              scale={characterScale}
              opacity={characterOpacity}
              boil={characterBoil}
              enter={{ from: "fade", durationInFrames: 30, delayInFrames: characterDelayInFrames }}
            >
              <Image
                src={staticFile("assets/elon-musk/elon-s5.png")}
                width={characterWidth}
                height={characterHeight}
                style={characterStyle}
              />
            </Asset>
            {/* Wealth counter — ticks up/down with the candles, in front of the character. */}
            <Asset
              x={counterX}
              y={counterY}
              scale={counterScale}
              parallax={textParallax}
              enter={{ from: "scale", durationInFrames: 20, delayInFrames: chartStartFrame, damping: 200 }}
            >
              <CandlestickCounter
                from={counterFrom}
                stepUp={counterStepUp}
                stepDown={counterStepDown}
                prefix={counterPrefix}
                suffix={counterSuffix}
                candles={chartCandles}
                startFrame={chartStartFrame}
                staggerFrames={chartStaggerFrames}
                durationInFrames={chartDurationInFrames}
                fontSize={counterFontSize}
                color={counterColor}
                fontFamily={FONT_DISPLAY}
                letterSpacing={2}
              />
            </Asset>
            {/* Split headline: NAIK (green) + TURUN (red), slamming on "harga saham" (165). */}
            <Asset
              x={0}
              y={headlineY}
              parallax={textParallax}
              enter={{ from: "scale", durationInFrames: 24, delayInFrames: headlineDelayInFrames, damping: 200 }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 40 }}>
                <AnimatedText
                  text={copyNaik}
                  fontSize={120}
                  color={PALETTE.up}
                  fontWeight={700}
                  fontFamily={FONT_DISPLAY}
                  letterSpacing={3}
                  style={{ textShadow: "0 4px 18px rgba(0,0,0,0.55)" }}
                />
                <AnimatedText
                  text={copyTurun}
                  fontSize={120}
                  color={PALETTE.down}
                  fontWeight={700}
                  fontFamily={FONT_DISPLAY}
                  letterSpacing={3}
                  style={{ textShadow: "0 4px 18px rgba(0,0,0,0.55)" }}
                />
              </div>
            </Asset>
          </>
        }
      >
        {/* Context caption rises on "naik turun dalam semalam" (126). */}
        <Asset x={0} y={captionY} parallax={textParallax}>
          <AnimatedText
            text={copyCaption}
            fontSize={30}
            color={PALETTE.bg}
            fontWeight={700}
            fontFamily={FONT_BODY}
            letterSpacing={4}
            maxWidth={TEXT_COLUMN}
            wordGapInFrames={4}
            enterFrom="fade"
            durationInFrames={20}
            delayInFrames={captionDelayInFrames}
            style={{ textShadow: "0 2px 12px rgba(0,0,0,0.6)" }}
          />
        </Asset>
      </Scene>
    </FilmLook>
  );
};

/**
 * Studio schema — drives the props editor so position, size, scale, colors and
 * timings are adjustable from Remotion Studio (drag-to-change + min/max).
 */
export const ElonMuskScene06IdSchema = z.object({
  ...localeFields,
  copyNaik: z.string(),
  copyTurun: z.string(),
  copyCaption: z.string(),
  grainOpacity: unitField(),
  grainScale: scaleField(8),
  chartX: positionField(),
  chartY: positionField(),
  chartScale: scaleField(),
  chartWidth: sizeField(),
  chartHeight: sizeField(),
  chartCandles: z.number().min(2).max(80),
  chartUpColor: colorField(),
  chartDownColor: colorField(),
  chartWickWidth: z.number().min(0).max(20),
  chartOpacity: unitField(),
  chartStartFrame: frameField(192),
  chartStaggerFrames: frameField(60),
  chartDurationInFrames: frameField(120),
  floodStartFrame: frameField(192),
  floodMaxOpacity: unitField(),
  floodParallax: parallaxField(),
  characterX: positionField(),
  characterY: positionField(),
  characterScale: scaleField(),
  characterWidth: sizeField(),
  characterHeight: sizeField(),
  characterBoil: unitField(),
  characterOpacity: unitField(),
  characterDelayInFrames: frameField(192),
  characterStrokeColor: colorField(),
  characterStrokeWidth: z.number().min(0).max(20),
  counterX: positionField(),
  counterY: positionField(),
  counterScale: scaleField(),
  counterFrom: z.number().min(0).max(500000),
  counterStepUp: z.number().min(0).max(100000),
  counterStepDown: z.number().min(0).max(100000),
  counterPrefix: z.string(),
  counterSuffix: z.string(),
  counterFontSize: fontSizeField(),
  counterColor: colorField(),
  headlineY: positionField(),
  captionY: positionField(),
  textParallax: parallaxField(),
  headlineDelayInFrames: frameField(192),
  captionDelayInFrames: frameField(192),
  ...layerZFields,
  film: FILM_SCHEMA,
});
