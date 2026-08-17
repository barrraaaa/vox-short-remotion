import { Img, interpolate, useCurrentFrame } from "remotion";
import type { CSSProperties, ReactNode } from "react";

/**
 * AshPlume — an animated smoke/ash plume built entirely in code.
 *
 * Replaces the need for a pre-made alpha video. The plume is composed of:
 *  1. 1–3 still plume layers (PNG) that rise, grow, and "boil" over time.
 *  2. Code-generated particle dots that continuously drift upward.
 *  3. Optional blend modes so dark-backed PNGs can be composited with `screen`.
 *
 * All coordinates are relative to the center of the plume box. The component
 * fills its parent's frame; wrap it in an `<Asset>` to position/scale it like
 * any other visual, or set `x`/`y`/`scale` directly.
 *
 * Usage:
 * ```tsx
 * <Asset x={0} y={-300} enter={{ from: "scale", durationInFrames: 60 }}>
 *   <AshPlume
 *     src={staticFile("assets/ash-plume.png")}
 *     width={900}
 *     height={1180}
 *     blendMode="screen"
 *     particleDensity={0.55}
 *   />
 * </Asset>
 * ```
 */

export type AshPlumeProps = {
  /** A still plume/smoke PNG. Black-background PNGs work via `blendMode`. */
  src?: string;
  /** Rendered plume width in px. */
  width?: number;
  /** Rendered plume height in px. */
  height?: number;
  /** Offset from the center of the frame, in px. */
  x?: number;
  /** Offset from the center of the frame, in px. */
  y?: number;
  /** Uniform scale applied to the whole plume. */
  scale?: number;
  /** Overall opacity of the plume. */
  opacity?: number;
  /** Multiply/add extra opacity per layer, e.g. 0.9 = slightly transparent. */
  layerOpacity?: number;
  /**
   * How many plume still layers to stack. Each layer moves slower and
   * more blurred, creating parallax depth. Defaults to 2.
   */
  layers?: number;
  /** 0–1 density of code-generated ash particles. Defaults to 0.5. */
  particleDensity?: number;
  /** Ash color for code-generated particles, e.g. "#D7D1C5". */
  particleColor?: string;
  /** Particle color as an rgba alpha, applied per particle. */
  particleOpacity?: number;
  /** How strongly the plume "boils"/wobbles. Defaults to 1. */
  boilStrength?: number;
  /** Blend mode for compositing the still layers. Defaults to "normal". */
  blendMode?: CSSProperties["mixBlendMode"];
  /** Extra style for the outer container. */
  style?: CSSProperties;
};

type PlumeLayer = {
  risePx: number;
  grow: number;
  blurPx: number;
  layerOpacity: number;
  boilX: number;
  boilY: number;
};

const seededRandom = (seed: number) => {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

export const AshPlume: React.FC<AshPlumeProps> = ({
  src,
  width = 800,
  height = 1000,
  x = 0,
  y = 0,
  scale = 1,
  opacity = 1,
  layerOpacity = 0.9,
  layers = 2,
  particleDensity = 0.5,
  particleColor = "#D7D1C5",
  particleOpacity = 0.55,
  boilStrength = 1,
  blendMode = "normal",
  style,
}) => {
  const frame = useCurrentFrame();

  // The whole effect loops on a 120-frame cycle so it never "ends" and the
  // same particle pattern is stable across preview and render.
  const loop = frame % 120;

  // Rising and growing motion for the still layers.
  const rise = interpolate(loop, [0, 120], [40, -460], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const grow = interpolate(loop, [0, 120], [0.85, 1.25], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const layerConfigs: PlumeLayer[] = Array.from({ length: layers }).map(
    (_, i) => {
      const phase = i * 1.7;
      return {
        risePx: rise * (0.6 + i * 0.2),
        grow: grow * (1 - i * 0.08),
        blurPx: i * 2.5,
        layerOpacity: layerOpacity * (1 - i * 0.18),
        // Slow boil wobble, phase-shifted per layer so the plume never freezes.
        boilX:
          Math.sin((loop / 120) * Math.PI * 2 + phase) * 0.022 * boilStrength,
        boilY:
          Math.sin((loop / 120) * Math.PI * 2 + phase + 1.7) *
          0.03 *
          boilStrength,
      };
    },
  );

  // Deterministic particle field that loops forever.
  const particleCount = Math.round(22 * particleDensity);
  const particles: ReactNode[] = Array.from({ length: particleCount }).map(
    (_, i) => {
      const seed = i * 7.13 + 1.7;
      const sx = seededRandom(seed) - 0.5;
      const sy = seededRandom(seed + 100);
      const travel = seededRandom(seed + 200);
      const size = 10 + seededRandom(seed + 300) * 26;
      const sway = seededRandom(seed + 400) * 60 - 30;
      const p = (loop * 0.06 + travel) % 1;
      const xPos = sx * width * 0.8 + Math.sin(loop * 0.05 + seed) * sway;
      // `sy` varies each particle's start height so the field isn't a single row.
      const yPos = height * (0.5 + sy * 0.25) - p * height * 0.9;
      const dotOpacity = Math.max(0, 1 - p * 1.2) * particleOpacity;

      return (
        <div
          key={i}
          style={{
            position: "absolute",
            left: width / 2 + xPos,
            top: height / 2 - yPos - 40,
            width: size,
            height: size,
            borderRadius: "50%",
            backgroundColor: particleColor,
            opacity: dotOpacity,
            filter: `blur(${3 + p * 6}px)`,
          }}
        />
      );
    },
  );

  const containerStyle: CSSProperties = {
    position: "absolute",
    left: 0,
    top: 0,
    width,
    height,
    transform: `translate(${x}px, ${y}px) scale(${scale})`,
    transformOrigin: "center",
    opacity,
    mixBlendMode: blendMode,
    pointerEvents: "none",
    ...style,
  };

  return (
    <div style={containerStyle}>
      {src
        ? layerConfigs.map((cfg, i) => (
            <Img
              key={i}
              src={src}
              style={{
                position: "absolute",
                left: 0,
                top: 0,
                width,
                height,
                objectFit: "cover",
                transform: `translateY(${cfg.risePx}px) scale(${cfg.grow * (1 + cfg.boilX)}) rotate(${cfg.boilY * 10}deg)`,
                transformOrigin: "50% 100%",
                opacity: cfg.layerOpacity,
                filter: `blur(${cfg.blurPx}px)`,
                mixBlendMode: i === 0 ? "normal" : blendMode,
                translate: "-457.3px -805.7px",
              }}
            />
          ))
        : null}
      {particles}
    </div>
  );
};
