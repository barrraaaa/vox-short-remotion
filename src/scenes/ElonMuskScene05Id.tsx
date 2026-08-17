import { AbsoluteFill, Img, staticFile } from "remotion";
import { AnimatedText } from "../scene/AnimatedText";
import { Asset } from "../scene/Asset";
import { Image } from "../scene/media";
import { Scene } from "../scene/Scene";
import { FilmLook, type FilmLookProps } from "../scene/elon/filmLook";
import { BarChart, TextHighlight, WealthLine, type BarDatum } from "../scene/elon/treatments";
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
  rotationField,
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

export type ElonMuskScene05IdProps = {
  locale?: string;
  language?: string;
  copyCaption?: string;
  copyLabel?: string;
  copyVerdict?: string;
  verdictColor?: string;
  // Grain background (grain.jpg tiled).
  grainOpacity?: number;
  grainScale?: number;
  // Chart — countries Elon exceeds (values in miliar USD).
  copyElon?: string;
  valueElon?: number;
  copySweden?: string;
  valueSweden?: number;
  copyBelgium?: string;
  valueBelgium?: number;
  copyArgentina?: string;
  valueArgentina?: number;
  copyUae?: string;
  valueUae?: number;
  copyDenmark?: string;
  valueDenmark?: number;
  chartX?: number;
  chartY?: number;
  chartScale?: number;
  barWidth?: number;
  barHeight?: number;
  barGap?: number;
  labelWidth?: number;
  chartFontSize?: number;
  elonBarColor?: string;
  countryBarColor?: string;
  labelColor?: string;
  valueColor?: string;
  chartOpacity?: number;
  chartDelayInFrames?: number;
  staggerFrames?: number;
  chartDurationInFrames?: number;
  // Character (elon-s5.png, foreground).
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
  // Text.
  captionY?: number;
  labelY?: number;
  verdictX?: number;
  verdictY?: number;
  ruleY?: number;
  textParallax?: number;
  captionDelayInFrames?: number;
  labelDelayInFrames?: number;
  verdictDelayInFrames?: number;
  // Verdict highlight (marker sweep behind the verdict, in front of the character).
  highlightX?: number;
  highlightY?: number;
  highlightWidth?: number;
  highlightHeight?: number;
  highlightColor?: string;
  highlightOpacity?: number;
  highlightRotation?: number;
  highlightDelayInFrames?: number;
  highlightDurationInFrames?: number;
  // Layer stacking.
  backgroundZ?: number;
  midgroundZ?: number;
  textZ?: number;
  foregroundZ?: number;
  /** Film-treatment tuning (grain / scanlines / grade / weave). */
  film?: Partial<FilmLookProps>;
};

/**
 * Scene 5 — Perbandingan dengan negara. Grain-tile backdrop, a country-revenue
 * bar chart in the midground (countries Elon exceeds), and the elon-s5 figure
 * with an orange stroke. The verdict "1 ORANG > 1 NEGARA" (black text + marigold
 * highlighter) sits in the foreground, in front of the character.
 */
