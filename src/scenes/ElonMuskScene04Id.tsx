import { staticFile } from "remotion";
import { AnimatedText } from "../scene/AnimatedText";
import { Asset } from "../scene/Asset";
import { Image } from "../scene/media";
import { Scene } from "../scene/Scene";
import { FilmLook, type FilmLookProps } from "../scene/elon/filmLook";
import { TextHighlight, WealthLine } from "../scene/elon/treatments";
import { FONT_BODY, FONT_DISPLAY, PALETTE, TEXT_COLUMN } from "../scene/elon/theme";
import { z } from "zod";
import { FILM_SCHEMA, colorField, fontSizeField, fontWeightField, frameField, layerZFields, letterSpacingField, localeFields, parallaxField, positionField, rotationField, scaleField, sizeField, unitField } from "../scene/elon/schema";

export type ElonMuskScene04IdProps = {
  locale?: string;
  language?: string;
  // Text (restored from the original Scene 4).
  copyYear?: string;
  copyCaption?: string;
  copyHeadline?: string;
  yearY?: number;
  captionY?: number;
  headlineY?: number;
  lineY?: number;
  yearParallax?: number;
  captionParallax?: number;
  headlineParallax?: number;
  lineParallax?: number;
  yearDelayInFrames?: number;
  captionDelayInFrames?: number;
  headlineDelayInFrames?: number;
  // Text styling (per-text tunables).
  yearFontSize?: number;
  yearFontWeight?: number;
  yearLetterSpacing?: number;
  yearColor?: string;
  captionFontSize?: number;
  captionFontWeight?: number;
  captionLetterSpacing?: number;
  captionColor?: string;
  headlineFontSize?: number;
  headlineFontWeight?: number;
  headlineLetterSpacing?: number;
  headlineColor?: string;
  headlineMaxWidth?: number;
  lineWidth?: number;
  lineColor?: string;
  // Highlight (marker sweep behind the headline).
  highlightX?: number;
  highlightY?: number;
  highlightWidth?: number;
  highlightHeight?: number;
  highlightColor?: string;
  highlightOpacity?: number;
  highlightRotation?: number;
  highlightDelayInFrames?: number;
  highlightDurationInFrames?: number;
  // Background (wall.jpg — full-height, same as Scene 3).
  wallScale?: number;
  // Character (elon-full-body, same as Scene 3 — no entrance, static from 0).
  characterX?: number;
  characterY?: number;
  characterScale?: number;
  characterWidth?: number;
  characterHeight?: number;
  characterBoil?: number;
  // Robes-back — behind the character (slide from bottom).
  robesBackX?: number;
  robesBackY?: number;
  robesBackWidth?: number;
  robesBackHeight?: number;
  robesBackScale?: number;
  // Robes-front — in front of the character (slide from bottom).
  robesFrontX?: number;
  robesFrontY?: number;
  robesFrontWidth?: number;
  robesFrontHeight?: number;
  robesFrontScale?: number;
  // Crown — in front of the character (slide from top).
  crownX?: number;
  crownY?: number;
  crownWidth?: number;
  crownHeight?: number;
  crownScale?: number;
  // Animation.
  robesDelayInFrames?: number;
  crownDelayInFrames?: number;
  // Layer stacking.
  backgroundZ?: number;
  midgroundZ?: number;
  textZ?: number;
  foregroundZ?: number;
  /** Film-treatment tuning (grain / scanlines / grade / weave). */
  film?: Partial<FilmLookProps>;
};

/**
 * Scene 4 — Raja. Same wall + full-body character as Scene 3 (no entrance so it
 * reads continuous with the previous scene), crowned king with robes-back
 * (behind) + robes-front and crown (front). The original Scene 4 text stack
 * sits at the top: "2026" chip → "MANUSIA PERTAMA" caption → "1 TRILIUN
 * DOLAR" display → wealth line.
 */
