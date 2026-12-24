import type { CSSProperties } from "react";

/**
 * Scroll-reveal styles (animated in app/globals.css):
 *  up      - rise and fade in
 *  blur-up - rise, fade and un-blur (headings)
 *  left / right - slide in from that side
 *  scale   - grow slightly and fade in
 *  wipe    - unveil downwards (images)
 *  draw    - for elements with their own line/pixel animations
 */
export type RevealKind = "up" | "blur-up" | "left" | "right" | "scale" | "wipe" | "draw";

/** Spread onto a server-rendered element to reveal it on scroll, after `delay` seconds. */
export function reveal(kind: RevealKind = "up", delay = 0, style?: CSSProperties) {
  return {
    "data-reveal": kind,
    style: { "--d": `${delay}s`, ...style } as CSSProperties,
  };
}
