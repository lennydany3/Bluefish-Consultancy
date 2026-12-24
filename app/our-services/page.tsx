import type { Metadata } from "next";
import { Contact } from "@/components/Contact";
import { HowItWorks } from "@/components/HowItWorks";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { PageSection } from "@/components/PageSection";
import { ServiceCard } from "@/components/ServiceCard";
import { claimIcons, serviceIcons } from "@/lib/pixel-art";
import { pageMetadata } from "@/lib/page-metadata";
import { serviceContent } from "@/lib/services-content";
import { breadcrumbJsonLd, type Crumb } from "@/lib/structured-data";

const path = "/our-services";

export const metadata: Metadata = pageMetadata({
  path,
  title: "PF, ESI, Payroll and Labour Law Services in Chennai",
  description:
    "PF registration and filing, stuck PF claims, ESI and payroll, labour law advisory and SEZ compliance from Bluefish Consultancy in Chennai, for businesses across India.",
});

const crumbs: Crumb[] = [
  { name: "Home", path: "/" },
  { name: "Our services", path },
];

const icons = {
  "pf-registration-and-filing": serviceIcons.pf,
  "pf-claim-problems": claimIcons[1],
  "esi-and-payroll": serviceIcons.payroll,
  "labour-law-advisory": serviceIcons.labour,
  "sez-compliance": serviceIcons.factory,
} as const;

export default function OurServices() {
  return (
    <main>
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <PageHero
        crumbs={crumbs}
        title="PF, ESI, payroll and labour law services"
        lead={
          <p>
            Bluefish Consultancy handles PF, ESI, payroll and labour law compliance for employers, and helps employees
            whose PF claims are stuck. We work from our office in Chennai with businesses and people across India.
          </p>
        }
      />
      <PageSection title="Choose a service" intro="Each page explains what we handle, who it is for and how we work.">
        <div className="services-grid services-grid-page">
          {serviceContent.map((s, i) => (
            <ServiceCard
              key={s.slug}
              title={s.name}
              text={s.answer[0]}
              icon={icons[s.slug as keyof typeof icons]}
              href={s.path}
              delay={0.06 * i}
            />
          ))}
        </div>
      </PageSection>
      <HowItWorks />
      <Contact />
    </main>
  );
}
