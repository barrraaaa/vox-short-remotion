import type { CSSProperties } from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { FONT_DISPLAY, PALETTE } from "./theme";

/**
 * Shared code-generated treatments for the Elon Musk video (figure-first,
 * asset-led reset). Code only draws the listed signature effects — the world
 * itself is real photography. Media that exists as files (money drop, Musk
 * cut-outs, logos, rocket, car, skyline, world map, backgrounds) is NOT
 * duplicated here.
 *
 * Allowed code effects (per the storyboard): wealth-line, motion-blur burst,
 * red slash, flare glow, red flood, fade-to-black, and the counter.
 */

/**
 * The wealth-line: a thin marigold rule that draws left→right under a
 * headline/number. The Asset wrapper centers a fixed-width footprint, so the
 * line extends rightward from the left edge of that footprint.
 */
export const WealthLine: React.FC<{
  width?: number;
  height?: number;
  color?: string;
  startFrame?: number;
  durationInFrames?: number;
}> = ({
  width = 560,
  height = 4,
  color = PALETTE.marigold,
  startFrame = 0,
  durationInFrames = 12,
}) => {
  const frame = useCurrentFrame();
  const p = interpolate(
    frame,
    [startFrame, startFrame + durationInFrames],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const eased = 0.5 - 0.5 * Math.cos(p * Math.PI);
  return (
    <div
      style={{
        width,
        height,
        display: "flex",
        justifyContent: "flex-start",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          width: width * eased,
          height,
          borderRadius: height / 2,
          background: color,
        }}
      />
    </div>
  );
};

/**
 * Hand-drawn emphasis ring (Scene 1): a marigold ellipse that strokes itself
 * in behind the headline once it has landed, framing the words like a pencil
 * oval. Place it just behind the headline so the ring hugs the text edges.
 */
export const EmphasisRing: React.FC<{
  width?: number;
  height?: number;
  strokeWidth?: number;
  color?: string;
  rotation?: number;
  startFrame?: number;
  durationInFrames?: number;
  opacity?: number;
}> = ({
  width = 760,
  height = 380,
  strokeWidth = 6,
  color = PALETTE.marigold,
  rotation = -2,
  startFrame = 92,
  durationInFrames = 18,
  opacity = 0.9,
}) => {
  const frame = useCurrentFrame();
  // strokeDashoffset 1 → 0 draws the ellipse stroke around the path.
  const offset = interpolate(
    frame,
    [startFrame, startFrame + durationInFrames],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: (t: number) => 0.5 - 0.5 * Math.cos(t * Math.PI),
    },
  );
  const rx = Math.max(width / 2 - strokeWidth, 1);
  const ry = Math.max(height / 2 - strokeWidth, 1);
  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      style={{ transform: `rotate(${rotation}deg)`, opacity, overflow: "visible" }}
    >
      <ellipse
        cx={width / 2}
        cy={height / 2}
        rx={rx}
        ry={ry}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        pathLength={1}
        strokeDasharray="1"
        strokeDashoffset={offset}
      />
    </svg>
  );
};

/**
 * Marker highlight sweep: a rounded bar that draws left→right behind text,
 * like a highlighter stroke. Sits behind a headline/caption for emphasis.
 */
