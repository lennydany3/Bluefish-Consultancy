"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * Sends a GA4 event when someone taps a phone, WhatsApp or email link:
 * phone_click, whatsapp_click or email_click, with the page and link text.
 * One delegated listener covers every link on every page.
 */
export function ContactClickTracking() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.("a[href]");
      if (!(link instanceof HTMLAnchorElement) || !window.gtag) return;
      const href = link.href;
      const event = href.startsWith("tel:")
        ? "phone_click"
        : href.startsWith("mailto:")
          ? "email_click"
          : /^https:\/\/(wa\.me|api\.whatsapp\.com)\//.test(href)
            ? "whatsapp_click"
            : null;
      if (!event) return;
      window.gtag("event", event, {
        link_text: link.textContent?.trim().slice(0, 100),
        page_path: window.location.pathname,
      });
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);
  return null;
}
