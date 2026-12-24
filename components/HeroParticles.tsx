import type { CSSProperties } from "react";

const COUNT = 18;
const COLORS = ["#FFFFFF", "#CFE1FA", "#8DB8F0"];

/** Small deterministic pseudo-random generator, so server output never changes between builds. */
function rand(seed: number) {
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  return x - Math.floor(x);
}

const particles = Array.from({ length: COUNT }, (_, i) => ({
  left: `${(rand(i + 1) * 100).toFixed(1)}%`,
  top: `${(10 + rand(i + 21) * 70).toFixed(1)}%`,
  size: [4, 6, 8, 10][Math.floor(rand(i + 41) * 4)],
  color: COLORS[i % COLORS.length],
  opacity: (0.15 + rand(i + 61) * 0.4).toFixed(2),
  duration: `${(10 + rand(i + 81) * 10).toFixed(1)}s`,
  delay: `${(-rand(i + 101) * 20).toFixed(1)}s`,
  drift: `${Math.round((rand(i + 121) - 0.5) * 60)}px`,
}));

/** Pixel "plankton" drifting slowly upwards behind the hero content. */
export function HeroParticles() {
  return (
    <div className="hero-particles" aria-hidden="true">
      {particles.map((p, i) => (
        <span
          key={i}
          className="particle"
          style={
            {
              left: p.left,
              top: p.top,
              width: p.size,
              height: p.size,
              background: p.color,
              "--p-opacity": p.opacity,
              "--p-drift": p.drift,
              animationDuration: p.duration,
              animationDelay: p.delay,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
