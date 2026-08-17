import type { CSSProperties } from "react";
import { Img, interpolate, useCurrentFrame } from "remotion";
import { MAGMA_TINT_FILTER } from "./theme";

/**
 * Shared code-generated treatments for the Tambora video. Everything here is
 * deterministic (seeded per index) so preview and render always match, and
 * every knob is a prop so values stay tunable from Remotion Studio.
 */

/** Deterministic 0–1 pseudo-random from an integer seed. */
const seeded = (seed: number) => {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

/**
 * Soft radial vignette. Optionally fades in between `startFrame` and
 * `startFrame + durationInFrames` (used by Scene 7's closing fade and
 * Scene 5's deepening hold).
 */
export const Vignette: React.FC<{
  color?: string;
  intensity?: number;
  startFrame?: number;
  durationInFrames?: number;
  style?: CSSProperties;
}> = ({
  color = "rgba(0, 0, 0, 0.72)",
  intensity = 1,
  startFrame = 0,
  durationInFrames = 0,
  style,
}) => {
  const frame = useCurrentFrame();
  const fade =
    durationInFrames > 0
      ? interpolate(
          frame,
          [startFrame, startFrame + durationInFrames],
          [0, 1],
          {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          },
        )
      : 1;
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        background: `radial-gradient(ellipse at 50% 45%, transparent 42%, ${color} 100%)`,
        opacity: fade * intensity,
        ...style,
      }}
    />
  );
};

/**
 * Quick ash/magma flicker overlay used at hard-cut boundaries (e.g. a 4f
 * magma-red ash flicker before Scene 2). Fully invisible outside its window.
 */
export const AshFlicker: React.FC<{
  startFrame?: number;
  durationInFrames?: number;
  color?: string;
  intensity?: number;
}> = ({
  startFrame = 0,
  durationInFrames = 6,
  color = "#E64A2E",
  intensity = 0.22,
}) => {
  const frame = useCurrentFrame();
  const local = frame - startFrame;
  const active = local >= 0 && local < durationInFrames;
  if (!active) {
    return null;
  }
  const jitter = seeded(local * 31 + 7);
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        background: `radial-gradient(ellipse at 50% 60%, ${color} 0%, transparent 70%)`,
        opacity: jitter * intensity,
        mixBlendMode: "screen",
      }}
    />
  );
};

/**
 * Generic drifting particle field (ash flecks, dust, ash veil). Deterministic,
 * loops, and can fade in/out over a window. Use `direction: "up"` for ash
 * drifting upward, "down" for falling summit fragments.
 */
export const DriftParticles: React.FC<{
  count?: number;
  color?: string;
  opacity?: number;
  minSize?: number;
  maxSize?: number;
  blur?: number;
  xMin?: number;
  xMax?: number;
  yMin?: number;
  yMax?: number;
  /** px/frame drift speed. */
  speed?: number;
  direction?: "up" | "down";
  sway?: number;
  startFrame?: number;
  /** Fade out over the final `durationInFrames` frames. */
  fadeOutStartFrame?: number;
  fadeOutDurationInFrames?: number;
  style?: CSSProperties;
}> = ({
  count = 14,
  color = "#D7D1C5",
  opacity = 0.5,
  minSize = 6,
  maxSize = 18,
  blur = 3,
  xMin = -440,
  xMax = 440,
  yMin = 0,
  yMax = 720,
  speed = 0.8,
  direction = "up",
  sway = 30,
  startFrame = 0,
  fadeOutStartFrame,
  fadeOutDurationInFrames,
  style,
}) => {
  const frame = useCurrentFrame();
  const t = Math.max(0, frame - startFrame);
  const fadeOut =
    fadeOutStartFrame !== undefined && fadeOutDurationInFrames !== undefined
      ? interpolate(
          frame,
          [fadeOutStartFrame, fadeOutStartFrame + fadeOutDurationInFrames],
          [1, 0],
          { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
        )
      : 1;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        ...style,
      }}
    >
      {Array.from({ length: count }).map((_, i) => {
        const seed = i * 17.3 + 3.1;
        const size = minSize + seeded(seed) * (maxSize - minSize);
        const travel = seeded(seed + 50);
        // Loop each particle over a ~180-frame cycle so the field never ends.
        const p = (t * speed + travel * 40) % 40;
        const progress = p / 40;
        const baseX = xMin + seeded(seed + 100) * (xMax - xMin);
        const xPos = baseX + Math.sin(t * 0.04 + seed) * sway;
        const yPos =
          direction === "up"
            ? yMax - progress * (yMax - yMin)
            : yMin + progress * (yMax - yMin);
        const dotOpacity =
          Math.max(0, 1 - Math.abs(progress - 0.5) * 2) * opacity * fadeOut;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: 540 + xPos,
              top: 960 - yPos,
              width: size,
              height: size,
              borderRadius: "50%",
              backgroundColor: color,
              opacity: dotOpacity,
              filter: `blur(${blur}px)`,
            }}
          />
        );
      })}
    </div>
  );
};

