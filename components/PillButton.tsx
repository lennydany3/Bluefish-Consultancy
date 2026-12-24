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

/** Rounded call-to-action link with an arrow in a circle. */
export function PillButton({ href, children, variant = "light", external = false }: PillButtonProps) {
  return (
    <a
      href={href}
      className={`pill pill-${variant}`}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
      <span className="pill-dot">
        <ArrowIcon color={variant === "light" ? "#FFFFFF" : "#0B1B4A"} />
      </span>
    </a>
  );
}
