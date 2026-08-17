import { interpolate, staticFile, useCurrentFrame } from "remotion";
import { AnimatedText } from "../scene/AnimatedText";
import { Asset } from "../scene/Asset";
import { Image, Video } from "../scene/media";
import { Scene } from "../scene/Scene";
import { FilmLook, type FilmLookProps } from "../scene/elon/filmLook";
import { EmphasisRing, MotionBlurBurst } from "../scene/elon/treatments";
import { BG_GRADIENT, FONT_BODY, FONT_DISPLAY, PALETTE, TEXT_COLUMN } from "../scene/elon/theme";
import { z } from "zod";
import { FILM_SCHEMA, frameField, layerZFields, localeFields, parallaxField, positionField, scaleField, sizeField, unitField } from "../scene/elon/schema";

export type ElonMuskScene01IdProps = {
  locale?: string;
  language?: string;
  // Copy.
  copyHeadline?: string;
  copySub?: string;
  // Camera choreography (weld → zoom-through → frame flies out).
  startScale?: number;
  pushScale?: number;
  zoomScale?: number;
  pushEndFrame?: number;
  zoomEndFrame?: number;
  detachFrame?: number;
  settleFrame?: number;
  frameFlyScale?: number;
  // Sky (back of the diorama). `X/Y` = before the push, `XEnd/YEnd` = after.
  skyX?: number;
  skyY?: number;
  skyXEnd?: number;
  skyYEnd?: number;
  skyWidth?: number;
  skyHeight?: number;
  // SpaceX HQ (midground of the diorama).
  hqX?: number;
  hqY?: number;
  hqXEnd?: number;
  hqYEnd?: number;
  hqWidth?: number;
  hqHeight?: number;
  // Young Elon (foreground of the diorama).
  portraitX?: number;
  portraitY?: number;
  portraitXEnd?: number;
  portraitYEnd?: number;
  portraitWidth?: number;
  portraitHeight?: number;
  portraitBoil?: number;
  // Gold frame (welded, then flies out).
  frameX?: number;
  frameY?: number;
  frameXEnd?: number;
  frameYEnd?: number;
  frameWidth?: number;
  frameHeight?: number;
  dioramaParallax?: number;
  // Text.
  headlineY?: number;
  subY?: number;
  textParallax?: number;
  headlineDelayInFrames?: number;
  subDelayInFrames?: number;
  // Emphasis ring (drawn behind the headline).
  ringOffsetY?: number;
  ringWidth?: number;
  ringHeight?: number;
  ringRotation?: number;
  ringStrokeWidth?: number;
  ringStartFrame?: number;
  ringDurationInFrames?: number;
  ringOpacity?: number;
  // Motion-blur burst.
  blurStartFrame?: number;
  blurPeakFrame?: number;
  blurEndFrame?: number;
  blurMax?: number;
  // Layer stacking.
  backgroundZ?: number;
  midgroundZ?: number;
  textZ?: number;
  foregroundZ?: number;
  /** Film-treatment tuning (grain / scanlines / grade / weave). */
  film?: Partial<FilmLookProps>;
};

/**
 * Scene 1 — Pembuka. A live framed diorama — sky video (back), SpaceX HQ
 * (mid), young Elon (front) — hangs in a gold frame on paper. The camera
 * flies through the frame: the frame detaches and the three layers scale up
 * to fill the screen, then the headline lands with a marigold ring drawn in
 * behind it. Every layer's position drifts from its `X/Y` (before the push)
 * to `XEnd/YEnd` (once the zoom completes), so the whole move is
 * choreographable from Studio.
 */
