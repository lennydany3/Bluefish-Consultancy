import Link from "next/link";
import type { CSSProperties } from "react";
import { logoMark, logoViewBox, logoWordmark } from "@/lib/logo";

/** On dark backgrounds the mark shifts one step lighter and the wordmark turns white. */
const lightTone: Record<string, string> = {
  "#5A8FDD": "#CFE1FA",
  "#1F4E9E": "#8DB8F0",
  "#0B1B4A": "#5A8FDD",
};

type LogoProps = {
  /** "dark" (default): navy logo for light backgrounds. "light": for the navy footer. */
  tone?: "dark" | "light";
  width?: number;
};

/**
 * Bluefish logo, inlined so the fish mark can animate: on hover each
 * row of pixels sways in turn, like the fish is swimming. CSS only.
 */
export function Logo({ tone = "dark", width = 166 }: LogoProps) {
  const light = tone === "light";
  return (
    <Link href="/" className={`logo logo-${tone}`} aria-label="Bluefish Consultancy, home">
      <svg width={width} height={(width * 30) / 166} viewBox={logoViewBox} aria-hidden="true" className="logo-svg">
        <g shapeRendering="crispEdges" className="logo-mark">
          {logoMark.map(([x, y, w, h, fill]) => (
            <rect
              key={`${x}-${y}`}
              className="logo-px"
              x={x}
              y={y}
              width={w}
              height={h}
              fill={light ? (lightTone[fill] ?? fill) : fill}
              style={{ "--row": y / 3 } as CSSProperties}
            />
          ))}
        </g>
        <path className="logo-word" fill={light ? "#FFFFFF" : logoWordmark.fill} d={logoWordmark.d} />
      </svg>
    </Link>
  );
}
