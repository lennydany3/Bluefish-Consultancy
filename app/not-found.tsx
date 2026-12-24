import type { Metadata } from "next";
import Link from "next/link";
import { HeroParticles } from "@/components/HeroParticles";
import { PageSection } from "@/components/PageSection";
import { PillButton } from "@/components/PillButton";
import { PixelArt } from "@/components/PixelArt";
import { Wave } from "@/components/Wave";
import { heroWave, smallFish } from "@/lib/pixel-art";
import { notFoundDigits, questionBubble } from "@/lib/pixel-icons";
import { reveal } from "@/lib/reveal";
import { navLinks } from "@/lib/site-content";
import { serviceContent } from "@/lib/services-content";
import { whatsappLink } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

/**
 * Shown for any unknown URL, with a real 404 status. One screen of sea:
 * a pixel "404", a little fish that has lost its way, and routes back.
 */
export default function NotFound() {
  return (
    <main>
      <section className="nf">
        <HeroParticles />
        <Wave
          art={heroWave}
          position="bottom"
          desktop={{ width: 2400, height: 440 }}
          mobile={{ width: 800, height: 200 }}
          className="hero-wave"
        />
        <div className="nf-inner">
          <div className="nf-art" aria-hidden="true">
            <PixelArt art={notFoundDigits} width={520} height={208} className="nf-digits" />
            <div className="nf-fish">
              <PixelArt art={questionBubble} width={42} height={60} className="nf-bubble" />
              <PixelArt art={smallFish} width={80} height={48} className="nf-fish-svg" />
            </div>
          </div>
          <p className="nf-eyebrow">Error 404</p>
          <h1 className="nf-title">This page has swum away</h1>
          <p className="nf-text">
            The link may be old or mistyped. Let&apos;s get you back to calmer waters.
          </p>
          <div className="nf-actions">
            <PillButton href="/">Back to home</PillButton>
            <Link href="/our-services" className="link-light">
              See our services
            </Link>
            <a href={whatsappLink("chat")} className="link-light" target="_blank" rel="noopener noreferrer">
              Ask us on WhatsApp
            </a>
          </div>
        </div>
      </section>

      <PageSection title="Looking for one of these?">
        <ul className="related">
          {[
            ...navLinks.filter((l) => l.href !== "/").map((l) => ({ href: l.href, name: l.label, text: "" })),
            ...serviceContent.map((s) => ({ href: s.path, name: s.name, text: s.answer[0] })),
          ].map((l, i) => (
            <li key={l.href} {...reveal("up", Math.min(i, 5) * 0.05)}>
              <Link href={l.href} className="related-link">
                <span className="related-name">{l.name}</span>
                {l.text ? <span className="related-text">{l.text}</span> : null}
              </Link>
            </li>
          ))}
        </ul>
      </PageSection>
    </main>
  );
}