export const ElonMuskScene04Id: React.FC<ElonMuskScene04IdProps> = ({
  locale = "id-ID",
  language = "Indonesian",
  copyYear = "2026",
  copyCaption = "MANUSIA PERTAMA",
  copyHeadline = "1 TRILIUN DOLAR",
  yearY = -740,
  captionY = -670,
  headlineY = -500,
  lineY = -20,
  yearParallax = 0.3,
  captionParallax = 0.35,
  headlineParallax = 0.4,
  lineParallax = 0.5,
  yearDelayInFrames = 17,
  captionDelayInFrames = 39,
  headlineDelayInFrames = 164,
  yearFontSize = 44,
  yearFontWeight = 600,
  yearLetterSpacing = 4,
  yearColor = PALETTE.marigoldDeep,
  captionFontSize = 30,
  captionFontWeight = 700,
  captionLetterSpacing = 6,
  captionColor = PALETTE.muted,
  headlineFontSize = 150,
  headlineFontWeight = 400,
  headlineLetterSpacing = 1,
  headlineColor = PALETTE.marigold,
  headlineMaxWidth = TEXT_COLUMN,
  lineWidth = 640,
  lineColor = PALETTE.marigold,
  highlightX = 0,
  highlightY = -570,
  highlightWidth = 760,
  highlightHeight = 150,
  highlightColor = "#000",
  highlightOpacity = 0.85,
  highlightRotation = -2,
  highlightDelayInFrames = 164,
  highlightDurationInFrames = 24,
  wallScale = 4.1,
  characterX = 0,
  characterY = 600,
  characterScale = 2,
  characterWidth = 600,
  characterHeight = 994,
  characterBoil = 0.5,
  robesBackX = 20,
  robesBackY = 750,
  robesBackWidth = 718,
  robesBackHeight = 994,
  robesBackScale = 1.7,
  robesFrontX = 20,
  robesFrontY = 750,
  robesFrontWidth = 718,
  robesFrontHeight = 994,
  robesFrontScale = 1.7,
  crownX = 10,
  crownY = -330,
  crownWidth = 240,
  crownHeight = 196,
  crownScale = 1.2,
  robesDelayInFrames = 0,
  crownDelayInFrames = 35,
  backgroundZ = 0,
  midgroundZ = 1,
  textZ = 2,
  foregroundZ = 3,
  film,
}) => {
  void locale;
  void language;
  return (
    <FilmLook {...film}>
      <Scene
        backgroundColor={PALETTE.bg}
        backgroundZ={backgroundZ}
        midgroundZ={midgroundZ}
        textZ={textZ}
        foregroundZ={foregroundZ}
        background={
          <Asset x={0} y={0} scale={wallScale}>
            <Image
              src={staticFile("assets/elon-musk/wall.jpg")}
              width={340}
              height={468}
            />
          </Asset>
        }
        midground={
          <>
            {/* Robes-back — behind the character, slides up from the bottom. */}
            <Asset
              x={robesBackX}
              y={robesBackY}
              scale={robesBackScale}
              boil={characterBoil}
              enter={{ from: "bottom", distance: 400, durationInFrames: 26, delayInFrames: robesDelayInFrames }}
            >
              <Image
                src={staticFile("assets/elon-musk/robes-back.png")}
                width={robesBackWidth}
                height={robesBackHeight}
              />
            </Asset>
            {/* Elon full-body — static (no entrance), in front of the robes-back. */}
            <Asset
              x={characterX}
              y={characterY}
              scale={characterScale}
              boil={characterBoil}
            >
              <Image
                src={staticFile("assets/elon-musk/elon-full-body.png")}
                width={characterWidth}
                height={characterHeight}
              />
            </Asset>
          </>
        }
        foreground={
          <>
            {/* Robes-front — in front of the character, slides up from the bottom. */}
            <Asset
              x={robesFrontX}
              y={robesFrontY}
              scale={robesFrontScale}
              boil={characterBoil}
              enter={{ from: "bottom", distance: 400, durationInFrames: 26, delayInFrames: robesDelayInFrames }}
            >
              <Image
                src={staticFile("assets/elon-musk/robes-front.png")}
                width={robesFrontWidth}
                height={robesFrontHeight}
              />
            </Asset>
            {/* Crown — drops in from the top after the robes have landed. */}
            <Asset
              x={crownX}
              y={crownY}
              scale={crownScale}
              boil={characterBoil}
              enter={{ from: "top", distance: 300, durationInFrames: 22, delayInFrames: crownDelayInFrames }}
            >
              <Image
                src={staticFile("assets/elon-musk/crown.png")}
                width={crownWidth}
                height={crownHeight}
              />
            </Asset>
          </>
        }
      >
        {/* Year chip — human-verified 2026. */}
        <Asset
          x={0}
          y={yearY}
          parallax={yearParallax}
          enter={{ from: "scale", durationInFrames: 14, delayInFrames: yearDelayInFrames, damping: 36, stiffness: 180 }}
        >
          <div
            style={{
              border: `2px solid ${PALETTE.marigold}`,
              borderRadius: 999,
              padding: "10px 26px",
              background: "rgba(255,252,244,0.7)",
            }}
          >
            <AnimatedText
              text={copyYear}
              fontSize={yearFontSize}
              color={yearColor}
              fontWeight={yearFontWeight}
              fontFamily={FONT_DISPLAY}
              letterSpacing={yearLetterSpacing}
            />
          </div>
        </Asset>
        {/* Tracked caption rises on "manusia pertama". */}
        <Asset x={0} y={captionY} parallax={captionParallax}>
          <AnimatedText
            text={copyCaption}
            fontSize={captionFontSize}
            color={captionColor}
            fontWeight={captionFontWeight}
            fontFamily={FONT_BODY}
            letterSpacing={captionLetterSpacing}
            wordGapInFrames={5}
            enterFrom="bottom"
            riseDistance={40}
            durationInFrames={30}
            delayInFrames={captionDelayInFrames}
          />
        </Asset>
        {/* Highlight sweep — draws behind the headline. */}
        <Asset x={highlightX} y={highlightY} parallax={headlineParallax}>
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
        {/* Display slams on "satu triliun dolar" (164). */}
        <Asset
          x={0}
          y={headlineY}
          parallax={headlineParallax}
          enter={{ from: "scale", durationInFrames: 26, delayInFrames: headlineDelayInFrames, damping: 200 }}
        >
          <AnimatedText
            text={copyHeadline}
            fontSize={headlineFontSize}
            color={headlineColor}
            fontWeight={headlineFontWeight}
            fontFamily={FONT_DISPLAY}
            letterSpacing={headlineLetterSpacing}
            maxWidth={headlineMaxWidth}
            byLetter
            letterGapInFrames={2}
            enterFrom="fade"
            durationInFrames={26}
            delayInFrames={headlineDelayInFrames}
          />
        </Asset>
        {/* Wealth-line under the display. */}
        <Asset
          x={0}
          y={lineY}
          parallax={lineParallax}
          enter={{ from: "fade", durationInFrames: 12, delayInFrames: headlineDelayInFrames }}
        >
          <WealthLine width={lineWidth} color={lineColor} startFrame={headlineDelayInFrames} durationInFrames={12} />
        </Asset>
      </Scene>
    </FilmLook>
  );
};