export const TextHighlight: React.FC<{
  width?: number;
  height?: number;
  color?: string;
  opacity?: number;
  rotation?: number;
  startFrame?: number;
  durationInFrames?: number;
}> = ({
  width = 760,
  height = 150,
  color = PALETTE.marigold,
  opacity = 0.85,
  rotation = -1,
  startFrame = 0,
  durationInFrames = 24,
}) => {
  const frame = useCurrentFrame();
  const p = interpolate(
    frame,
    [startFrame, startFrame + durationInFrames],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const eased = 0.5 - 0.5 * Math.cos(p * Math.PI);
  return (
    <div
      style={{
        width,
        height,
        transform: `rotate(${rotation}deg)`,
        display: "flex",
        justifyContent: "flex-start",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          width: width * eased,
          height: "100%",
          borderRadius: 8,
          background: color,
          opacity,
        }}
      />
    </div>
  );
};

export type BarDatum = {
  label: string;
  value: number;
  valueLabel?: string;
  color?: string;
};

/**
 * Horizontal bar chart (code-generated) for the country-revenue comparison.
 * Each row is a label + a bar that grows left→right (staggered) + a value.
 * Pass `data` sorted top→bottom as you want it drawn.
 */
export const BarChart: React.FC<{
  data: BarDatum[];
  maxValue?: number;
  barHeight?: number;
  gap?: number;
  barWidth?: number;
  labelWidth?: number;
  fontSize?: number;
  labelColor?: string;
  valueColor?: string;
  fontFamily?: string;
  trackColor?: string;
  startFrame?: number;
  staggerFrames?: number;
  durationInFrames?: number;
}> = ({
  data,
  maxValue,
  barHeight = 34,
  gap = 14,
  barWidth = 520,
  labelWidth = 170,
  fontSize = 24,
  labelColor = PALETTE.text,
  valueColor = PALETTE.text,
  fontFamily = "sans-serif",
  trackColor = "rgba(22,17,13,0.08)",
  startFrame = 0,
  staggerFrames = 6,
  durationInFrames = 22,
}) => {
  const frame = useCurrentFrame();
  const max = maxValue ?? Math.max(...data.map((d) => d.value), 1);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap }}>
      {data.map((d, i) => {
        const p = interpolate(
          frame,
          [startFrame + i * staggerFrames, startFrame + i * staggerFrames + durationInFrames],
          [0, 1],
          { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
        );
        const eased = 0.5 - 0.5 * Math.cos(p * Math.PI);
        const w = (d.value / max) * barWidth * eased;
        return (
          <div
            key={d.label}
            style={{ display: "flex", alignItems: "center", height: barHeight }}
          >
            <div
              style={{
                width: labelWidth,
                textAlign: "right",
                paddingRight: 12,
                fontSize,
                color: labelColor,
                fontFamily,
                fontWeight: 600,
                lineHeight: 1,
                whiteSpace: "nowrap",
                overflow: "hidden",
              }}
            >
              {d.label}
            </div>
            <div
              style={{
                width: barWidth,
                height: barHeight,
                borderRadius: 6,
                background: trackColor,
                overflow: "hidden",
                flex: "none",
              }}
            >
              <div
                style={{
                  width: w,
                  height: "100%",
                  borderRadius: 6,
                  background: d.color ?? PALETTE.marigold,
                }}
              />
            </div>
            <div
              style={{
                paddingLeft: 12,
                fontSize,
                color: valueColor,
                fontFamily,
                fontWeight: 700,
                lineHeight: 1,
                whiteSpace: "nowrap",
              }}
            >
              {d.valueLabel ?? `$${d.value} M`}
            </div>
          </div>
        );
      })}
    </div>
  );
};

/**
 * Line chart (code-generated) for "naik turun" — a deterministic jagged
 * stock-style line that draws itself left→right, with a soft area fill.
 */
export const LineChart: React.FC<{
  width?: number;
  height?: number;
  color?: string;
  strokeWidth?: number;
  fillOpacity?: number;
  startFrame?: number;
  durationInFrames?: number;
}> = ({
  width = 920,
  height = 520,
  color = PALETTE.marigold,
  strokeWidth = 6,
  fillOpacity = 0.14,
  startFrame = 0,
  durationInFrames = 72,
}) => {
  const frame = useCurrentFrame();
  const p = interpolate(
    frame,
    [startFrame, startFrame + durationInFrames],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const eased = 0.5 - 0.5 * Math.cos(p * Math.PI);

  // Deterministic multi-sine wave → organic "naik turun" stock line.
  const n = 48;
  const pts: [number, number][] = Array.from({ length: n }).map((_, i) => {
    const t = i / (n - 1);
    const y =
      Math.sin(t * Math.PI * 2) * 0.3 +
      Math.sin(t * Math.PI * 5) * 0.14 +
      Math.sin(t * Math.PI * 9) * 0.06;
    return [t * width, height / 2 - y * height * 0.42];
  });
  const line = pts
    .map(([x, y], i) => `${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`)
    .join(" ");
  const area = `${line} L${width},${height} L0,${height} Z`;

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      style={{ overflow: "visible" }}
    >
      <path d={area} fill={color} opacity={fillOpacity * eased} />
      <path
        d={line}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength={1}
        strokeDasharray="1"
        strokeDashoffset={1 - eased}
      />
    </svg>
  );
};

/**
 * Deterministic OHLC candle series shared by the candlestick chart and the
 * wealth counter, so the counter ticks in lockstep with the candles.
 */
export const buildCandleSeries = (n: number) => {
  const open: number[] = [];
  const close: number[] = [];
  const high: number[] = [];
  const low: number[] = [];
  let prev = 0.5;
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1);
    const wave =
      Math.sin(t * Math.PI * 2) * 0.16 +
      Math.sin(t * Math.PI * 5) * 0.07 +
      Math.sin(t * Math.PI * 9) * 0.03;
    const c = 0.5 + wave;
    const o = prev;
    const body = Math.abs(c - o);
    const wu = body * (0.3 + 0.5 * Math.abs(Math.sin(i * 7.3))) + 0.012;
    const wd = body * (0.3 + 0.5 * Math.abs(Math.sin(i * 3.7))) + 0.012;
    open.push(o);
    close.push(c);
    high.push(Math.max(o, c) + wu);
    low.push(Math.min(o, c) - wd);
    prev = c;
  }
  return { open, close, high, low };
};

