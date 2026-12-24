"use client";

import { useEffect, useState } from "react";

/** Pixel "back to top" button that floats in after you scroll down a screen. */
export function BackToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setShow(window.scrollY > window.innerHeight * 0.9);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <a href="#top" className="to-top" data-show={show ? "" : undefined} aria-label="Back to top" tabIndex={show ? 0 : -1}>
      <svg width={18} height={18} viewBox="0 0 6 6" shapeRendering="crispEdges" aria-hidden="true">
        <path fill="currentColor" d="M2 0h2v1h-2zM1 1h4v1h-4zM0 2h6v1h-6zM2 3h2v3h-2z" />
      </svg>
    </a>
  );
}
