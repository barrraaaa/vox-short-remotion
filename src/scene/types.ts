import type { CSSProperties, ReactNode } from "react";

/**
 * Direction an asset enters from (or exits toward).
 * - "top" / "bottom" / "left" / "right": slide in/out by `distance` px.
 * - "scale": grow/shrink from/to 0.
 * - "fade": opacity only.
 * - "none": no motion (asset is fully visible immediately).
 */
export type Direction =
  | "top"
  | "bottom"
  | "left"
  | "right"
  | "scale"
  | "fade"
  | "none";

export type AnimateConfig = {
  /** Direction to animate from. Defaults to "fade". */
  from?: Direction;
  /** How many frames the motion lasts. Defaults to 30. */
  durationInFrames?: number;
  /** Travel distance in px for slide directions. Defaults to 80. */
  distance?: number;
  /**
   * For an entrance animation: frames to wait (relative to scene start)
   * before the motion begins. Defaults to 0.
   */
  delayInFrames?: number;
  /**
   * For an exit animation: the absolute frame at which the asset starts
   * animating out. Required for `exit` (no sensible default exists).
   */
  startFrame?: number;
  /** Spring tuning. Lower damping = bouncier. */
  damping?: number;
  /** Spring tuning. Higher stiffness = snappier. */
  stiffness?: number;
  /** Spring tuning. Lower mass = lighter/faster. */
  mass?: number;
};

/**
 * Full transform + animation control for any visual placed in a scene.
 * Every prop is optional so assets can be placed with one-liners.
 *
 * Coordinates are relative to the center of the 1920x1080 frame:
 * `x: 0, y: 0` is dead center, `x: -960` is the left edge, etc.
 */
export type AssetProps = {
  /** Horizontal offset from center, in px. */
  x?: number;
  /** Vertical offset from center, in px. */
  y?: number;
  /** Uniform scale. 1 = 100%. */
  scale?: number;
  /** Independent horizontal scale. Overrides the x-axis of `scale`. */
  scaleX?: number;
  /** Independent vertical scale. Overrides the y-axis of `scale`. */
  scaleY?: number;
  /** Rotation in degrees. */
  rotation?: number;
  /** Opacity, 0 to 1. */
  opacity?: number;
  /** Stack order within its layer. Higher = on top. */
  zIndex?: number;
  /**
   * Parallax depth factor: 0 = locked (background), 1 = full camera drift,
   * larger = moves faster (foreground). Negative moves against the camera.
   */
  parallax?: number;
  /**
   * Character-boil strength 0..1: subtle breathe (scale) + sway (rotation)
   * so a static cut-out/photo feels alive. Snapped to the 12fps posterize
   * step. 0 = off.
   */
  boil?: number;
  /** Entrance animation. Omit for a fully static asset. */
  enter?: AnimateConfig;
  /** Exit animation. Requires `startFrame`. */
  exit?: AnimateConfig;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
};

/**
 * The layered structure every scene shares:
 * background (locked/static) → midground → text/content → foreground.
 */
export type SceneProps = {
  /** Base color behind everything. */
  backgroundColor?: string;
  /** Locked, static layer. Renders behind everything and never animates. */
  background?: ReactNode;
  /** Layer between the background and the text. Good for drifting props. */
  midground?: ReactNode;
  /** Layer on top of the text. Good for overlays, logos, framing props. */
  foreground?: ReactNode;
  /** The text/content layer. Animated text goes here. */
  children?: ReactNode;
  /** Layer stack z-values. Defaults: 0 / 1 / 2 / 3 (back → front). */
  backgroundZ?: number;
  midgroundZ?: number;
  textZ?: number;
  foregroundZ?: number;
};
