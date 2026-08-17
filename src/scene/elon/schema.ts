import { z } from "zod";
import { zColor } from "@remotion/zod-types";

/**
 * Zod schema helpers for the Elon Musk scene compositions.
 *
 * Remotion Studio uses a composition's `schema` to drive its props editor:
 * numbers become drag-to-change fields with min/max clamping, booleans become
 * toggles, and enums become dropdowns. These helpers give every tunable knob a
 * sensible range so the scenes can be adjusted from Studio without touching
 * code.
 */

/** Integer position offset (center-based px). */
export const positionField = (min = -1200, max = 1200) =>
  z.number().min(min).max(max).multipleOf(1);

/** Integer rendered size in px. */
export const sizeField = (max = 2500) => z.number().min(0).max(max).multipleOf(1);

/** Uniform scale factor. */
export const scaleField = (max = 4) => z.number().min(0).max(max);

/** A frame number within a scene. */
export const frameField = (max: number) => z.number().min(0).max(max).multipleOf(1);

/** A 0..1 unit (opacity, boil, grain, etc.). */
export const unitField = (max = 1) => z.number().min(0).max(max);

/** A hex color (renders as a color swatch/picker in Studio). */
export const colorField = () => zColor();

/** Font size in px. */
export const fontSizeField = (max = 600) => z.number().min(1).max(max).multipleOf(1);

/** Font weight (100..900 in 100-steps). */
export const fontWeightField = () => z.number().min(100).max(900).multipleOf(100);

/** Letter spacing in px (negative = tighter). */
export const letterSpacingField = () => z.number().min(-10).max(40);

/** Rotation in degrees. */
export const rotationField = () => z.number().min(-180).max(180);

/** Parallax depth factor (negative = counter-drift). */
export const parallaxField = () => z.number().min(-1).max(2);

/** Layer stack z-value. */
export const zField = () => z.number().min(0).max(10).multipleOf(1);

/** Shared layer-stacking props present on every scene. */
export const layerZFields = {
  backgroundZ: zField(),
  midgroundZ: zField(),
  textZ: zField(),
  foregroundZ: zField(),
};

/** Shared locale/language fields present on every scene. */
export const localeFields = {
  locale: z.string(),
  language: z.string(),
};

/** The film-treatment tuning block (grain / scanlines / grade / weave). */
export const FILM_SCHEMA = z.object({
  grain: unitField(),
  scanlines: z.boolean(),
  vignette: unitField(),
  saturate: unitField(3),
  contrast: unitField(3),
  sepia: unitField(),
  brightness: unitField(3),
  weave: unitField(),
});
