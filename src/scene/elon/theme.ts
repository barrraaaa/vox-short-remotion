import { loadFont as loadArchivo } from "@remotion/google-fonts/Archivo";
import { loadFont as loadPlayfair } from "@remotion/google-fonts/PlayfairDisplay";

/**
 * Elon Musk locked visual system — shared constants for all seven scene
 * compositions ("Seberapa Kaya Elon Musk?", id-ID portrait 1080x1920).
 *
 * Direction (set after the Netflix-reel reference study): warm vintage paper /
 * aged-editorial. Paper-and-ink world with a single marigold accent, Playfair
 * Display serif for headlines/numbers, Archivo for phrases and captions. The
 * film treatment (grain, scan lines, vignette, grade, gate-weave) lives in
 * `filmLook.tsx` and is wrapped around every scene.
 *
 * Fonts are loaded once at module scope via @remotion/google-fonts; they get
 * bundled into the render, so no network is needed at render time.
 */
const { fontFamily: playfairFamily } = loadPlayfair();
const { fontFamily: archivoFamily } = loadArchivo();

export const FORMAT = {
  width: 1080,
  height: 1920,
  fps: 30,
} as const;

/** Locked palette — warm vintage paper (reference: paper/ink/marigold). */
export const PALETTE = {
  bg: "#F1E8D2", // paper
  panel: "#FBF6EA", // paper-2 (panels/cards)
  card: "#FFFCF4", // card
  marigold: "#FFBE2E", // accent
  marigoldDeep: "#C9821A", // accent deep (text on light)
  text: "#16110D", // ink
  muted: "#7a6f55", // ink-soft
  faint: "#a59a80",
  up: "#2e7d32", // gains
  down: "#E04329", // losses / crash (reference red)
  line: "#e1d8c0", // hairlines
} as const;

/**
 * Type scale — display/numeric for anchors, tracked captions for context.
 */
export const TYPE = {
  display: 120,
  displaySafe: 96,
  numeric: 170,
  subheadline: 52,
  caption: 30,
  small: 24,
} as const;

/**
 * Typography roles:
 * - FONT_DISPLAY — Playfair Display serif for headlines, dates, numbers.
 * - FONT_BODY — Archivo grotesque for phrases, captions, labels.
 * - FONT_CAPTION — same serif, set `fontStyle: "italic"` for the signature
 *   serif-italic documentary captions.
 */
export const FONT_DISPLAY = `${playfairFamily}, Georgia, 'Times New Roman', serif`;
export const FONT_BODY = `${archivoFamily}, 'Segoe UI', system-ui, sans-serif`;
export const FONT_CAPTION = `${playfairFamily}, Georgia, 'Times New Roman', serif`;

/**
 * Paper background for scenes: a subtle vertical paper gradient with a soft
 * marigold glow at `glowOpacity` (0 = plain paper).
 */
export const BG_GRADIENT = (glowOpacity = 0.14) =>
  `radial-gradient(ellipse at 50% 44%, rgba(255,190,46,${glowOpacity}) 0%, transparent 56%), linear-gradient(180deg, #F9F2DF 0%, #EFE3C6 100%)`;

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
