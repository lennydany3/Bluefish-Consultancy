import type { CSSProperties } from "react";
import { fishBlink, fishPixels, type FishPixel } from "@/lib/pixel-art";

type PixelFishProps = { className?: string };

/** Pixels from this column rightwards form the tail, which sways on its own. */
const TAIL_START_X = 20;

const body = fishPixels.filter(([x]) => x < TAIL_START_X);
const tail = fishPixels.filter(([x]) => x >= TAIL_START_X);

/** Bubbles rising from the mouth: [x, y, size, delay in s]. */
const bubbles = [
  [-1.6, 5.6, 0.7, 0],
  [-2.4, 6.4, 0.5, 1.3],
  [-1.2, 6.8, 0.45, 2.4],
] as const;

function Pixels({ pixels }: { pixels: readonly FishPixel[] }) {
  return pixels.map(([x, y, fill, k, delay]) => (
    <rect
      key={`${x}-${y}`}
      className={`f k${k}`}
      x={x}
      y={y}
      width={1}
      height={1}
      fill={fill}
      // Pixels assemble once the intro loader has lifted (var(--intro)).
      style={{ animationDelay: `calc(var(--intro) + ${(delay * 1.15).toFixed(2)}s)` }}
    />
  ));
}

/**
 * The hero fish: every pixel glides into place, then the fish floats,
 * its tail sways, it blinks and blows the odd bubble. CSS only.
 */
export function PixelFish({ className }: PixelFishProps) {
  return (
    <svg
      className={className}
      role="img"
      aria-label="A blue fish built from square pixels"
      width={560}
      height={300}
      viewBox="0 0 28 15"
      shapeRendering="crispEdges"
      overflow="visible"
    >
      <g className="fish-body">
        <Pixels pixels={body} />
        {fishBlink.map(([fill, d]) => (
          <path key={d} className="blink" fill={fill} d={d} />
        ))}
      </g>
      <g className="fish-tail">
        <Pixels pixels={tail} />
      </g>
      <g className="fish-bubbles" aria-hidden="true">
        {bubbles.map(([x, y, size, delay]) => (
          <rect
            key={delay}
            className="bubble"
            x={x}
            y={y}
            width={size}
            height={size}
            fill="#CFE1FA"
            style={{ "--bubble-delay": `${delay}s` } as CSSProperties}
          />
        ))}
      </g>
    </svg>
  );
}
