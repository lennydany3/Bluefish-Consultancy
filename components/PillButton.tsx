import type { ReactNode } from "react";
import { ArrowIcon } from "./ArrowIcon";

type PillButtonProps = {
  href: string;
  children: ReactNode;
  /** "light": white pill for dark backgrounds. "blue": blue pill for light backgrounds. */
  variant?: "light" | "blue";
};

/** Rounded call-to-action link with an arrow in a circle. */
export function PillButton({ href, children, variant = "light" }: PillButtonProps) {
  return (
    <a href={href} className={`pill pill-${variant}`}>
      {children}
      <span className="pill-dot">
        <ArrowIcon color={variant === "light" ? "#FFFFFF" : "#0B1B4A"} />
      </span>
    </a>
  );
}