/**
 * Candlestick chart (code-generated) for "naik turun" — deterministic OHLC
 * candles that appear one by one (staggered). Green = up, red = down.
 */
export const CandlestickChart: React.FC<{
  width?: number;
  height?: number;
  candles?: number;
  upColor?: string;
  downColor?: string;
  wickWidth?: number;
  startFrame?: number;
  staggerFrames?: number;
  durationInFrames?: number;
}> = ({
  width = 920,
  height = 520,
  candles = 24,
  upColor = PALETTE.up,
  downColor = PALETTE.down,
  wickWidth = 2,
  startFrame = 0,
  staggerFrames = 3,
  durationInFrames = 14,
}) => {
  const frame = useCurrentFrame();

  // Deterministic OHLC series (organic naik-turun wave).
  const n = candles;
  const { open, close, high, low } = buildCandleSeries(n);
  const minP = Math.min(...low);
  const maxP = Math.max(...high);
  const span = maxP - minP || 1;
  const yOf = (price: number) => height - ((price - minP) / span) * height;

  const slot = width / n;
  const bodyW = Math.max(slot * 0.6, 4);

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      style={{ overflow: "visible" }}
    >
      {Array.from({ length: n }).map((_, i) => {
        const appearStart = startFrame + i * staggerFrames;
        const p = interpolate(
          frame,
          [appearStart, appearStart + durationInFrames],
          [0, 1],
          { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
        );
        const eased = 0.5 - 0.5 * Math.cos(p * Math.PI);
        const x = i * slot + slot / 2;
        const isUp = close[i] >= open[i];
        const color = isUp ? upColor : downColor;
        const yO = yOf(open[i]);
        const yC = yOf(close[i]);
        const yH = yOf(high[i]);
        const yL = yOf(low[i]);
        const bodyTop = Math.min(yO, yC);
        const bodyH = Math.max(Math.abs(yO - yC), 1.5);
        return (
          <g key={i} opacity={eased}>
            <line x1={x} y1={yH} x2={x} y2={yL} stroke={color} strokeWidth={wickWidth} />
            <rect
              x={x - bodyW / 2}
              y={bodyTop}
              width={bodyW}
              height={bodyH}
              fill={color}
              rx={1}
            />
          </g>
        );
      })}
    </svg>
  );
};

/**
 * Full-frame motion-blur burst for the portal zoom-through (Scene 1): the
 * whole frame blurs 0 → peak → 0 across the fastest part of the move. Uses
 * backdrop-filter so the scene content stays untouched underneath.
 */
export const MotionBlurBurst: React.FC<{
  startFrame?: number;
  peakFrame?: number;
  endFrame?: number;
  maxBlur?: number;
}> = ({
  startFrame = 54,
  peakFrame = 61,
  endFrame = 72,
  maxBlur = 9,
}) => {
  const frame = useCurrentFrame();
  const blur = interpolate(
    frame,
    [startFrame, peakFrame, endFrame],
    [0, maxBlur, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        backdropFilter: `blur(${blur}px)`,
        WebkitBackdropFilter: `blur(${blur}px)`,
        pointerEvents: "none",
      }}
    />
  );
};

/**
 * The denial stroke (Scene 3): a red line that sweeps across the struck
 * caption. The Asset wrapper places it over the caption; rotation comes from
 * `rotation`.
 */
export const RedSlash: React.FC<{
  width?: number;
  thickness?: number;
  rotation?: number;
  startFrame?: number;
  durationInFrames?: number;
  color?: string;
}> = ({
  width = 560,
  thickness = 6,
  rotation = -8,
  startFrame = 45,
  durationInFrames = 20,
  color = PALETTE.down,
}) => {
  const frame = useCurrentFrame();
  const p = interpolate(
    frame,
    [startFrame, startFrame + durationInFrames],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const eased = 0.5 - 0.5 * Math.cos(p * Math.PI);
  return (
    <div
      style={{
        width,
        height: thickness,
        transform: `rotate(${rotation}deg)`,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          width: width * eased,
          height: thickness,
          borderRadius: thickness / 2,
          background: color,
        }}
      />
    </div>
  );
};

/**
 * Engine-flare glow (Scene 4): a screen-blended radial light that brightens
 * toward the launch and fires a pulse on the impact frame. Screen blend keeps
 * the launch plate visible through it.
 */
export const FlareGlow: React.FC<{
  size?: number;
  color?: string;
  startFrame?: number;
  peakFrame?: number;
  baseOpacity?: number;
  maxOpacity?: number;
  pulseFrame?: number;
}> = ({
  size = 900,
  color = "255,190,46",
  startFrame = 123,
  peakFrame = 164,
  baseOpacity = 0.08,
  maxOpacity = 0.85,
  pulseFrame = 164,
}) => {
  const frame = useCurrentFrame();
  let opacity = interpolate(
    frame,
    [startFrame, peakFrame],
    [baseOpacity, maxOpacity],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  if (frame >= pulseFrame && frame < pulseFrame + 12) {
    const pulse = Math.sin(((frame - pulseFrame) / 12) * Math.PI);
    opacity = Math.min(1, opacity + pulse * 0.15);
  }
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        mixBlendMode: "screen",
        background: `radial-gradient(circle, rgba(${color},0.9) 0%, rgba(${color},0.32) 40%, transparent 70%)`,
        opacity,
      }}
    />
  );
};

