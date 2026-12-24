"use client";

import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef } from "react";

/**
 * Smooth, eased wheel scrolling (Lenis) and smooth anchor jumps that land
 * below the fixed header. The page still scrolls natively underneath, so
 * scroll events, keyboard and touch keep working. Off for reduced motion.
 *
 * On a move to another page it jumps to the top, and marks the intro as
 * seen so the loader never replays when you come back to the home page.
 */
export function SmoothScroll() {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);
  const firstPath = useRef(pathname);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // lerp 0.12: smooth, but the page follows the wheel closely enough not
    // to feel floaty. Touch keeps its native scrolling (fastest on phones).
    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.12,
      wheelMultiplier: 1,
      smoothWheel: true,
      syncTouch: false,
      anchors: { offset: -100, duration: 1.2 },
    });
    lenisRef.current = lenis;
    return () => {
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Before paint on a page change, so the loader cannot flash.
  useLayoutEffect(() => {
    if (pathname === firstPath.current) return;
    firstPath.current = pathname;
    document.documentElement.setAttribute("data-intro", "skip");
    if (!window.location.hash) lenisRef.current?.scrollTo(0, { immediate: true, force: true });
  }, [pathname]);

  return null;
}
