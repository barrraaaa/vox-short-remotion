import { createContext, useContext } from "react";
import type { ReactNode } from "react";

/**
 * Parallax system for layered depth.
 *
 * Every layer in a scene can be given a depth factor (`Asset parallax` prop).
 * The factor scales a slow, deterministic camera drift — background stays at
 * 0, midground drifts gently, foreground drifts fastest — so layers no longer
 * move in lockstep.
 *
 * The drift is a pure function of an absolute frame count. Scenes normally
 * restart their clock at 0, so `ParallaxProvider` offsets the frame by the
 * scene's global start frame in the master timeline — that keeps the sway
 * continuous across hard cuts instead of jumping back to phase 0.
 */
const ParallaxContext = createContext(0);

export const ParallaxProvider: React.FC<{
  offset?: number;
  children: ReactNode;
}> = ({ offset = 0, children }) => {
  return (
    <ParallaxContext.Provider value={offset}>{children}</ParallaxContext.Provider>
  );
};

export const useParallaxOffset = () => useContext(ParallaxContext);

/**
 * Deterministic slow camera drift (px). Two sine components per axis at
 * different frequencies give a gentle multi-axis float rather than a single
 * predictable sway. Multiply by a per-asset depth factor.
 */
export const getParallaxDrift = (frame: number) => {
  const dx = Math.cos(frame * 0.011) * 16 + Math.sin(frame * 0.021) * 8;
  const dy = Math.sin(frame * 0.016) * 22 + Math.cos(frame * 0.007) * 6;
  return { dx, dy };
};
