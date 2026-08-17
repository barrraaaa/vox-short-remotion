import { loadFont as loadAnton } from "@remotion/google-fonts/Anton";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";

/**
 * Tambora locked visual system — shared constants for all seven scene
 * compositions. Everything here comes from the storyboard's "Locked visual
 * system" section and stays identical across scenes so the video feels like
 * one visual language.
 *
 * Fonts are loaded once at module scope via @remotion/google-fonts; they get
 * bundled into the render, so no network is needed at render time.
 */
const { fontFamily: antonFamily } = loadAnton();
const { fontFamily: interFamily } = loadInter();

export const FORMAT = {
  width: 1080,
  height: 1920,
  fps: 30,
} as const;

/** Locked palette (storyboard §Locked visual system). */
export const PALETTE = {
  obsidian: "#11131A",
  ash: "#D7D1C5",
  magma: "#E64A2E",
  sulfur: "#F1B62C",
  ember: "#FF6A2A",
  cold: "#7FA6C5",
} as const;

/**
 * Type scale — reduce to `displaySafe` when a line exceeds the text column.
 * Numbers are display-size anchors; captions stay small and tracked.
 */
export const TYPE = {
  display: 128,
  displaySafe: 104,
  numeric: 170,
  subheadline: 56,
  caption: 34,
  small: 24,
} as const;

/**
 * Typography roles:
 * - FONT_DISPLAY — condensed display face for headlines, dates, and numbers.
 * - FONT_BODY — clean sans for phrases, captions, and closing copy.
 */
export const FONT_DISPLAY = `${antonFamily}, 'Arial Black', sans-serif`;
export const FONT_BODY = `${interFamily}, 'Segoe UI', system-ui, sans-serif`;

/** Platform safe zones (portrait 1080x1920). */
export const SAFE = {
  left: 80,
  right: 80,
  top: 250,
  bottom: 300,
} as const;

/** Primary text column width (12-column centered grid). */
export const TEXT_COLUMN = 820;

/** Central visual corridor for hero assets. */
export const CORRIDOR = 900;

/**
 * CSS filter that tints any charcoal/grayscale cut-out toward magma red
 * `#E64A2E`. Used by the signature marker stroke behind mountain cut-outs.
 */
export const MAGMA_TINT_FILTER =
  "grayscale(1) sepia(1) saturate(6) hue-rotate(330deg) brightness(0.95)";