export const ElonMuskScene05Id: React.FC<ElonMuskScene05IdProps> = ({
  locale = "id-ID",
  language = "Indonesian",
  copyCaption = "LEBIH BESAR DARI PENDAPATAN NEGARA",
  copyLabel = "1 ORANG",
  copyVerdict = "1 ORANG > 1 NEGARA",
  verdictColor = PALETTE.text,
  grainOpacity = 1,
  grainScale = 1,
  copyElon = "Elon Musk",
  valueElon = 800,
  copySweden = "Swedia",
  valueSweden = 620,
  copyBelgium = "Belgia",
  valueBelgium = 660,
  copyArgentina = "Argentina",
  valueArgentina = 600,
  copyUae = "UEA",
  valueUae = 530,
  copyDenmark = "Denmark",
  valueDenmark = 410,
  chartX = 0,
  chartY = -420,
  chartScale = 1,
  barWidth = 600,
  barHeight = 50,
  barGap = 14,
  labelWidth = 170,
  chartFontSize = 35,
  elonBarColor = PALETTE.marigold,
  countryBarColor = PALETTE.muted,
  labelColor = "#ffffff",
  valueColor = "#ffffff",
  chartOpacity = 1,
  chartDelayInFrames = 56,
  staggerFrames = 6,
  chartDurationInFrames = 22,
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
  captionY = -700,
  labelY = 200,
  verdictX = 150,
  verdictY = 760,
  ruleY = 840,
  textParallax = 0.4,
  captionDelayInFrames = 56,
  labelDelayInFrames = 161,
  verdictDelayInFrames = 208,
  highlightX = 150,
  highlightY = 760,
  highlightWidth = 660,
  highlightHeight = 90,
  highlightColor = PALETTE.marigold,
  highlightOpacity = 0.85,
  highlightRotation = -1,
  highlightDelayInFrames = 208,
  highlightDurationInFrames = 24,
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

  const bars: BarDatum[] = [
    { label: copyElon, value: valueElon, valueLabel: `$${valueElon} M`, color: elonBarColor },
    { label: copyBelgium, value: valueBelgium, valueLabel: `$${valueBelgium} M`, color: countryBarColor },
    { label: copySweden, value: valueSweden, valueLabel: `$${valueSweden} M`, color: countryBarColor },
    { label: copyArgentina, value: valueArgentina, valueLabel: `$${valueArgentina} M`, color: countryBarColor },
    { label: copyUae, value: valueUae, valueLabel: `$${valueUae} M`, color: countryBarColor },
    { label: copyDenmark, value: valueDenmark, valueLabel: `$${valueDenmark} M`, color: countryBarColor },
  ];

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
          <Asset x={chartX} y={chartY} scale={chartScale} opacity={chartOpacity}>
            <BarChart
              data={bars}
              barHeight={barHeight}
              gap={barGap}
              barWidth={barWidth}
              labelWidth={labelWidth}
              fontSize={chartFontSize}
              labelColor={labelColor}
              valueColor={valueColor}
              fontFamily={FONT_BODY}
              startFrame={chartDelayInFrames}
              staggerFrames={staggerFrames}
              durationInFrames={chartDurationInFrames}
            />
          </Asset>
        }
        foreground={
          <>
            {/* Character — behind the verdict highlight + text. */}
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
            {/* Highlight sweep — draws behind the verdict, in front of the character. */}
            <Asset x={highlightX} y={highlightY} parallax={textParallax}>
              <TextHighlight
                width={highlightWidth}
                height={highlightHeight}
                color={highlightColor}
                opacity={highlightOpacity}
                rotation={highlightRotation}
                startFrame={highlightDelayInFrames}
                durationInFrames={highlightDurationInFrames}
              />
            </Asset>
            {/* Verdict — black, bottom-right, in front of the character. */}
            <Asset
              x={verdictX}
              y={verdictY}
              parallax={textParallax}
              enter={{ from: "scale", durationInFrames: 20, delayInFrames: verdictDelayInFrames, damping: 200 }}
            >
              <AnimatedText
                text={copyVerdict}
                fontSize={64}
                color={verdictColor}
                fontWeight={400}
                fontFamily={FONT_DISPLAY}
                letterSpacing={2}
                maxWidth={660}
                textAlign="right"
                wordGapInFrames={4}
              />
            </Asset>
            {/* Thin annotation rule under the verdict. */}
            <Asset
              x={verdictX}
              y={ruleY}
              parallax={textParallax}
              enter={{ from: "fade", durationInFrames: 12, delayInFrames: verdictDelayInFrames }}
            >
              <WealthLine width={420} height={2} startFrame={verdictDelayInFrames} durationInFrames={12} />
            </Asset>
          </>
        }
      >
        {/* Context caption rises on "pendapatan banyak negara" (56). */}
        <Asset x={0} y={captionY} parallax={textParallax}>
          <AnimatedText
            text={copyCaption}
            fontSize={30}
            color={PALETTE.muted}
            fontWeight={700}
            fontFamily={FONT_BODY}
            letterSpacing={5}
            maxWidth={TEXT_COLUMN}
            wordGapInFrames={4}
            enterFrom="bottom"
            riseDistance={40}
            durationInFrames={24}
            delayInFrames={captionDelayInFrames}
          />
        </Asset>
        {/* "1 ORANG" label pops on "satu orang" (161). */}
        <Asset
          x={0}
          y={labelY}
          parallax={textParallax}
          enter={{ from: "scale", durationInFrames: 18, delayInFrames: labelDelayInFrames }}
        >
          <AnimatedText
            text={copyLabel}
            fontSize={52}
            color={PALETTE.marigold}
            fontWeight={400}
            fontFamily={FONT_DISPLAY}
            letterSpacing={2}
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
export const ElonMuskScene05IdSchema = z.object({
  ...localeFields,
  copyCaption: z.string(),
  copyLabel: z.string(),
  copyVerdict: z.string(),
  verdictColor: colorField(),
  grainOpacity: unitField(),
  grainScale: scaleField(8),
  copyElon: z.string(),
  valueElon: z.number().min(0).max(5000),
  copySweden: z.string(),
  valueSweden: z.number().min(0).max(5000),
  copyBelgium: z.string(),
  valueBelgium: z.number().min(0).max(5000),
  copyArgentina: z.string(),
  valueArgentina: z.number().min(0).max(5000),
  copyUae: z.string(),
  valueUae: z.number().min(0).max(5000),
  copyDenmark: z.string(),
  valueDenmark: z.number().min(0).max(5000),
  chartX: positionField(),
  chartY: positionField(),
  chartScale: scaleField(),
  barWidth: sizeField(1500),
  barHeight: sizeField(200),
  barGap: z.number().min(0).max(100),
  labelWidth: sizeField(600),
  chartFontSize: fontSizeField(),
  elonBarColor: colorField(),
  countryBarColor: colorField(),
  labelColor: colorField(),
  valueColor: colorField(),
  chartOpacity: unitField(),
  chartDelayInFrames: frameField(257),
  staggerFrames: frameField(120),
  chartDurationInFrames: frameField(120),
  characterX: positionField(),
  characterY: positionField(),
  characterScale: scaleField(),
  characterWidth: sizeField(),
  characterHeight: sizeField(),
  characterBoil: unitField(),
  characterOpacity: unitField(),
  characterDelayInFrames: frameField(257),
  characterStrokeColor: colorField(),
  characterStrokeWidth: z.number().min(0).max(20),
  captionY: positionField(),
  labelY: positionField(),
  verdictX: positionField(),
  verdictY: positionField(),
  ruleY: positionField(),
  textParallax: parallaxField(),
  captionDelayInFrames: frameField(257),
  labelDelayInFrames: frameField(257),
  verdictDelayInFrames: frameField(257),
  highlightX: positionField(),
  highlightY: positionField(),
  highlightWidth: sizeField(),
  highlightHeight: sizeField(),
  highlightColor: colorField(),
  highlightOpacity: unitField(),
  highlightRotation: rotationField(),
  highlightDelayInFrames: frameField(257),
  highlightDurationInFrames: frameField(120),
  ...layerZFields,
  film: FILM_SCHEMA,
});
