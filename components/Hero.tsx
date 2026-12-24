import { hero } from "@/lib/site-content";
import { whatsappLink } from "@/lib/whatsapp";
import { heroWave } from "@/lib/pixel-art";
import { HeroParallax } from "./HeroParallax";
import { HeroParticles } from "./HeroParticles";
import { PillButton } from "./PillButton";
import { PixelFish } from "./PixelFish";
import { Wave } from "./Wave";

const corners = ["tl", "tr", "bl", "br"] as const;

/**
 * Hero. Everything animates in with CSS once the intro loader lifts
 * (timed by var(--intro)); HeroParallax adds a light pointer drift.
 */
export function Hero() {
  return (
    <section id="hero" className="hero">
      <HeroParticles />
      <Wave
        art={heroWave}
        position="bottom"
        desktop={{ width: 2400, height: 440 }}
        mobile={{ width: 800, height: 200 }}
        className="hero-wave"
      />
      <div className="hero-inner">
        <div className="hero-frame">
          <div className="hero-copy">
            <p className="hero-eyebrow hero-rise" style={{ animationDelay: "calc(var(--intro) + 0.05s)" }}>
              <span className="hero-eyebrow-px" aria-hidden="true" />
              {hero.eyebrow}
            </p>
            <h1 className="hero-title">
              {hero.titleLines.map((line, i) => (
                <span key={line} className="hero-title-line line-mask">
                  <span className="line-inner" style={{ animationDelay: `calc(var(--intro) + ${0.15 + i * 0.1}s)` }}>
                    {line}
                  </span>
                </span>
              ))}
              <span className="hero-highlight">
                <span className="highlight-text">{hero.highlight}</span>
                {corners.map((c, i) => (
                  <span
                    key={c}
                    aria-hidden="true"
                    className={`corner corner-${c}`}
                    style={{ animationDelay: `calc(var(--intro) + ${0.85 + i * 0.07}s)` }}
                  />
                ))}
              </span>
            </h1>
            <p className="hero-text hero-rise" style={{ animationDelay: "calc(var(--intro) + 0.6s)" }}>
              {hero.text}
            </p>
            <div className="hero-actions hero-rise" style={{ animationDelay: "calc(var(--intro) + 0.75s)" }}>
              <PillButton href={whatsappLink("consultation")} external>
                Book a free consultation
              </PillButton>
              <a href="#services" className="link-light">
                See our services
              </a>
            </div>
          </div>
          <div className="fish">
            <PixelFish className="fish-svg" />
          </div>
        </div>
      </div>
      <HeroParallax targetId="hero" />
    </section>
  );
}
