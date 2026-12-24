"use client";

import { useEffect, useState, type ReactNode } from "react";

type HeaderShellProps = {
  children: ReactNode;
  /** Section ids, in page order, that a nav link can point to. */
  sectionIds: readonly string[];
};

/**
 * Client wrapper for the server-rendered header. It only sets two data
 * attributes; CSS does the rest:
 *  - data-scrolled: the page has scrolled, so the bar tightens and gets a shadow.
 *  - data-active:   the section in view, so its nav link is highlighted.
 */
export function HeaderShell({ children, sectionIds }: HeaderShellProps) {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("top");

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 24);

      // The active section is the last one whose top has passed 40% of the viewport.
      const line = window.innerHeight * 0.4;
      let current = "top";
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      setActive(atBottom ? sectionIds[sectionIds.length - 1] : current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [sectionIds]);

  return (
    <header className="site-header" data-scrolled={scrolled ? "" : undefined} data-active={active}>
      {children}
    </header>
  );
}
