import { Easing, interpolate, staticFile, useCurrentFrame } from "remotion";
import { AnimatedText } from "../scene/AnimatedText";
import { Asset } from "../scene/Asset";
import { Image, Video } from "../scene/media";
import { Scene } from "../scene/Scene";
import { FilmLook, type FilmLookProps } from "../scene/elon/filmLook";
import { FadeToBlack } from "../scene/elon/treatments";
import { FONT_BODY, FONT_DISPLAY, PALETTE, TEXT_COLUMN } from "../scene/elon/theme";
import { z } from "zod";
import {
  FILM_SCHEMA,
  colorField,
  frameField,
  layerZFields,
  localeFields,
  parallaxField,
  positionField,
  scaleField,
  sizeField,
  unitField,
} from "../scene/elon/schema";

export type ElonMuskScene07IdProps = {
  locale?: string;
  language?: string;
  copyLead?: string;
  copyQuestion?: string;
  copyAnswer?: string;
  copySub?: string;
  // Earth background (earth.mp4, landscape → black space).
  earthStartScale?: number;
  earthEndScale?: number;
  earthScaleEndFrame?: number;
  // Character (elon-full-body.png, in front of the earth).
  characterX?: number;
  characterY?: number;
  characterScale?: number;
  characterWidth?: number;
  characterHeight?: number;
  characterBoil?: number;
  characterOpacity?: number;
  characterDelayInFrames?: number;
  // Text (on black — light colors).
  leadY?: number;
  questionY?: number;
  answerY?: number;
  subY?: number;
  leadColor?: string;
  questionColor?: string;
  answerColor?: string;
  subColor?: string;
  textParallax?: number;
  leadDelayInFrames?: number;
  questionDelayInFrames?: number;
  answerDelayInFrames?: number;
  subDelayInFrames?: number;
  // Close.
  fadeToBlackStartFrame?: number;
  // Layer stacking.
  backgroundZ?: number;
  midgroundZ?: number;
  textZ?: number;
  foregroundZ?: number;
  /** Film-treatment tuning (grain / scanlines / grade / weave). */
  film?: Partial<FilmLookProps>;
};

/**
 * Scene 7 — Penutup (closing). A black space plate holds `earth.mp4` (landscape)
 * which starts zoomed in and scales down to reveal the planet; the full-body
 * figure fades in over it, then the four text beats land:
 * "Jadi Seberapa Kaya" → "ELON MUSK?" → "LEBIH KAYA" → "DARI YANG KITA
 * BAYANGKAN". The frame fades to black at the end.
 */
