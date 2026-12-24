import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";
import { contact, mapsHref, navLinks } from "@/lib/site-content";
import { serviceContent } from "@/lib/services-content";
import { footerIcons, seabed } from "@/lib/pixel-icons";
import { smallFish } from "@/lib/pixel-art";
import { reveal } from "@/lib/reveal";
import { whatsappLink } from "@/lib/whatsapp";
import { Logo } from "./Logo";
import { PillButton } from "./PillButton";
import { PixelArt } from "./PixelArt";

/** Fish swimming along the seabed: [lane top in px, size scale, duration s, delay s]. */
const school = [
  [8, 1, 38, 0],
  [26, 0.8, 46, -14],
  [4, 0.7, 52, -30],
] as const;

function InfoCard({
  icon,
  label,
  delay,
  children,
}: {
  icon: keyof typeof footerIcons;
  label: string;
  delay: number;
  children: ReactNode;
}) {
  return (
    // The reveal sits on a wrapper so its delay never slows the card's hover.
    <div className="footer-card-wrap" {...reveal("up", delay)}>
      <div className="footer-card">
        <span className="footer-icon">
          <PixelArt art={footerIcons[icon]} width={24} height={24} />
        </span>
        <div className="footer-label">{label}</div>
        {children}
      </div>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="sec footer">
      <div className="container">
        {/* Brand and a last call to action. */}
        <div className="footer-top">
          <div className="footer-brand" {...reveal("up")}>
            <Logo tone="light" width={176} />
            <p className="footer-tagline">
              PF, ESI, payroll and labour law compliance for businesses across India, made clear.
            </p>
          </div>
          <div className="footer-cta" {...reveal("up", 0.1)}>
            <PillButton href={whatsappLink("chat")} external>
              Chat on WhatsApp
            </PillButton>
            <a href={contact.phoneHref} className="footer-call">
              or call <span>{contact.phoneLabel}</span>
            </a>
          </div>
        </div>

        <div className="footer-divider" aria-hidden="true" />

        <div className="footer-grid">
          <InfoCard icon="phone" label="Phone" delay={0}>
            <a href={contact.phoneHref} className="footer-link">
              {contact.phoneLabel}
            </a>
          </InfoCard>
          <InfoCard icon="mail" label="Email" delay={0.08}>
            <a href={`mailto:${contact.email}`} className="footer-link footer-email">
              {contact.email}
            </a>
          </InfoCard>
          <InfoCard icon="pin" label="Corporate office" delay={0.16}>
            <a href={mapsHref} className="footer-link footer-address" target="_blank" rel="noopener noreferrer">
              {contact.address}
            </a>
          </InfoCard>
          <InfoCard icon="clock" label="Hours" delay={0.24}>
            <dl className="footer-hours">
              {contact.hours.map((h) => (
                <div key={h.days} className="footer-hours-row">
                  <dt>{h.days}</dt>
                  <dd>{h.time}</dd>
                </div>
              ))}
            </dl>
          </InfoCard>
          <nav aria-label="Footer" className="footer-nav" {...reveal("up", 0.32)}>
            <div className="footer-label">Explore</div>
            {navLinks.map((link) => (
              <Link key={link.label} href={link.href} className="footer-nav-link">
                <span className="footer-nav-arrow">
                  <PixelArt art={footerIcons.arrow} width={14} height={10} />
                </span>
                <span className="footer-nav-text">{link.label}</span>
              </Link>
            ))}
          </nav>
        </div>

        <nav aria-label="Services" className="footer-services" {...reveal("up")}>
          <span className="footer-label">Services</span>
          {serviceContent.map((s) => (
            <Link key={s.slug} href={s.path} className="footer-link">
              {s.name}
            </Link>
          ))}
        </nav>

        <div className="footer-bottom">
          <span>© Bluefish Consultancy. All rights reserved.</span>
          <span>Website by Ascendry</span>
        </div>
      </div>

      {/* Pixel seabed with a few fish swimming by. */}
      <div className="footer-sea" aria-hidden="true">
        {school.map(([top, scale, duration, delay], i) => (
          <span
            key={i}
            className="footer-swimmer"
            style={{ top, "--s": scale, "--dur": `${duration}s`, "--delay": `${delay}s` } as CSSProperties}
          >
            <PixelArt art={smallFish} width={40} height={24} />
          </span>
        ))}
        <PixelArt art={seabed} width={1600} height={120} className="footer-seabed" />
      </div>
    </footer>
  );
}