/**
 * Red light flood (Scene 6): a full-frame screen-blend wash that snaps in on
 * the crash beat and holds.
 */
export const RedFlood: React.FC<{
  color?: string;
  startFrame?: number;
  durationInFrames?: number;
  maxOpacity?: number;
}> = ({
  color = PALETTE.down,
  startFrame = 165,
  durationInFrames = 7,
  maxOpacity = 0.35,
}) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(
    frame,
    [startFrame, startFrame + durationInFrames],
    [0, maxOpacity],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        mixBlendMode: "screen",
        background: color,
        opacity,
      }}
    />
  );
};

/** Full-frame black overlay fading in over the closing window (Scene 7). */
export const FadeToBlack: React.FC<{
  startFrame?: number;
  durationInFrames?: number;
}> = ({ startFrame = 177, durationInFrames = 6 }) => {
  const frame = useCurrentFrame();
  const p = interpolate(
    frame,
    [startFrame, startFrame + durationInFrames],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  return (
    <div style={{ position: "absolute", inset: 0, background: "#000", opacity: p }} />
  );
};

/**
 * Animated number counter formatted with the Indonesian thousands separator.
 * Counts `from → to` between the given frames, with optional prefix/suffix
 * (e.g. "$ " + " MILIAR +" for the $800 figure).
 */
export const Counter: React.FC<{
  from?: number;
  to?: number;
  prefix?: string;
  suffix?: string;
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
  to = 800,
  prefix = "$ ",
  suffix = " MILIAR +",
  startFrame = 107,
  durationInFrames = 40,
  fontSize = 150,
  color = PALETTE.marigold,
  fontWeight = 400,
  fontFamily = "'Arial Black', sans-serif",
  letterSpacing = 2,
  style,
}) => {
  const frame = useCurrentFrame();
  const raw = interpolate(frame, [startFrame, startFrame + durationInFrames], [from, to], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const value = Math.round(raw);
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
        whiteSpace: "nowrap",
        ...style,
      }}
    >
      {prefix}
      {value.toLocaleString("id-ID")}
      {suffix}
    </div>
  );
};

/**
 * Wealth counter (Scene 6) — a figure that ticks up/down in lockstep with the
 * candlestick chart. Reuses `buildCandleSeries`, so each green candle pushes
 * the number up and each red candle pulls it down, staggered to match the
 * chart's reveal. Formatted with the id-ID thousands separator.
 */
export const CandlestickCounter: React.FC<{
  from?: number;
  stepUp?: number;
  stepDown?: number;
  prefix?: string;
  suffix?: string;
  candles?: number;
  startFrame?: number;
  staggerFrames?: number;
  durationInFrames?: number;
  fontSize?: number;
  color?: string;
  fontWeight?: number | string;
  fontFamily?: string;
  letterSpacing?: number;
  style?: CSSProperties;
}> = ({
  from = 800,
  stepUp = 25,
  stepDown = 30,
  prefix = "$",
  suffix = " M",
  candles = 24,
  startFrame = 28,
  staggerFrames = 3,
  durationInFrames = 14,
  fontSize = 120,
  color = PALETTE.marigold,
  fontWeight = 400,
  fontFamily = FONT_DISPLAY,
  letterSpacing = 2,
  style,
}) => {
  const frame = useCurrentFrame();
  const { open, close } = buildCandleSeries(candles);

  let settled = from;
  let partial = 0;
  for (let i = 0; i < candles; i++) {
    const appearStart = startFrame + i * staggerFrames;
    if (frame < appearStart) break;
    const isUp = close[i] >= open[i];
    const delta = isUp ? stepUp : -stepDown;
    if (frame >= appearStart + durationInFrames) {
      settled += delta;
    } else {
      const p = interpolate(
        frame,
        [appearStart, appearStart + durationInFrames],
        [0, 1],
        { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
      );
      const eased = 0.5 - 0.5 * Math.cos(p * Math.PI);
      partial = delta * eased;
      break;
    }
  }
  const value = Math.round(settled + partial);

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
        whiteSpace: "nowrap",
        ...style,
      }}
    >
      {prefix}
      {value.toLocaleString("id-ID")}
      {suffix}
    </div>
  );
};
