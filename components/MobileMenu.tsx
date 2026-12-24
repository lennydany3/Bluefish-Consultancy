"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import type { NavLink } from "@/lib/site-content";
import { menuIcon, type PixelArtData } from "@/lib/pixel-art";
import { PixelArt } from "./PixelArt";

type MobileMenuProps = { links: readonly NavLink[]; cta: { label: string; href: string } };

const closeIcon: PixelArtData = {
  viewBox: "0 0 5 5",
  layers: [["#0B1B4A", "M0 0h1v1h-1zM4 0h1v1h-1zM1 1h1v1h-1zM3 1h1v1h-1zM2 2h1v1h-1zM1 3h1v1h-1zM3 3h1v1h-1zM0 4h1v1h-1zM4 4h1v1h-1z"]],
};

/**
 * Burger button and drop-down, shown below 1240px. Closes on link click,
 * Escape, or a click outside.
 */
export function MobileMenu({ links, cta }: MobileMenuProps) {
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    const onPointer = (e: PointerEvent) => {
      const target = e.target as Node;
      if (!menuRef.current?.contains(target) && !buttonRef.current?.contains(target)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <button
        ref={buttonRef}
        className="menu-btn"
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((v) => !v)}
      >
        {open ? (
          <PixelArt art={closeIcon} width={20} height={20} />
        ) : (
          <PixelArt art={menuIcon} width={24} height={20} />
        )}
      </button>
      {open ? (
        <div ref={menuRef} id={menuId} className="mobile-menu">
          {links.map((link) => (
            <Link key={link.label} href={link.href} onClick={close} className="mobile-link" data-section={link.section}>
              <span className="mobile-link-text">{link.label}</span>
            </Link>
          ))}
          <a href={cta.href} onClick={close} className="mobile-link mobile-cta" target="_blank" rel="noopener noreferrer">
            <span className="mobile-link-text">{cta.label}</span>
          </a>
        </div>
      ) : null}
    </>
  );
}
