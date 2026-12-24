"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { sectionForPath } from "@/lib/site-content";

/**
 * Client wrapper for the server-rendered header. It only sets two data
 * attributes; CSS does the rest:
 *  - data-scrolled: the page has scrolled, so the bar tightens and gets a shadow.
 *  - data-active:   the section of the site you are on, so its nav link is underlined.
 */
export function HeaderShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 24);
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
    <header
      className="site-header"
      data-scrolled={scrolled ? "" : undefined}
      data-active={sectionForPath(pathname) || undefined}
    >
      {children}
    </header>
  );
}
