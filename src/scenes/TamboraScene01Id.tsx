import { staticFile } from "remotion";
import { AnimatedText } from "../scene/AnimatedText";
import { Asset } from "../scene/Asset";
import { AshPlume } from "../scene/AshPlume";
import { Bar } from "../scene/elements";
import { Image } from "../scene/media";
import { Scene } from "../scene/Scene";
import { AshFlicker, DrawRing, DriftParticles, SignatureStroke, Vignette } from "../scene/tambora/treatments";
import { FONT_BODY, FONT_DISPLAY, PALETTE, TEXT_COLUMN } from "../scene/tambora/theme";

export type TamboraScene01IdProps = {
  locale?: string;
  language?: string;
  copyPhraseOne?: string;
  copyPhraseTwo?: string;
  sumbawaMapX?: number;
  sumbawaMapY?: number;
  sumbawaMapScale?: number;
  sumbawaMapOpacity?: number;
  mountainX?: number;
  mountainY?: number;
  mountainScale?: number;
  strokeOffsetX?: number;
  plumeY?: number;
  plumeScale?: number;
  plumeOpacity?: number;
  plumeLayers?: number;
  plumeParticleDensity?: number;
  ringsY?: number;
  ringsOpacity?: number;
  mapParallax?: number;
  mountainParallax?: number;
  plumeParallax?: number;
  ringsParallax?: number;
  textParallax?: number;
  underlineParallax?: number;
  phraseOneY?: number;
  phraseTwoY?: number;
  flickerStartFrame?: number;
  backgroundZ?: number;
  midgroundZ?: number;
  textZ?: number;
  foregroundZ?: number;
};

