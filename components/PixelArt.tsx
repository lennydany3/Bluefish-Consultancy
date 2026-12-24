import type { CSSProperties } from "react";
import type { PixelArtData, ResponsiveArt } from "@/lib/pixel-art";

type PixelArtProps = {
  art: PixelArtData;
  width: number;
  height: number;
  className?: string;
  /** Class put on every path, e.g. "gp" for the card-corner hover effect. */
  layerClassName?: string;
  /** Give a label only when the art carries meaning; otherwise it is hidden from screen readers. */
  label?: string;
  style?: CSSProperties;
};

/** Draws pixel art (layers of 1x1 squares) as a crisp, scalable SVG. Server component. */
export function PixelArt({ art, width, height, className, layerClassName, label, style }: PixelArtProps) {
  return (
    <svg
      width={width}
      height={height}
      viewBox={art.viewBox}
      shapeRendering="crispEdges"
      className={["pixel-art", className].filter(Boolean).join(" ")}
      style={style}
      {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })}
    >
      {art.layers.map(([fill, d], i) => (
        <path key={i} fill={fill} d={d} className={layerClassName} />
      ))}
    </svg>
  );
}

type ResponsivePixelArtProps = {
  art: ResponsiveArt;
  desktop: { width: number; height: number };
  mobile: { width: number; height: number };
  className?: string;
};

/**
 * Renders the desktop and mobile versions of a piece of art; CSS shows the
 * right one, so the server sends the same HTML to every device.
 */
export function ResponsivePixelArt({ art, desktop, mobile, className }: ResponsivePixelArtProps) {
  return (
    <>
      <PixelArt art={art.desktop} {...desktop} className={`art-desktop ${className ?? ""}`} />
      <PixelArt art={art.mobile} {...mobile} className={`art-mobile ${className ?? ""}`} />
    </>
  );
}
