import type { CSSProperties } from "react";
import { logoMark, logoWordmark } from "@/lib/logo";
import { contactTopWave } from "@/lib/pixel-art";
import { ResponsivePixelArt } from "./PixelArt";

const BAR_SEGMENTS = 12;

/**
 * Intro loader, rendered on the server and animated with CSS alone, so it
 * shows on the very first paint with no JavaScript needed:
 *  1. the logo's fish swims in row by row and "Bluefish" is written out,
 *  2. a pixel progress bar fills,
 *  3. the navy curtain lifts with a pixel edge, revealing the hero.
 * It never blocks clicks, plays once per browser tab (see the script in
 * app/layout.tsx) and is skipped when reduced motion is on.
 */
export function IntroLoader() {
  return (
    <div className="intro" aria-hidden="true">
      <div className="intro-curtain">
        <div className="intro-stage">
          <svg className="intro-logo" viewBox="0 0 149 27" width={372} height={68}>
            <g shapeRendering="crispEdges">
              {logoMark.map(([x, y, width, height, fill], i) => (
                <rect
                  key={`${x}-${y}`}
                  className="intro-px"
                  x={x}
                  y={y}
                  width={width}
                  height={height}
                  fill={fill === "#0B1B4A" ? "#FFFFFF" : fill === "#1F4E9E" ? "#8DB8F0" : "#CFE1FA"}
                  style={{ "--i": i, "--row": y / 3 } as CSSProperties}
                />
              ))}
            </g>
            <clipPath id="intro-word-clip">
              <rect className="intro-word-reveal" x={50} y={-2} width={100} height={31} />
            </clipPath>
            <path clipPath="url(#intro-word-clip)" fill="#FFFFFF" d={logoWordmark.d} />
          </svg>
          <div className="intro-bar">
            {Array.from({ length: BAR_SEGMENTS }, (_, i) => (
              <span key={i} style={{ "--i": i } as CSSProperties} />
            ))}
          </div>
          <p className="intro-tagline">PF and labour compliance, made clear.</p>
        </div>
        <ResponsivePixelArt
          art={contactTopWave}
          desktop={{ width: 2400, height: 140 }}
          mobile={{ width: 800, height: 90 }}
          className="intro-edge"
        />
      </div>
    </div>
  );
}