export const ElonMuskScene01Id: React.FC<ElonMuskScene01IdProps> = ({
  locale = "id-ID",
  language = "Indonesian",
  copyHeadline = "Seberapa Kaya",
  copySub = "Orang terkaya di dunia?",
  startScale = 0.55,
  pushScale = 0.65,
  zoomScale = 1.7,
  pushEndFrame = 46,
  zoomEndFrame = 76,
  detachFrame = 62,
  settleFrame = 84,
  frameFlyScale = 2.4,
  skyX = 0,
  skyY = 0,
  skyXEnd = 0,
  skyYEnd = 0,
  skyWidth = 700,
  skyHeight = 1200,
  hqX = 0,
  hqY = 145,
  hqXEnd = 0,
  hqYEnd = 250,
  hqWidth = 780,
  hqHeight = 520,
  portraitX = 70,
  portraitY = 120,
  portraitXEnd = 120,
  portraitYEnd = 510,
  portraitWidth = 500,
  portraitHeight = 643,
  portraitBoil = 0.5,
  frameX = 0,
  frameY = 0,
  frameXEnd = 0,
  frameYEnd = 0,
  frameWidth = 900,
  frameHeight = 1200,
  dioramaParallax = 0,
  headlineY = -480,
  subY = -240,
  textParallax = 0.35,
  headlineDelayInFrames = 62,
  subDelayInFrames = 107,
  ringOffsetY = 0,
  ringWidth = 760,
  ringHeight = 380,
  ringRotation = -2,
  ringStrokeWidth = 6,
  ringStartFrame = 92,
  ringDurationInFrames = 18,
  ringOpacity = 0.9,
  blurStartFrame = 54,
  blurPeakFrame = 61,
  blurEndFrame = 72,
  blurMax = 9,
  backgroundZ = 0,
  midgroundZ = 1,
  textZ = 2,
  foregroundZ = 3,
  film,
}) => {
  void locale;
  void language;
  const frame = useCurrentFrame();

  // Camera: slow push, then accelerate through the frame.
  const sceneScale = interpolate(
    frame,
    [0, pushEndFrame, zoomEndFrame],
    [startScale, pushScale, zoomScale],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  // The frame rides the scene (welded) until detach, then flies out.
  const sceneAtDetach = interpolate(
    detachFrame,
    [0, pushEndFrame, zoomEndFrame],
    [startScale, pushScale, zoomScale],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const frameScale =
    frame <= detachFrame
      ? sceneScale
      : interpolate(frame, [detachFrame, settleFrame], [sceneAtDetach, frameFlyScale], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
  const frameOpacity = interpolate(
    frame,
    [detachFrame, settleFrame],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  // Every layer drifts from its start position to its end position across the
  // zoom-through, with a gentle cosine ease.
  const drift = (start: number, end: number) =>
    interpolate(frame, [pushEndFrame, zoomEndFrame], [start, end], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: (t: number) => 0.5 - 0.5 * Math.cos(t * Math.PI),
    });

  const skyXNow = drift(skyX, skyXEnd);
  const skyYNow = drift(skyY, skyYEnd);
  const hqXNow = drift(hqX, hqXEnd);
  const hqYNow = drift(hqY, hqYEnd);
  const portraitXNow = drift(portraitX, portraitXEnd);
  const portraitYNow = drift(portraitY, portraitYEnd);
  const frameXNow = drift(frameX, frameXEnd);
  const frameYNow = drift(frameY, frameYEnd);

  return (
    <FilmLook {...film}>
      <Scene
        backgroundColor={PALETTE.bg}
        backgroundZ={backgroundZ}
        midgroundZ={midgroundZ}
        textZ={textZ}
        foregroundZ={foregroundZ}
        background={
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: BG_GRADIENT(0.08),
            }}
          />
        }
        midground={
          <>
            {/* Sky video — the back of the diorama (welded). */}
            <Asset x={skyXNow} y={skyYNow} scale={sceneScale} parallax={dioramaParallax}>
              <Video
                src={staticFile("assets/elon-musk/sky-portrait.mp4")}
                width={skyWidth}
                height={skyHeight}
                muted
                loop
              />
            </Asset>
            {/* SpaceX HQ — the midground of the diorama (welded). */}
            <Asset x={hqXNow} y={hqYNow} scale={sceneScale} parallax={dioramaParallax}>
              <Image
                src={staticFile("assets/elon-musk/spaceX-HQ.png")}
                width={hqWidth}
                height={hqHeight}
              />
            </Asset>
            {/* Young Elon — the foreground of the diorama (welded, boils). */}
            <Asset
              x={portraitXNow}
              y={portraitYNow}
              scale={sceneScale}
              boil={portraitBoil}
              parallax={dioramaParallax}
            >
              <Image
                src={staticFile("assets/elon-musk/elon-s1-portrait.png")}
                width={portraitWidth}
                height={portraitHeight}
              />
            </Asset>
            {/* Gold frame — welded, then detaches and flies out past the edges. */}
            <Asset
              x={frameXNow}
              y={frameYNow}
              scale={frameScale}
              opacity={frameOpacity}
              parallax={dioramaParallax}
            >
              <Image
                src={staticFile("assets/elon-musk/elon-s1-frame.png")}
                width={frameWidth}
                height={frameHeight}
              />
            </Asset>
          </>
        }
        foreground={
          <MotionBlurBurst
            startFrame={blurStartFrame}
            peakFrame={blurPeakFrame}
            endFrame={blurEndFrame}
            maxBlur={blurMax}
          />
        }
      >
        {/* Emphasis ring — strokes itself in behind the headline once it lands. */}
        <Asset x={0} y={headlineY + ringOffsetY} parallax={textParallax}>
          <EmphasisRing
            width={ringWidth}
            height={ringHeight}
            strokeWidth={ringStrokeWidth}
            rotation={ringRotation}
            startFrame={ringStartFrame}
            durationInFrames={ringDurationInFrames}
            opacity={ringOpacity}
          />
        </Asset>
        {/* Headline rises word-by-word on "seberapa kaya" (62). */}
        <Asset x={0} y={headlineY} parallax={textParallax}>
          <AnimatedText
            text={copyHeadline}
            fontSize={120}
            color={PALETTE.text}
            fontWeight={400}
            fontFamily={FONT_DISPLAY}
            letterSpacing={2}
            maxWidth={TEXT_COLUMN}
            wordGapInFrames={5}
            enterFrom="bottom"
            riseDistance={60}
            durationInFrames={30}
            delayInFrames={headlineDelayInFrames}
          />
        </Asset>
        {/* Subheadline fades in on "dunia" (107). */}
        <Asset x={0} y={subY} parallax={textParallax}>
          <AnimatedText
            text={copySub}
            fontSize={52}
            color={PALETTE.text}
            fontWeight={600}
            fontFamily={FONT_BODY}
            letterSpacing={1}
            maxWidth={TEXT_COLUMN}
            wordGapInFrames={4}
            enterFrom="fade"
            durationInFrames={20}
            delayInFrames={subDelayInFrames}
          />
        </Asset>
      </Scene>
    </FilmLook>
  );
};

/**
 * Studio schema — drives the props editor so position, size, scale, zoom and
 * timings are adjustable from Remotion Studio (drag-to-change + min/max).
 */
export const ElonMuskScene01IdSchema = z.object({
  ...localeFields,
  copyHeadline: z.string(),
  copySub: z.string(),
  startScale: scaleField(),
  pushScale: scaleField(),
  zoomScale: scaleField(4),
  pushEndFrame: frameField(154),
  zoomEndFrame: frameField(154),
  detachFrame: frameField(154),
  settleFrame: frameField(154),
  frameFlyScale: scaleField(6),
  skyX: positionField(),
  skyY: positionField(),
  skyXEnd: positionField(),
  skyYEnd: positionField(),
  skyWidth: sizeField(),
  skyHeight: sizeField(),
  hqX: positionField(),
  hqY: positionField(),
  hqXEnd: positionField(),
  hqYEnd: positionField(),
  hqWidth: sizeField(),
  hqHeight: sizeField(),
  portraitX: positionField(),
  portraitY: positionField(),
  portraitXEnd: positionField(),
  portraitYEnd: positionField(),
  portraitWidth: sizeField(),
  portraitHeight: sizeField(),
  portraitBoil: unitField(),
  frameX: positionField(),
  frameY: positionField(),
  frameXEnd: positionField(),
  frameYEnd: positionField(),
  frameWidth: sizeField(),
  frameHeight: sizeField(),
  dioramaParallax: parallaxField(),
  headlineY: positionField(),
  subY: positionField(),
  textParallax: parallaxField(),
  headlineDelayInFrames: frameField(154),
  subDelayInFrames: frameField(154),
  ringOffsetY: positionField(),
  ringWidth: sizeField(),
  ringHeight: sizeField(),
  ringRotation: z.number().min(-45).max(45),
  ringStrokeWidth: sizeField(60),
  ringStartFrame: frameField(154),
  ringDurationInFrames: frameField(154),
  ringOpacity: unitField(),
  blurStartFrame: frameField(154),
  blurPeakFrame: frameField(154),
  blurEndFrame: frameField(154),
  blurMax: unitField(20),
  ...layerZFields,
  film: FILM_SCHEMA,
});