/**
 * An SVG ring that draws itself (stroke reveal via dashoffset) between
 * `startFrame` and `startFrame + durationInFrames`. Used for latitude rings
 * (Scene 1) and the Northern Hemisphere ring (Scene 6).
 */
export const DrawRing: React.FC<{
  size?: number;
  thickness?: number;
  color?: string;
  opacity?: number;
  rotation?: number;
  startFrame?: number;
  durationInFrames?: number;
  /** 0–1 — how much of the arc to draw (default full circle). */
  arc?: number;
  style?: CSSProperties;
}> = ({
  size = 400,
  thickness = 2,
  color = "#7FA6C5",
  opacity = 0.5,
  rotation = 0,
  startFrame = 0,
  durationInFrames = 48,
  arc = 1,
  style,
}) => {
  const frame = useCurrentFrame();
  const progress = interpolate(
    frame,
    [startFrame, startFrame + durationInFrames],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const r = size / 2 - thickness;
  const circumference = 2 * Math.PI * r;
  const dash = circumference * arc;
  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      style={{
        opacity: progress * opacity,
        transform: `rotate(${rotation}deg)`,
        ...style,
      }}
    >
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke={color}
        strokeWidth={thickness}
        strokeDasharray={`${dash} ${circumference}`}
        strokeDashoffset={circumference - dash * progress}
        strokeLinecap="round"
        transform={`rotate(-90 ${size / 2} ${size / 2})`}
      />
    </svg>
  );
};

/**
 * Signature treatment: a magma-red duplicate of a cut-out, offset behind the
 * subject. The tint turns any charcoal cut-out red via CSS filters.
 */
export const SignatureStroke: React.FC<{
  src: string;
  width: number;
  height: number;
  offsetX?: number;
  offsetY?: number;
  opacity?: number;
  blur?: number;
  style?: CSSProperties;
}> = ({
  src,
  width,
  height,
  offsetX = -16,
  offsetY = 0,
  opacity = 0.85,
  blur = 0,
  style,
}) => {
  return (
    <div
      style={{
        position: "absolute",
        left: offsetX,
        top: offsetY,
        width,
        height,
        opacity,
        filter: `${MAGMA_TINT_FILTER}${blur ? ` blur(${blur}px)` : ""}`,
        pointerEvents: "none",
        ...style,
      }}
    >
      <Img
        src={src}
        width={width}
        height={height}
        style={{ objectFit: "cover", display: "block" }}
      />
    </div>
  );
};

/**
 * An image whose scale eases between two values over a window — used by
 * Scene 7's world map ("eases from local to global scale 0–130f").
 */
export const EaseScaleImage: React.FC<{
  src: string;
  width: number;
  height: number;
  scaleFrom?: number;
  scaleTo?: number;
  startFrame?: number;
  durationInFrames?: number;
  opacity?: number;
  style?: CSSProperties;
}> = ({
  src,
  width,
  height,
  scaleFrom = 1.06,
  scaleTo = 0.92,
  startFrame = 0,
  durationInFrames = 130,
  opacity = 1,
  style,
}) => {
  const frame = useCurrentFrame();
  const scale = interpolate(
    frame,
    [startFrame, startFrame + durationInFrames],
    [scaleFrom, scaleTo],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const fade = interpolate(frame, [startFrame, startFrame + 20], [0, opacity], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <div style={{ transform: `scale(${scale})`, opacity: fade, ...style }}>
      <Img
        src={src}
        width={width}
        height={height}
        style={{
          objectFit: "cover",
          display: "block",
          translate: "13.1px -658.6px",
          transformOrigin: "55.6% 50%",
          scale: 1.39,
        }}
      />
    </div>
  );
};

/**
 * Animated number counter — counts from `from` to `to` between the given
 * frames, formatted with the Indonesian thousands separator (dot). Used by
 * Scene 5's `11.000` direct-death counter.
 */
export const Counter: React.FC<{
  from?: number;
  to?: number;
  startFrame?: number;
  durationInFrames?: number;
  fontSize?: number;
  color?: string;
  fontWeight?: number | string;
  fontFamily?: string;
  letterSpacing?: number;
  style?: CSSProperties;
}> = ({
  from = 0,
  to = 11000,
  startFrame = 75,
  durationInFrames = 22,
  fontSize = 170,
  color = "#F1B62C",
  fontWeight = 800,
  fontFamily = "'Segoe UI', system-ui, sans-serif",
  letterSpacing = 2,
  style,
}) => {
  const frame = useCurrentFrame();
  const raw = interpolate(
    frame,
    [startFrame, startFrame + durationInFrames],
    [from, to],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );
  const value = Math.round(raw);
  const text = value.toLocaleString("id-ID");
  return (
    <div
      style={{
        fontSize,
        color,
        fontWeight,
        fontFamily,
        letterSpacing,
        lineHeight: 1,
        fontVariantNumeric: "tabular-nums",
        ...style,
      }}
    >
      {text}
    </div>
  );
};