/**
 * Studio schema — drives the props editor so position, size, scale, zoom and
 * timings are adjustable from Remotion Studio (drag-to-change + min/max).
 */
export const ElonMuskScene04IdSchema = z.object({
  ...localeFields,
  copyYear: z.string(),
  copyCaption: z.string(),
  copyHeadline: z.string(),
  yearY: positionField(),
  captionY: positionField(),
  headlineY: positionField(),
  lineY: positionField(),
  yearParallax: parallaxField(),
  captionParallax: parallaxField(),
  headlineParallax: parallaxField(),
  lineParallax: parallaxField(),
  yearDelayInFrames: frameField(204),
  captionDelayInFrames: frameField(204),
  headlineDelayInFrames: frameField(204),
  yearFontSize: fontSizeField(),
  yearFontWeight: fontWeightField(),
  yearLetterSpacing: letterSpacingField(),
  yearColor: colorField(),
  captionFontSize: fontSizeField(),
  captionFontWeight: fontWeightField(),
  captionLetterSpacing: letterSpacingField(),
  captionColor: colorField(),
  headlineFontSize: fontSizeField(),
  headlineFontWeight: fontWeightField(),
  headlineLetterSpacing: letterSpacingField(),
  headlineColor: colorField(),
  headlineMaxWidth: sizeField(1200),
  lineWidth: sizeField(2000),
  lineColor: colorField(),
  highlightX: positionField(),
  highlightY: positionField(),
  highlightWidth: sizeField(),
  highlightHeight: sizeField(),
  highlightColor: colorField(),
  highlightOpacity: unitField(),
  highlightRotation: rotationField(),
  highlightDelayInFrames: frameField(204),
  highlightDurationInFrames: frameField(120),
  wallScale: scaleField(8),
  characterX: positionField(),
  characterY: positionField(),
  characterScale: scaleField(),
  characterWidth: sizeField(),
  characterHeight: sizeField(),
  characterBoil: unitField(),
  robesBackX: positionField(),
  robesBackY: positionField(),
  robesBackWidth: sizeField(),
  robesBackHeight: sizeField(),
  robesBackScale: scaleField(),
  robesFrontX: positionField(),
  robesFrontY: positionField(),
  robesFrontWidth: sizeField(),
  robesFrontHeight: sizeField(),
  robesFrontScale: scaleField(),
  crownX: positionField(),
  crownY: positionField(),
  crownWidth: sizeField(),
  crownHeight: sizeField(),
  crownScale: scaleField(),
  robesDelayInFrames: frameField(204),
  crownDelayInFrames: frameField(204),
  ...layerZFields,
  film: FILM_SCHEMA,
});
