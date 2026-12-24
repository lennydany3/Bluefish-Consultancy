"use client";

import Lenis from "lenis";
import { useEffect } from "react";

/**
 * Smooth, eased wheel scrolling (Lenis) and smooth anchor jumps that land
 * below the fixed header. The page still scrolls natively underneath, so
 * scroll events, keyboard and touch keep working. Off for reduced motion.
 */
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.09,
      wheelMultiplier: 1,
      anchors: { offset: -100, duration: 1.4 },
    });
    return () => lenis.destroy();
  }, []);

  return null;
}
