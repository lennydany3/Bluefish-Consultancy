import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowIcon } from "./ArrowIcon";

type PillButtonProps = {
  href: string;
  children: ReactNode;
  /** "light": white pill for dark backgrounds. "blue": blue pill for light backgrounds. */
  variant?: "light" | "blue";
  /** Open in a new tab (e.g. a WhatsApp chat). */
  external?: boolean;
};

/** Rounded call-to-action link with an arrow in a circle. Site pages use client-side navigation. */
export function PillButton({ href, children, variant = "light", external = false }: PillButtonProps) {
  const className = `pill pill-${variant}`;
  const content = (
    <>
      {children}
      <span className="pill-dot">
        <ArrowIcon color={variant === "light" ? "#FFFFFF" : "#0B1B4A"} />
      </span>
    </>
  );
  if (href.startsWith("/") && !external) {
    return (
      <Link href={href} className={className}>
        {content}
      </Link>
    );
  }
  return (
    <a href={href} className={className} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      {content}
    </a>
  );
}
