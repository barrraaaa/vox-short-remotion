import { staticFile } from "remotion";
import { AnimatedText } from "../scene/AnimatedText";
import { Asset } from "../scene/Asset";
import { Image } from "../scene/media";
import { Scene } from "../scene/Scene";
import { FilmLook, type FilmLookProps } from "../scene/elon/filmLook";
import { RedSlash } from "../scene/elon/treatments";
import { FONT_BODY, FONT_DISPLAY, PALETTE, TEXT_COLUMN } from "../scene/elon/theme";
import { z } from "zod";
import { FILM_SCHEMA, frameField, layerZFields, localeFields, parallaxField, positionField, scaleField, sizeField, unitField } from "../scene/elon/schema";

export type ElonMuskScene03IdProps = {
  locale?: string;
  language?: string;
  copyDenied?: string;
  copyHeadline?: string;
  // Background (wall.jpg — full-height).
  wallScale?: number;
  // Character (elon-full-body, appears first).
  characterX?: number;
  characterY?: number;
  characterScale?: number;
  characterWidth?: number;
  characterHeight?: number;
  characterBoil?: number;
  characterDelayInFrames?: number;
  // Tesla — logo to the left, car behind-left of the character.
  teslaLogoX?: number;
  teslaLogoY?: number;
  teslaLogoWidth?: number;
  teslaLogoHeight?: number;
  teslaLogoScale?: number;
  carX?: number;
  carY?: number;
  carWidth?: number;
  carHeight?: number;
  carScale?: number;
  teslaDelayInFrames?: number;
  // SpaceX — logo to the right, rocket behind-right of the character.
  spacexLogoX?: number;
  spacexLogoY?: number;
  spacexLogoWidth?: number;
  spacexLogoHeight?: number;
  spacexLogoScale?: number;
  rocketX?: number;
  rocketY?: number;
  rocketWidth?: number;
  rocketHeight?: number;
  rocketScale?: number;
  spacexDelayInFrames?: number;
  // Text.
  deniedY?: number;
  headlineY?: number;
  textParallax?: number;
  slashParallax?: number;
  slashDelayInFrames?: number;
  headlineDelayInFrames?: number;
  // Layer stacking.
  backgroundZ?: number;
  midgroundZ?: number;
  textZ?: number;
  foregroundZ?: number;
  /** Film-treatment tuning (grain / scanlines / grade / weave). */
  film?: Partial<FilmLookProps>;
};

/**
 * Scene 3 — Sumber kekayaan. A wall background with Elon as a full-body
 * character front and centre. Once he lands, the Tesla logo (left) and car
 * (behind-left) stage in, then the SpaceX logo (right) and rocket
 * (behind-right). The "BUKAN UANG TUNAI" caption is struck red on the
 * "bukan uang tunai" beat and the "NILAI SAHAM" headline confirms.
 */
