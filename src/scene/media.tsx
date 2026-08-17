import type { CSSProperties } from "react";
import { Img, Video as RemotionVideo } from "remotion";

/**
 * Media props ("real footage") for scenes. Drop these inside an <Asset>
 * exactly like the shapes in elements.tsx — the Asset wrapper gives you
 * x/y/scale/rotation/opacity and enter/exit animation.
 *
 * Local files live in the project's `public/` folder and are referenced with
 * `staticFile("path/in/public.png")`. Remote URLs can be passed straight
 * through as `src`.
 */

export type ImageProps = {
  /** `staticFile("...")` for a `public/` file, or a full http(s) URL. */
  src: string;
  /** Rendered width in px. Omit to use the image's natural width. */
  width?: number;
  /** Rendered height in px. Omit to use the image's natural height. */
  height?: number;
  style?: CSSProperties;
};

/**
 * A still image. Use for photos, backgrounds, logos, and texture plates.
 *
 * ```tsx
 * import { staticFile } from "remotion";
 * <Asset x={0} y={0} enter={{ from: "fade" }}>
 *   <Image src={staticFile("bg.png")} width={1920} height={1080} />
 * </Asset>
 * ```
 */
export const Image: React.FC<ImageProps> = ({ src, width, height, style }) => {
  return (
    <Img
      src={src}
      width={width}
      height={height}
      style={{ objectFit: "cover", ...style }}
    />
  );
};

export type VideoProps = {
  /** `staticFile("...")` for a `public/` file, or a full http(s) URL. */
  src: string;
  width?: number;
  height?: number;
  /** Mute by default — most scene footage should not blast audio. */
  muted?: boolean;
  /** Loop the clip for the duration of the composition. */
  loop?: boolean;
  /** 0–1 volume (only audible when not muted). */
  volume?: number;
  /** Trim start, in seconds. */
  startFrom?: number;
  /** Trim end, in seconds. */
  endAt?: number;
  style?: CSSProperties;
};

/**
 * A video clip. Use for b-roll, animated backgrounds, and full-bleed footage.
 *
 * ```tsx
 * import { staticFile } from "remotion";
 * <Asset x={0} y={0} scale={1.2} enter={{ from: "fade" }}>
 *   <Video src={staticFile("clip.mp4")} width={1920} height={1080} muted loop />
 * </Asset>
 * ```
 */
export const Video: React.FC<VideoProps> = ({
  src,
  width,
  height,
  muted = true,
  loop = false,
  volume,
  startFrom,
  endAt,
  style,
}) => {
  return (
    <RemotionVideo
      src={src}
      width={width}
      height={height}
      muted={muted}
      loop={loop}
      volume={volume}
      startFrom={startFrom}
      endAt={endAt}
      style={{ objectFit: "cover", ...style }}
    />
  );
};
