import { interpolate, staticFile, useCurrentFrame } from "remotion";
import { AnimatedText } from "../scene/AnimatedText";
import { Asset } from "../scene/Asset";
import { Image, Video } from "../scene/media";
import { Scene } from "../scene/Scene";
import { FilmLook, type FilmLookProps } from "../scene/elon/filmLook";
import { Counter } from "../scene/elon/treatments";
import { FONT_BODY, FONT_DISPLAY, PALETTE, TEXT_COLUMN } from "../scene/elon/theme";
import { z } from "zod";
import { FILM_SCHEMA, frameField, layerZFields, localeFields, parallaxField, positionField, scaleField, sizeField, unitField } from "../scene/elon/schema";

export type ElonMuskScene02IdProps = {
  locale?: string;
  language?: string;
  copyMiliar?: string;
  copyRupiah?: string;
  // Boss full-screen background + slow push.
  bossBgStartScale?: number;
  bossBgEndScale?: number;
  bossBgPushEndFrame?: number;
  // Money drop (full-screen height, in front of the boss).
  moneyDropY?: number;
  moneyDropOpacity?: number;
  moneyDropScale?: number;
  // Counter: "$800" on top, "MILIAR +" below (appears after the count).
  counterY?: number;
  counterFontSize?: number;
  miliarY?: number;
  miliarFontSize?: number;
  miliarDelayInFrames?: number;
  // Text.
  rupiahY?: number;
  rupiahRotation?: number;
  counterParallax?: number;
  miliarParallax?: number;
  rupiahParallax?: number;
  counterStartFrame?: number;
  rupiahDelayInFrames?: number;
  // Layer stacking.
  backgroundZ?: number;
  midgroundZ?: number;
  textZ?: number;
  foregroundZ?: number;
  /** Film-treatment tuning (grain / scanlines / grade / weave). */
  film?: Partial<FilmLookProps>;
};

/**
 * Scene 2 — Angka. The boss Elon cut-out fills the screen as the background
 * with a slow push; the money drop plays full-height in front of him. All
 * motion lives in the text: "$800" counts up, "MILIAR +" pops in after the
 * count finishes, and the rupiah conversion scales in as a marigold card.
 * Film treatment is kept on top of everything.
 */
export const ElonMuskScene02Id: React.FC<ElonMuskScene02IdProps> = ({
  locale = "id-ID",
  language = "Indonesian",
  copyMiliar = "MILIAR +",
  copyRupiah = "≈ 14.000 TRILIUN RUPIAH",
  bossBgStartScale = 1.0,
  bossBgEndScale = 1.08,
  bossBgPushEndFrame = 200,
  moneyDropY = 0,
  moneyDropOpacity = 0.55,
  moneyDropScale = 3,
  counterY = 460,
  counterFontSize = 170,
  miliarY = 570,
  miliarFontSize = 60,
  miliarDelayInFrames = 147,
  rupiahY = 700,
  rupiahRotation = -2,
  counterParallax = 0.4,
  miliarParallax = 0.4,
  rupiahParallax = 0.4,
  counterStartFrame = 107,
  rupiahDelayInFrames = 196,
  backgroundZ = 0,
  midgroundZ = 1,
  textZ = 2,
  foregroundZ = 3,
  film,
}) => {
  void locale;
  void language;
  const frame = useCurrentFrame();
  const bgScale = interpolate(
    frame,
    [0, bossBgPushEndFrame],
    [bossBgStartScale, bossBgEndScale],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <FilmLook {...film}>
      <Scene
        backgroundColor={PALETTE.bg}
        backgroundZ={backgroundZ}
        midgroundZ={midgroundZ}
        textZ={textZ}
        foregroundZ={foregroundZ}
        background={
          <Asset x={0} y={0} scale={bgScale}>
            <Image
              src={staticFile("assets/elon-musk/elon-boss.png")}
              width={1080}
              height={1920}
            />
          </Asset>
        }
        midground={
          <>
            {/* Money drop VFX — 16:9 alpha WebM scaled up to full screen height. */}
            <Asset x={0} y={moneyDropY} scale={moneyDropScale} opacity={moneyDropOpacity}>
              <Video
                src={staticFile("assets/elon-musk/money-drop-alpha.webm")}
                width={1920}
                height={1080}
                muted
                loop
              />
            </Asset>
          </>
        }
        foreground={<></>}
      >
        {/* The dollar figure counts up on "delapan ratus miliar dolar" (107). */}
        <Asset x={0} y={counterY} parallax={counterParallax}>
          <Counter
            from={0}
            to={800}
            prefix="$"
            suffix=""
            startFrame={counterStartFrame}
            durationInFrames={40}
            fontSize={counterFontSize}
            color={PALETTE.marigold}
            fontFamily={FONT_DISPLAY}
          />
        </Asset>
        {/* "MILIAR +" lands after the counter reaches 800. */}
        <Asset
          x={0}
          y={miliarY}
          parallax={miliarParallax}
          enter={{ from: "fade", durationInFrames: 20, delayInFrames: miliarDelayInFrames }}
        >
          <AnimatedText
            text={copyMiliar}
            fontSize={miliarFontSize}
            color={PALETTE.marigold}
            fontWeight={400}
            fontFamily={FONT_DISPLAY}
            letterSpacing={2}
          />
        </Asset>
        {/* Rupiah conversion scales in as a marigold card on "empat belas ribu triliun rupiah" (196). */}
        <Asset
          x={0}
          y={rupiahY}
          rotation={rupiahRotation}
          parallax={rupiahParallax}
          enter={{ from: "scale", distance: 60, durationInFrames: 26, delayInFrames: rupiahDelayInFrames }}
        >
          <div
            style={{
              background: PALETTE.marigold,
              border: `2px solid ${PALETTE.marigoldDeep}`,
              borderRadius: 10,
              padding: "18px 34px",
              boxShadow: "0 10px 26px rgba(22,17,13,0.25)",
            }}
          >
            <AnimatedText
              text={copyRupiah}
              fontSize={54}
              color={PALETTE.text}
              fontWeight={600}
              fontFamily={FONT_BODY}
              letterSpacing={1}
              maxWidth={TEXT_COLUMN}
              wordGapInFrames={3}
              lineHeight={1.2}
            />
          </div>
        </Asset>
      </Scene>
    </FilmLook>
  );
};

/**
 * Studio schema — drives the props editor so position, size, scale, zoom and
 * timings are adjustable from Remotion Studio (drag-to-change + min/max).
 */
export const ElonMuskScene02IdSchema = z.object({
  ...localeFields,
  copyMiliar: z.string(),
  copyRupiah: z.string(),
  bossBgStartScale: scaleField(),
  bossBgEndScale: scaleField(),
  bossBgPushEndFrame: frameField(276),
  moneyDropY: positionField(),
  moneyDropOpacity: unitField(),
  moneyDropScale: scaleField(6),
  counterY: positionField(),
  counterFontSize: sizeField(400),
  miliarY: positionField(),
  miliarFontSize: sizeField(400),
  miliarDelayInFrames: frameField(276),
  rupiahY: positionField(),
  rupiahRotation: z.number().min(-45).max(45),
  counterParallax: parallaxField(),
  miliarParallax: parallaxField(),
  rupiahParallax: parallaxField(),
  counterStartFrame: frameField(276),
  rupiahDelayInFrames: frameField(276),
  ...layerZFields,
  film: FILM_SCHEMA,
});
