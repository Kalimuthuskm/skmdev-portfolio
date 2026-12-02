import type { CSSProperties } from "react";

/** Stagger helper for `[data-reveal]` elements: `style={revealDelay(120)}`. */
export function revealDelay(ms: number): CSSProperties {
  return { "--reveal-delay": `${ms}ms` } as CSSProperties;
}
