import type { CSSProperties } from "react";
import { logoMark, logoViewBox, logoWordmark } from "@/lib/logo";

/**
 * Bluefish logo, inlined so the fish mark can animate: on hover each
 * row of pixels sways in turn, like the fish is swimming. CSS only.
 */
export function Logo() {
  return (
    <a href="#top" className="logo" aria-label="Bluefish Consultancy, back to top">
      <svg width={166} height={30} viewBox={logoViewBox} aria-hidden="true" className="logo-svg">
        <g shapeRendering="crispEdges" className="logo-mark">
          {logoMark.map(([x, y, width, height, fill]) => (
            <rect
              key={`${x}-${y}`}
              className="logo-px"
              x={x}
              y={y}
              width={width}
              height={height}
              fill={fill}
              style={{ "--row": y / 3 } as CSSProperties}
            />
          ))}
        </g>
        <path className="logo-word" fill={logoWordmark.fill} d={logoWordmark.d} />
      </svg>
    </a>
  );
}
