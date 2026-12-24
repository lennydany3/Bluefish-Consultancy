import type { Metadata } from "next";
import { Contact } from "@/components/Contact";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { PageSection } from "@/components/PageSection";
import { PillButton } from "@/components/PillButton";
import { PixelArt } from "@/components/PixelArt";
import { pageMetadata } from "@/lib/page-metadata";
import { footerIcons } from "@/lib/pixel-icons";
import { reveal } from "@/lib/reveal";
import { contact, mapsHref } from "@/lib/site-content";
import { breadcrumbJsonLd, businessJsonLd, type Crumb } from "@/lib/structured-data";
import { whatsappLink } from "@/lib/whatsapp";

const path = "/contact";

export const metadata: Metadata = pageMetadata({
  path,
  title: "Contact Bluefish Consultancy, Chennai",
  description:
    "Call or WhatsApp +91 97104 05200, email rvijayanand79@gmail.com, or visit 3/22, Chinnaswamy St, Agaram, Perambur, Chennai. Open Monday to Saturday.",
});

const crumbs: Crumb[] = [
  { name: "Home", path: "/" },
  { name: "Contact", path },
];

const whatsappLabel = contact.phoneLabel;

export default function ContactPage() {
  const cards = [
    {
      icon: footerIcons.phone,
      label: "Phone",
      body: (
        <a href={contact.phoneHref} className="info-link">
          {contact.phoneLabel}
        </a>
      ),
    },
    {
      icon: footerIcons.chat,
      label: "WhatsApp",
      body: (
        <a href={whatsappLink("chat")} className="info-link" target="_blank" rel="noopener noreferrer">
          {whatsappLabel}
        </a>
      ),
    },
    {
      icon: footerIcons.mail,
      label: "Email",
      body: (
        <a href={`mailto:${contact.email}`} className="info-link info-email">
          {contact.email}
        </a>
      ),
    },
    {
      icon: footerIcons.pin,
      label: "Corporate office",
      body: (
        <>
          <address className="info-text">{contact.address}</address>
          <a href={mapsHref} className="info-small-link" target="_blank" rel="noopener noreferrer">
            Open in Google Maps
          </a>
        </>
      ),
    },
    {
      icon: footerIcons.clock,
      label: "Hours",
      body: (
        <dl className="info-hours">
          {contact.hours.map((h) => (
            <div key={h.days}>
              <dt>{h.days}</dt>
              <dd>{h.time}</dd>
            </div>
          ))}
        </dl>
      ),
    },
  ];

  return (
    <main>
      <JsonLd data={[businessJsonLd(), breadcrumbJsonLd(crumbs)]} />
      <PageHero
        crumbs={crumbs}
        title="Contact Bluefish Consultancy"
        lead={
          <p>
            Call, WhatsApp or email us, or visit our office in Perambur, Chennai. We work with businesses and people
            across India, and the first consultation is free.
          </p>
        }
      >
        <PillButton href={whatsappLink("consultation")} external>
          Book a free consultation
        </PillButton>
      </PageHero>
      <PageSection title="How to reach us">
        <div className="info-grid">
          {cards.map((c, i) => (
            <div key={c.label} className="info-card-wrap" {...reveal("up", i * 0.06)}>
              <div className="info-card">
                <span className="info-icon">
                  <PixelArt art={c.icon} width={24} height={24} />
                </span>
                <div className="info-label">{c.label}</div>
                {c.body}
              </div>
            </div>
          ))}
        </div>
      </PageSection>
      <Contact />
    </main>
  );
}
