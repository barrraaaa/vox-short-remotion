import type { CSSProperties } from "react";

/**
 * Small, reusable visual building blocks ("props") you can place in a scene
 * via <Asset>. They're intentionally dumb — plain shapes with no animation —
 * so all motion and placement comes from the Asset wrapper.
 */

export const Circle = ({
  size = 100,
  color = "#ffffff",
  style,
}: {
  size?: number;
  color?: string;
  style?: CSSProperties;
}) => {
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        backgroundColor: color,
        ...style,
      }}
    />
  );
};

export const Ring = ({
  size = 120,
  color = "#ffffff",
  thickness = 4,
  style,
}: {
  size?: number;
  color?: string;
  thickness?: number;
  style?: CSSProperties;
}) => {
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        border: `${thickness}px solid ${color}`,
        ...style,
      }}
    />
  );
};

export const Bar = ({
  width = 200,
  height = 8,
  color = "#ffffff",
  radius = 4,
  style,
}: {
  width?: number;
  height?: number;
  color?: string;
  radius?: number;
  style?: CSSProperties;
}) => {
  return (
    <div
      style={{
        width,
        height,
        borderRadius: radius,
        backgroundColor: color,
        ...style,
      }}
    />
  );
};

export const Logo = ({
  size = 80,
  color = "#ffffff",
  style,
}: {
  size?: number;
  color?: string;
  style?: CSSProperties;
}) => {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" style={style}>
      <path d="M50 6 L95 92 H5 Z" fill={color} />
    </svg>
  );
};