export const ElonMuskScene03Id: React.FC<ElonMuskScene03IdProps> = ({
  locale = "id-ID",
  language = "Indonesian",
  copyDenied = "BUKAN UANG TUNAI",
  copyHeadline = "NILAI SAHAM",
  wallScale = 4.1,
  characterX = 0,
  characterY = 600,
  characterScale = 2,
  characterWidth = 600,
  characterHeight = 994,
  characterBoil = 0.5,
  characterDelayInFrames = 0,
  teslaLogoX = -300,
  teslaLogoY = -240,
  teslaLogoWidth = 280,
  teslaLogoHeight = 93,
  teslaLogoScale = 1.3,
  carX = -200,
  carY = -10,
  carWidth = 480,
  carHeight = 217,
  carScale = 1.4,
  teslaDelayInFrames = 35,
  spacexLogoX = 350,
  spacexLogoY = -240,
  spacexLogoWidth = 280,
  spacexLogoHeight = 93,
  spacexLogoScale = 1.5,
  rocketX = 210,
  rocketY = -100,
  rocketWidth = 300,
  rocketHeight = 400,
  rocketScale = 2,
  spacexDelayInFrames = 65,
  deniedY = -600,
  headlineY = -520,
  textParallax = 0.4,
  slashParallax = 1,
  slashDelayInFrames = 45,
  headlineDelayInFrames = 151,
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
            {/* Tesla car — behind-left of the character. */}
            <Asset
              x={carX}
              y={carY}
              scale={carScale}
              enter={{ from: "fade", durationInFrames: 20, delayInFrames: teslaDelayInFrames }}
            >
              <Image
                src={staticFile("assets/elon-musk/tesla-car.png")}
                width={carWidth}
                height={carHeight}
              />
            </Asset>
            {/* SpaceX rocket — behind-right of the character. */}
            <Asset
              x={rocketX}
              y={rocketY}
              scale={rocketScale}
              enter={{ from: "fade", durationInFrames: 20, delayInFrames: spacexDelayInFrames }}
            >
              <Image
                src={staticFile("assets/elon-musk/spacex-rocket.png")}
                width={rocketWidth}
                height={rocketHeight}
              />
            </Asset>
            {/* Elon full-body — the character, front and centre (in front of car/rocket). */}
            <Asset
              x={characterX}
              y={characterY}
              scale={characterScale}
              boil={characterBoil}
              enter={{ from: "fade", durationInFrames: 25, delayInFrames: characterDelayInFrames }}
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
          <Asset x={0} y={deniedY} parallax={slashParallax}>
            <RedSlash width={560} startFrame={slashDelayInFrames} durationInFrames={20} rotation={-8} />
          </Asset>
        }
      >
        {/* Tesla logo — to the left of the character. */}
        <Asset
          x={teslaLogoX}
          y={teslaLogoY}
          scale={teslaLogoScale}
          parallax={textParallax}
          enter={{ from: "scale", durationInFrames: 18, delayInFrames: teslaDelayInFrames }}
        >
          <Image
            src={staticFile("assets/elon-musk/tesla-logo.png")}
            width={teslaLogoWidth}
            height={teslaLogoHeight}
          />
        </Asset>
        {/* SpaceX logo — to the right of the character. */}
        <Asset
          x={spacexLogoX}
          y={spacexLogoY}
          scale={spacexLogoScale}
          parallax={textParallax}
          enter={{ from: "scale", durationInFrames: 18, delayInFrames: spacexDelayInFrames }}
        >
          <Image
            src={staticFile("assets/elon-musk/spacex-logo.png")}
            width={spacexLogoWidth}
            height={spacexLogoHeight}
          />
        </Asset>
        {/* Denied caption rises, then gets struck red. */}
        <Asset x={0} y={deniedY} parallax={textParallax}>
          <AnimatedText
            text={copyDenied}
            fontSize={64}
            color={PALETTE.text}
            fontWeight={700}
            fontFamily={FONT_BODY}
            letterSpacing={4}
            maxWidth={TEXT_COLUMN}
            wordGapInFrames={3}
            enterFrom="bottom"
            riseDistance={40}
            durationInFrames={24}
            delayInFrames={0}
          />
        </Asset>
        {/* Headline confirms on "yang ia miliki". */}
        <Asset x={0} y={headlineY} parallax={textParallax}>
          <AnimatedText
            text={copyHeadline}
            fontSize={96}
            color={PALETTE.text}
            fontWeight={400}
            fontFamily={FONT_DISPLAY}
            letterSpacing={4}
            maxWidth={TEXT_COLUMN}
            wordGapInFrames={1}
            enterFrom="bottom"
            riseDistance={50}
            durationInFrames={26}
            delayInFrames={headlineDelayInFrames}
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
export const ElonMuskScene03IdSchema = z.object({
  ...localeFields,
  copyDenied: z.string(),
  copyHeadline: z.string(),
  wallScale: scaleField(8),
  characterX: positionField(),
  characterY: positionField(),
  characterScale: scaleField(),
  characterWidth: sizeField(),
  characterHeight: sizeField(),
  characterBoil: unitField(),
  characterDelayInFrames: frameField(211),
  teslaLogoX: positionField(),
  teslaLogoY: positionField(),
  teslaLogoWidth: sizeField(),
  teslaLogoHeight: sizeField(),
  teslaLogoScale: scaleField(),
  carX: positionField(),
  carY: positionField(),
  carWidth: sizeField(),
  carHeight: sizeField(),
  carScale: scaleField(),
  teslaDelayInFrames: frameField(211),
  spacexLogoX: positionField(),
  spacexLogoY: positionField(),
  spacexLogoWidth: sizeField(),
  spacexLogoHeight: sizeField(),
  spacexLogoScale: scaleField(),
  rocketX: positionField(),
  rocketY: positionField(),
  rocketWidth: sizeField(),
  rocketHeight: sizeField(),
  rocketScale: scaleField(),
  spacexDelayInFrames: frameField(211),
  deniedY: positionField(),
  headlineY: positionField(),
  textParallax: parallaxField(),
  slashParallax: parallaxField(),
  slashDelayInFrames: frameField(211),
  headlineDelayInFrames: frameField(211),
  ...layerZFields,
  film: FILM_SCHEMA,
});
