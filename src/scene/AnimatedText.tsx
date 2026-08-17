import type { CSSProperties } from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";

export type AnimatedTextProps = {
  /** The string to animate. */
  text: string;
  fontSize?: number;
  color?: string;
  fontWeight?: number | string;
  fontFamily?: string;
  letterSpacing?: number;
  lineHeight?: number;
  textAlign?: "left" | "center" | "right";
  /** Caps the text width so long lines wrap. */
  maxWidth?: number;
  /** Animate one character at a time instead of one word at a time. */
  byLetter?: boolean;
  /** Stagger delay between words, in frames. */
  wordGapInFrames?: number;
  /** Stagger delay between letters, in frames (when `byLetter`). */
  letterGapInFrames?: number;
  /** Frames to wait before the first word/letter appears. */
  delayInFrames?: number;
  /** Where the text rises/fades in from. "scale" slams from 0 (stamp effect). */
  enterFrom?: "top" | "bottom" | "left" | "right" | "scale" | "fade";
  /** How many px the text travels during the rise. */
  riseDistance?: number;
  durationInFrames?: number;
  damping?: number;
  stiffness?: number;
  mass?: number;
  style?: CSSProperties;
};

/**
 * Animated text with a staggered word (or letter) reveal. Drop it inside a
 * scene's content layer — optionally wrapped in an <Asset> for placement —
 * or style it directly.
 */
export const AnimatedText: React.FC<AnimatedTextProps> = ({
  text,
  fontSize = 72,
  color = "#ffffff",
  fontWeight = 700,
  fontFamily = "'Segoe UI', system-ui, sans-serif",
  letterSpacing = 0,
  lineHeight = 1.1,
  textAlign = "center",
  maxWidth,
  byLetter = false,
  wordGapInFrames = 6,
  letterGapInFrames = 2,
  delayInFrames = 0,
  enterFrom = "bottom",
  riseDistance = 48,
  durationInFrames = 30,
  damping = 200,
  stiffness = 120,
  mass = 0.8,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const units = byLetter ? Array.from(text) : text.split(" ");

  const justifyContent =
    textAlign === "center"
      ? "center"
      : textAlign === "right"
        ? "flex-end"
        : "flex-start";

  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent,
        textAlign,
        maxWidth,
        ...style,
      }}
    >
      {units.map((unit, index) => {
        const gap = byLetter ? letterGapInFrames : wordGapInFrames;
        const progress = spring({
          frame: frame - delayInFrames - index * gap,
          fps,
          durationInFrames,
          config: { damping, stiffness, mass },
        });

        const translateY =
          enterFrom === "top"
            ? -(1 - progress) * riseDistance
            : enterFrom === "bottom"
              ? (1 - progress) * riseDistance
              : 0;
        const translateX =
          enterFrom === "left"
            ? -(1 - progress) * riseDistance
            : enterFrom === "right"
              ? (1 - progress) * riseDistance
              : 0;
        const scaleVal = enterFrom === "scale" ? Math.max(progress, 0.001) : 1;

        return (
          <span
            key={`${unit}-${index}`}
            style={{
              display: "inline-block",
              whiteSpace: "pre",
              fontSize,
              color,
              fontWeight,
              fontFamily,
              letterSpacing,
              lineHeight,
              transform: `translate(${translateX}px, ${translateY}px) scale(${scaleVal})`,
              opacity: progress,
            }}
          >
            {byLetter
              ? unit
              : index < units.length - 1
                ? `${unit}\u00A0`
                : unit}
          </span>
        );
      })}
    </div>
  );
};