export const TamboraScene01Id: React.FC<TamboraScene01IdProps> = ({
  locale = "id-ID",
  language = "Indonesian",
  copyPhraseOne = "Bayangkan sebuah gunung di Sumbawa",
  copyPhraseTwo = "cuaca dunia",
  sumbawaMapX = 0,
  sumbawaMapY = 430,
  sumbawaMapScale = 0.86,
  sumbawaMapOpacity = 0.92,
  mountainX = 0,
  mountainY = 30,
  mountainScale = 2,
  strokeOffsetX = -16,
  plumeY = -300,
  plumeScale = 0.9,
  plumeOpacity = 0.86,
  plumeLayers = 2,
  plumeParticleDensity = 0.55,
  ringsY = -60,
  ringsOpacity = 0.22,
  mapParallax = 0.35,
  mountainParallax = 0.5,
  plumeParallax = 0.75,
  ringsParallax = 0.25,
  textParallax = 0.35,
  underlineParallax = 0.5,
  phraseOneY = -560,
  phraseTwoY = 600,
  flickerStartFrame = 315,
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
          src={staticFile("assets/tambora/tambora-background-obsidian.png")}
          width={1080}
          height={1920}
        />
      }
      midground={
        <>
          {/* Sumbawa island silhouette — fade in 36f. */}
          <Asset
            x={sumbawaMapX}
            y={sumbawaMapY}
            scale={sumbawaMapScale}
            opacity={sumbawaMapOpacity}
            parallax={mapParallax}
            enter={{ from: "fade", durationInFrames: 36, delayInFrames: 0 }}
          >
            <Image
              src={staticFile("assets/tambora/sumbawa-map.png")}
              width={760}
              height={620}
            />
          </Asset>
          {/* Tambora cone with the signature magma-red stroke behind it. */}
          <Asset
            x={mountainX}
            y={mountainY}
            scale={mountainScale}
            parallax={mountainParallax}
            enter={{ from: "bottom", distance: 260, durationInFrames: 42, delayInFrames: 18 }}
          >
            <div style={{ position: "relative", width: 760, height: 760 }}>
              <SignatureStroke
                src={staticFile("assets/tambora/tambora-silhouette.png")}
                width={760}
                height={760}
                offsetX={strokeOffsetX}
              />
              <Image
                src={staticFile("assets/tambora/tambora-silhouette.png")}
                width={760}
                height={760}
              />
            </div>
          </Asset>
          {/* Code-generated ash plume (was alpha video) — scales in 48–150f. */}
          <Asset
            x={0}
            y={plumeY}
            scale={plumeScale}
            opacity={plumeOpacity}
            parallax={plumeParallax}
            enter={{ from: "scale", durationInFrames: 102, delayInFrames: 48 }}
          >
            <AshPlume
              src={staticFile("assets/tambora/ash-plume-still.png")}
              width={900}
              height={1180}
              layers={plumeLayers}
              particleDensity={plumeParticleDensity}
              particleColor="#D7D1C5"
              particleOpacity={0.5}
              boilStrength={1}
              blendMode="screen"
            />
          </Asset>
          {/* Faint latitude rings draw as the copy shifts to global scale. */}
          <Asset x={0} y={ringsY} opacity={ringsOpacity} parallax={ringsParallax}>
            <div style={{ position: "relative", width: 860, height: 860 }}>
              <DrawRing
                size={460}
                thickness={2}
                color={PALETTE.cold}
                startFrame={250}
                durationInFrames={48}
                style={{ position: "absolute", left: 200, top: 200 }}
              />
              <DrawRing
                size={640}
                thickness={1.5}
                color={PALETTE.cold}
                startFrame={262}
                durationInFrames={36}
                opacity={0.7}
                style={{ position: "absolute", left: 110, top: 110 }}
              />
              <DrawRing
                size={820}
                thickness={1}
                color={PALETTE.cold}
                startFrame={274}
                durationInFrames={24}
                opacity={0.5}
                style={{ position: "absolute", left: 20, top: 20 }}
              />
            </div>
          </Asset>
        </>
      }
      foreground={
        <>
          {/* Ash flecks crossing the lower third, fading during the final pause. */}
          <DriftParticles
            count={16}
            color={PALETTE.ash}
            opacity={0.4}
            minSize={5}
            maxSize={14}
            blur={3}
            yMin={-500}
            yMax={-200}
            speed={0.9}
            fadeOutStartFrame={298}
            fadeOutDurationInFrames={25}
          />
          {/* Sulfur underline that draws beneath "cuaca dunia". */}
          <Asset
            x={0}
            y={phraseTwoY + 110}
            parallax={underlineParallax}
            enter={{ from: "scale", durationInFrames: 30, delayInFrames: 285, damping: 200 }}
          >
            <Bar width={360} height={7} color={PALETTE.sulfur} radius={4} />
          </Asset>
          <Vignette intensity={0.9} />
          {/* 4f magma-red ash flicker leading into the hard cut at frame 323. */}
          <AshFlicker
            startFrame={flickerStartFrame}
            durationInFrames={8}
            color={PALETTE.magma}
            intensity={0.22}
          />
        </>
      }
    >
      {/* Opening line — soft word-by-word rise 24–79f on the "Sumbawa" anchor. */}
      <Asset x={0} y={phraseOneY} parallax={textParallax}>
        <AnimatedText
          text={copyPhraseOne}
          fontSize={56}
          color={PALETTE.ash}
          fontWeight={600}
          fontFamily={FONT_BODY}
          maxWidth={TEXT_COLUMN}
          lineHeight={1.3}
          letterSpacing={0.5}
          wordGapInFrames={7}
          enterFrom="bottom"
          riseDistance={34}
          durationInFrames={55}
          delayInFrames={24}
        />
      </Asset>
      {/* "cuaca dunia" — display face, slams in with overshoot on the anchor. */}
      <Asset
        x={0}
        y={phraseTwoY}
        parallax={textParallax + 0.1}
        enter={{ from: "scale", durationInFrames: 35, delayInFrames: 263, damping: 40, stiffness: 160 }}
      >
        <AnimatedText
          text={copyPhraseTwo}
          fontSize={96}
          color={PALETTE.sulfur}
          fontWeight={400}
          fontFamily={FONT_DISPLAY}
          letterSpacing={2}
          wordGapInFrames={5}
        />
      </Asset>
    </Scene>
  );
};
