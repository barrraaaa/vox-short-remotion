import {
  AbsoluteFill,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { useBoil } from "./elon/filmLook";
import { getParallaxDrift, useParallaxOffset } from "./parallax";
import type { AnimateConfig, AssetProps, Direction } from "./types";

type Anim = {
  dx: number;
  dy: number;
  scaleMul: number;
  opacityMul: number;
};

const IDENTITY: Anim = { dx: 0, dy: 0, scaleMul: 1, opacityMul: 1 };

const applyDirection = (
  from: Direction,
  progress: number,
  distance: number,
): Anim => {
  // `travel` shrinks to 0 as progress approaches 1 (entering) and grows
  // back to `distance` as progress approaches 0 (exiting).
  const travel = (1 - progress) * distance;
  switch (from) {
    case "top":
      return { dx: 0, dy: -travel, scaleMul: 1, opacityMul: progress };
    case "bottom":
      return { dx: 0, dy: travel, scaleMul: 1, opacityMul: progress };
    case "left":
      return { dx: -travel, dy: 0, scaleMul: 1, opacityMul: progress };
    case "right":
      return { dx: travel, dy: 0, scaleMul: 1, opacityMul: progress };
    case "scale":
      return { dx: 0, dy: 0, scaleMul: progress, opacityMul: progress };
    case "fade":
      return { dx: 0, dy: 0, scaleMul: 1, opacityMul: progress };
    case "none":
    default:
      return IDENTITY;
  }
};

const resolveAnim = (
  config: AnimateConfig | undefined,
  frame: number,
  fps: number,
  mode: "enter" | "exit",
): Anim => {
  if (!config) {
    return IDENTITY;
  }
  const from = config.from ?? "fade";
  if (from === "none") {
    return IDENTITY;
  }

  const duration = config.durationInFrames ?? 30;
  const start =
    mode === "enter" ? (config.delayInFrames ?? 0) : (config.startFrame ?? 0);

  const progress = spring({
    frame: frame - start,
    fps,
    durationInFrames: duration,
    config: {
      damping: config.damping ?? 200,
      stiffness: config.stiffness ?? 100,
      mass: config.mass ?? 0.5,
    },
  });

  // Entering ramps 0 -> 1; exiting ramps 1 -> 0.
  return applyDirection(
    from,
    mode === "enter" ? progress : 1 - progress,
    config.distance ?? 80,
  );
};

/**
 * A single asset wrapper that gives you full transform + animation control:
 * `x`, `y`, `scale`/`scaleX`/`scaleY`, `rotation`, `opacity`, `zIndex`,
 * plus optional `enter`/`exit` animations. Wrap any visual (shape, SVG,
 * image, text, video) and drop it into a scene layer.
 *
 * Coordinates are center-based: `x: 0, y: 0` = center of the frame.
 */
export const Asset: React.FC<AssetProps> = ({
  x = 0,
  y = 0,
  scale = 1,
  scaleX,
  scaleY,
  rotation = 0,
  opacity = 1,
  zIndex,
  enter,
  exit,
  parallax = 0,
  boil = 0,
  className,
  style,
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const parallaxOffset = useParallaxOffset();

  const enterAnim = resolveAnim(enter, frame, fps, "enter");
  const exitAnim = resolveAnim(exit, frame, fps, "exit");

  // Parallax depth: scale the shared camera drift by this layer's factor.
  // 0 = locked (background), larger = moves faster (foreground).
  const drift = parallax !== 0 ? getParallaxDrift(frame + parallaxOffset) : { dx: 0, dy: 0 };
  const pdx = drift.dx * parallax;
  const pdy = drift.dy * parallax;

  // Character boil: breathe + sway, scaled by `boil` (0 = off).
  const { scale: boilScale, rotate: boilRotate } = useBoil({ strength: boil });

  const sx = (scaleX ?? scale) * enterAnim.scaleMul * exitAnim.scaleMul * boilScale;
  const sy = (scaleY ?? scale) * enterAnim.scaleMul * exitAnim.scaleMul * boilScale;

  const transform = [
    `translate(${x + enterAnim.dx + exitAnim.dx + pdx}px, ${y + enterAnim.dy + exitAnim.dy + pdy}px)`,
    `rotate(${rotation + boilRotate}deg)`,
    `scale(${sx}, ${sy})`,
  ].join(" ");

  const finalOpacity = opacity * enterAnim.opacityMul * exitAnim.opacityMul;

  return (
    <AbsoluteFill
      className={className}
      style={{
        justifyContent: "center",
        alignItems: "center",
        zIndex,
      }}
    >
      <div style={{ transform, opacity: finalOpacity, ...style }}>
        {children}
      </div>
    </AbsoluteFill>
  );
};
