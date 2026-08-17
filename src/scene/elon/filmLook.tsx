import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";

/**
 * The film-treatment engine (from the Netflix-reel reference study).
 *
 * Wrapping any scene in <FilmLook> gives it the aged-film identity:
 *   - grain (SVG turbulence, stepped at the posterize rate)
 *   - vertical scan lines (1.6px ink at 16%, repeating 8px, blurred 0.7px)
 *   - edge vignette (radial, clear until ~55%, fades to black)
 *   - grade (saturate / contrast / sepia / brightness, all tunable)
 *   - gate-weave (whole frame stepped jitter ~5px at 12fps, scaled 1.012 so
 *     no edge is ever revealed)
 *
 * Everything rides the posterize step, so the treatment stutters like
 * stop-motion instead of gliding. Every layer has a toggle/amount prop so it
 * can be dialed per scene from Remotion Studio.
 */

/** Snap a frame to a lower-fps step (the 12fps stop-motion stutter). */
export const posterize = (frame: number, stepFps = 12): number => {
  const step = FORMAT_FPS / stepFps;
  return Math.floor(frame / step) * step;
};

const FORMAT_FPS = 30;

/** Current frame snapped to `stepFps` steps. */
export const usePosterizedFrame = (stepFps = 12): number => {
  const frame = useCurrentFrame();
  return posterize(frame, stepFps);
};

/** Deterministic pseudo-random 0..1 from a number (sin-hash). */
const hash = (n: number): number => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
  return x - Math.floor(x);
};

/**
 * Character boil — subtle breathe (scale) + sway (rotation) so a static
 * cut-out/photo feels alive. Snapped to the posterize step like everything
 * else. Returns transforms to spread onto your element.
 */
export const useBoil = ({
  speed = 1,
  strength = 1,
  phase = 0,
  stepFps = 12,
}: {
  speed?: number;
  strength?: number;
  phase?: number;
  stepFps?: number;
} = {}): { scale: number; rotate: number } => {
  const f = usePosterizedFrame(stepFps);
  const breathe =
    1 + Math.sin((f / 88) * Math.PI * 2 * speed + phase) * 0.006 * strength;
  const sway =
    Math.sin((f / 132) * Math.PI * 2 * speed * 0.7 + phase) * 0.55 * strength;
  return { scale: breathe, rotate: sway };
};

export type FilmLookProps = {
  children?: React.ReactNode;
  /** Grain opacity 0..1 (0 = off). */
  grain?: number;
  /** Vertical scan lines. */
  scanlines?: boolean;
  /** Edge vignette opacity 0..1 (0 = off). */
  vignette?: number;
  saturate?: number;
  contrast?: number;
  sepia?: number;
  brightness?: number;
  /** Gate-weave amount 0..1 (0 = off). */
  weave?: number;
  /** Posterize step for the grain + weave (default 12fps). */
  posterizeFps?: number;
};

/** The reference treatment defaults — tune per scene via props. */
export const DEFAULT_FILM = {
  grain: 0.1,
  scanlines: true,
  vignette: 0,
  saturate: 0.86,
  contrast: 1.08,
  sepia: 0.16,
  brightness: 0.95,
  weave: 1,
} as const;

/** Grayscale fractal-noise tile, URL-encoded for CSS background-image. */
const GRAIN_TILE = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`;

export const FilmLook: React.FC<FilmLookProps> = ({
  children,
  grain = DEFAULT_FILM.grain,
  scanlines = DEFAULT_FILM.scanlines,
  vignette = DEFAULT_FILM.vignette,
  saturate = DEFAULT_FILM.saturate,
  contrast = DEFAULT_FILM.contrast,
  sepia = DEFAULT_FILM.sepia,
  brightness = DEFAULT_FILM.brightness,
  weave = DEFAULT_FILM.weave,
  posterizeFps = 12,
}) => {
  const f = usePosterizedFrame(posterizeFps);

  // Gate-weave: stepped jitter (two incommensurate sines look organic) +
  // a 1.012 scale so the jitter never reveals the frame edge.
  const wx = (Math.sin(f * 0.53) * 3.2 + Math.sin(f * 1.17 + 1) * 1.8) * weave;
  const wy = (Math.cos(f * 0.71) * 3.2 + Math.cos(f * 1.31 + 2) * 1.8) * weave;

  // Stepped grain position.
  const gx = Math.floor(hash(f) * 200);
  const gy = Math.floor(hash(f + 0.7) * 200);

  return (
    <AbsoluteFill style={{ overflow: "hidden", background: "#16110D" }}>
      {/* Grade + gate-weave apply to the whole scene. inset -30 so the
          scale/translate never exposes an edge. */}
      <div
        style={{
          position: "absolute",
          inset: -30,
          transform: `translate(${wx}px, ${wy}px) scale(1.012)`,
          transformOrigin: "50% 50%",
          filter: `saturate(${saturate}) contrast(${contrast}) sepia(${sepia}) brightness(${brightness})`,
        }}
      >
        {children}
      </div>

      {/* Grain */}
      <div
        style={{
          position: "absolute",
          inset: -40,
          backgroundImage: GRAIN_TILE,
          backgroundSize: "200px 200px",
          backgroundPosition: `${gx}px ${gy}px`,
          mixBlendMode: "multiply",
          opacity: grain,
          pointerEvents: "none",
        }}
      />

      {/* Scan lines */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "repeating-linear-gradient(90deg, rgba(22,17,13,0.16) 0 1.6px, transparent 1.6px 8px)",
          filter: "blur(0.7px)",
          opacity: scanlines ? 1 : 0,
          pointerEvents: "none",
        }}
      />

      {/* Vignette */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 92% 82% at 50% 48%, transparent 55%, rgba(0,0,0,0.5) 100%)",
          opacity: vignette,
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};
