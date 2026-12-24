import type { ReactNode } from "react";

type SectionHeadingProps = {
  children: ReactNode;
  /** Second part of the heading, shown in a softer colour. */
  muted?: ReactNode;
  /** Put the muted part on its own line. */
  mutedOnNewLine?: boolean;
  /** "light" for headings on the dark blue sections. */
  tone?: "dark" | "light";
  className?: string;
};

/** The h2 used by every section: Urbanist, with an optional muted tail. */
export function SectionHeading({ children, muted, mutedOnNewLine, tone = "dark", className }: SectionHeadingProps) {
  const classes = ["heading", tone === "light" && "heading-light", className].filter(Boolean).join(" ");
  return (
    <h2 className={classes}>
      {children}
      {muted ? (
        <>
          {mutedOnNewLine ? null : " "}
          <span className={mutedOnNewLine ? "heading-muted heading-muted-block" : "heading-muted"}>{muted}</span>
        </>
      ) : null}
    </h2>
  );
}
