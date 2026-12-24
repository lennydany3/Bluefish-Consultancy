import type { CSSProperties, ReactNode } from "react";
import { fishBlink, fishPixels, type FishPixel } from "@/lib/pixel-art";

type PixelFishProps = { className?: string };

/** Pixels from this column rightwards form the tail, which sways on its own. */
const TAIL_START_X = 20;

const body = fishPixels.filter(([x]) => x < TAIL_START_X);
const tail = fishPixels.filter(([x]) => x >= TAIL_START_X);

/** Bubbles rising from the mouth, in fish pixels: [x, y, size, delay in s]. */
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

function Layer({ className, children }: { className: string; children: ReactNode }) {
  return (
    <svg
      className={className}
      viewBox="0 0 28 15"
      preserveAspectRatio="xMidYMid meet"
      shapeRendering="crispEdges"
      overflow="visible"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

/**
 * The hero fish: every pixel glides into place, then the fish floats,
 * its tail sways, it blinks and blows the odd bubble. CSS only.
 *
 * Body, eye, tail and bubbles are separate layers so that, once assembled, the
 * float, tail wag and bubbles run on the compositor: the 242 pixels are
 * drawn once rather than redrawn on every frame.
 */
export function PixelFish({ className }: PixelFishProps) {
  return (
    <div className={className} role="img" aria-label="A blue fish built from square pixels">
      <Layer className="fish-layer fish-body">
        <Pixels pixels={body} />
      </Layer>
      <Layer className="fish-layer fish-eye blink">
        {fishBlink.map(([fill, d]) => (
          <path key={d} fill={fill} d={d} />
        ))}
      </Layer>
      <Layer className="fish-layer fish-tail">
        <Pixels pixels={tail} />
      </Layer>
      {bubbles.map(([x, y, size, delay]) => (
        <span
          key={delay}
          className="bubble"
          aria-hidden="true"
          style={
            {
              left: `${(x / 28) * 100}%`,
              top: `${(y / 15) * 100}%`,
              width: `${(size / 28) * 100}%`,
              "--bubble-delay": `${delay}s`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
