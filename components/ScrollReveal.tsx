"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const easeOutExpo = (t: number) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t));

/** Counts a number up from 0 to its final value, keeping its format ("1,000+"). */
function countUp(el: HTMLElement) {
  const target = Number(el.dataset.count);
  const suffix = el.dataset.suffix ?? "";
  const grouped = el.dataset.grouped === "true";
  const duration = 1600;
  const start = performance.now();
  const format = (n: number) => (grouped ? n.toLocaleString("en-IN") : String(n)) + suffix;

  const tick = (now: number) => {
    const t = Math.min((now - start) / duration, 1);
    el.textContent = format(Math.round(easeOutExpo(t) * target));
    if (t < 1) requestAnimationFrame(tick);
  };
  el.textContent = format(0);
  requestAnimationFrame(tick);
}

/**
 * Reveals server-rendered elements marked with data-reveal as they scroll
 * into view, by setting data-revealed (CSS does the animation). Number
 * elements marked with data-count inside them count up.
 *
 * It also pauses looping decoration in sections that are off screen.
 *
 * Content is only hidden once this has run (html[data-reveal-ready]), so
 * without JavaScript everything simply shows.
 */
export function ScrollReveal() {
  // Runs again on every page change, for the new page's elements.
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const elements = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]:not([data-revealed])"));

    if (reduced || !("IntersectionObserver" in window)) {
      elements.forEach((el) => el.setAttribute("data-revealed", ""));
      return;
    }

    // Sections out of view get data-offscreen, which pauses their looping
    // decoration (fish, waves, sparkles) so it costs nothing while unseen.
    const visibility = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          entry.target.toggleAttribute("data-offscreen", !entry.isIntersecting);
        }
      },
      { rootMargin: "200px 0px" },
    );
    document.querySelectorAll("main > section, footer").forEach((section) => visibility.observe(section));

    const reveal = (el: HTMLElement) => {
      el.setAttribute("data-revealed", "");
      const counters = el.matches("[data-count]")
        ? [el]
        : Array.from(el.querySelectorAll<HTMLElement>("[data-count]"));
      counters.forEach(countUp);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          reveal(entry.target as HTMLElement);
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.12 },
    );

    // Anything already above the viewport (e.g. after a reload mid-page) shows at once.
    for (const el of elements) {
      if (el.getBoundingClientRect().bottom < 0) el.setAttribute("data-revealed", "");
      else observer.observe(el);
    }
    root.setAttribute("data-reveal-ready", "");

    return () => {
      observer.disconnect();
      visibility.disconnect();
    };
  }, [pathname]);

  return null;
}
