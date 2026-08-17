import { AbsoluteFill } from "remotion";
import type { SceneProps } from "./types";

/**
 * The reusable scene skeleton. Every scene you build should render this and
 * fill its layers. Layer order (back to front):
 *
 *   background (locked/static) → midground → children (text/content) → foreground
 *
 * Each layer is an `AbsoluteFill`, so anything inside it is positioned
 * relative to the full 1920x1080 frame.
 *
 * Example:
 * ```tsx
 * <Scene backgroundColor="#0b0b14" background={<MyStaticBG />}
 *   midground={<Asset x={-400} y={100}><Circle /></Asset>}
 *   foreground={<Asset x={0} y={400}><Bar /></Asset>}>
 *   <AnimatedText text="Hello" />
 * </Scene>
 * ```
 */
export const Scene: React.FC<SceneProps> = ({
  backgroundColor,
  background,
  midground,
  foreground,
  children,
  backgroundZ = 0,
  midgroundZ = 1,
  textZ = 2,
  foregroundZ = 3,
}) => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor,
        translate: "5.3px -2.7px",
      }}
    >
      {background ? (
        <AbsoluteFill style={{ zIndex: backgroundZ }}>
          {background}
        </AbsoluteFill>
      ) : null}
      {midground ? (
        <AbsoluteFill style={{ zIndex: midgroundZ }}>{midground}</AbsoluteFill>
      ) : null}
      {children ? (
        <AbsoluteFill style={{ zIndex: textZ }}>{children}</AbsoluteFill>
      ) : null}
      {foreground ? (
        <AbsoluteFill style={{ zIndex: foregroundZ }}>
          {foreground}
        </AbsoluteFill>
      ) : null}
    </AbsoluteFill>
  );
};