export const ElonMuskScene07Id: React.FC<ElonMuskScene07IdProps> = ({
  locale = "id-ID",
  language = "Indonesian",
  copyLead = "Jadi Seberapa Kaya",
  copyQuestion = "ELON MUSK?",
  copyAnswer = "LEBIH KAYA",
  copySub = "DARI YANG KITA BAYANGKAN",
  earthStartScale = 3,
  earthEndScale = 1.35,
  earthScaleEndFrame = 55,
  characterX = 0,
  characterY = 250,
  characterScale = 1.4,
  characterWidth = 560,
  characterHeight = 994,
  characterBoil = 0.5,
  characterOpacity = 0.95,
  characterDelayInFrames = 55,
  leadY = -720,
  questionY = -640,
  answerY = 500,
  subY = 560,
  leadColor = "#CDBF9F",
  questionColor = "#F1E8D2",
  answerColor = PALETTE.marigold,
  subColor = "#E8DCC0",
  textParallax = 0.4,
  leadDelayInFrames = 28,
  questionDelayInFrames = 48,
  answerDelayInFrames = 113,
  subDelayInFrames = 132,
  fadeToBlackStartFrame = 177,
  backgroundZ = 0,
  midgroundZ = 1,
  textZ = 2,
  foregroundZ = 3,
  film,
}) => {
  void locale;
  void language;
  const frame = useCurrentFrame();
  const earthScale = interpolate(
    frame,
    [0, earthScaleEndFrame],
    [earthStartScale, earthEndScale],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    },
  );

  return (
    <FilmLook {...film}>
      <Scene
        backgroundColor="#000000"
        backgroundZ={backgroundZ}
        midgroundZ={midgroundZ}
        textZ={textZ}
        foregroundZ={foregroundZ}
        background={
          <Asset x={0} y={0} scale={earthScale}>
            <Video
              src={staticFile("assets/elon-musk/earth.mp4")}
              width={1920}
              height={1080}
              muted
              loop
            />
          </Asset>
        }
        midground={
          <Asset
            x={characterX}
            y={characterY}
            scale={characterScale}
            opacity={characterOpacity}
            boil={characterBoil}
            enter={{ from: "fade", durationInFrames: 30, delayInFrames: characterDelayInFrames }}
          >
            <Image
              src={staticFile("assets/elon-musk/elon-full-body.png")}
              width={characterWidth}
              height={characterHeight}
            />
          </Asset>
        }
        foreground={
          <FadeToBlack startFrame={fadeToBlackStartFrame} durationInFrames={6} />
        }
      >
        {/* Lead "Jadi Seberapa Kaya" rises. */}
        <Asset x={0} y={leadY} parallax={textParallax}>
          <AnimatedText
            text={copyLead}
            fontSize={34}
            color={leadColor}
            fontWeight={700}
            fontFamily={FONT_BODY}
            letterSpacing={4}
            maxWidth={TEXT_COLUMN}
            enterFrom="bottom"
            riseDistance={40}
            durationInFrames={20}
            delayInFrames={leadDelayInFrames}
          />
        </Asset>
        {/* Question "ELON MUSK?" rises word-by-word. */}
        <Asset x={0} y={questionY} parallax={textParallax}>
          <AnimatedText
            text={copyQuestion}
            fontSize={120}
            color={questionColor}
            fontWeight={400}
            fontFamily={FONT_DISPLAY}
            letterSpacing={2}
            maxWidth={TEXT_COLUMN}
            wordGapInFrames={5}
            enterFrom="bottom"
            riseDistance={60}
            durationInFrames={30}
            delayInFrames={questionDelayInFrames}
          />
        </Asset>
        {/* Answer "LEBIH KAYA" slams in marigold. */}
        <Asset
          x={0}
          y={answerY}
          parallax={textParallax}
          enter={{ from: "scale", durationInFrames: 26, delayInFrames: answerDelayInFrames, damping: 200 }}
        >
          <AnimatedText
            text={copyAnswer}
            fontSize={120}
            color={answerColor}
            fontWeight={400}
            fontFamily={FONT_DISPLAY}
            letterSpacing={2}
            maxWidth={TEXT_COLUMN}
            wordGapInFrames={4}
          />
        </Asset>
        {/* Sub "DARI YANG KITA BAYANGKAN" completes the thought. */}
        <Asset x={0} y={subY} parallax={textParallax}>
          <AnimatedText
            text={copySub}
            fontSize={52}
            color={subColor}
            fontWeight={600}
            fontFamily={FONT_BODY}
            letterSpacing={1}
            maxWidth={TEXT_COLUMN}
            wordGapInFrames={4}
            enterFrom="bottom"
            riseDistance={50}
            durationInFrames={24}
            delayInFrames={subDelayInFrames}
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
export const ElonMuskScene07IdSchema = z.object({
  ...localeFields,
  copyLead: z.string(),
  copyQuestion: z.string(),
  copyAnswer: z.string(),
  copySub: z.string(),
  earthStartScale: scaleField(8),
  earthEndScale: scaleField(8),
  earthScaleEndFrame: frameField(192),
  characterX: positionField(),
  characterY: positionField(),
  characterScale: scaleField(),
  characterWidth: sizeField(),
  characterHeight: sizeField(),
  characterBoil: unitField(),
  characterOpacity: unitField(),
  characterDelayInFrames: frameField(192),
  leadY: positionField(),
  questionY: positionField(),
  answerY: positionField(),
  subY: positionField(),
  leadColor: colorField(),
  questionColor: colorField(),
  answerColor: colorField(),
  subColor: colorField(),
  textParallax: parallaxField(),
  leadDelayInFrames: frameField(192),
  questionDelayInFrames: frameField(192),
  answerDelayInFrames: frameField(192),
  subDelayInFrames: frameField(192),
  fadeToBlackStartFrame: frameField(192),
  ...layerZFields,
  film: FILM_SCHEMA,
});
