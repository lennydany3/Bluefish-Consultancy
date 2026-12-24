import type { Metadata } from "next";
import Link from "next/link";
import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { HowItWorks } from "@/components/HowItWorks";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { PageSection, PixelList } from "@/components/PageSection";
import { Stats } from "@/components/Stats";
import { pageMetadata } from "@/lib/page-metadata";
import { serviceContent } from "@/lib/services-content";
import { breadcrumbJsonLd, businessJsonLd, founderJsonLd, type Crumb } from "@/lib/structured-data";

const path = "/about-us";

export const metadata: Metadata = pageMetadata({
  path,
  title: "About Bluefish Consultancy, PF and ESI Consultants in Chennai",
  description:
    "Bluefish Consultancy is a PF, ESI, payroll and labour law compliance firm in Perambur, Chennai, founded by Joseph Vijay Anand, with 15+ years of experience.",
});

const crumbs: Crumb[] = [
  { name: "Home", path: "/" },
  { name: "About us", path },
];

export default function AboutUs() {
  return (
    <main>
      <JsonLd data={[businessJsonLd({ withFounder: true }), founderJsonLd(), breadcrumbJsonLd(crumbs)]} />
      <PageHero
        crumbs={crumbs}
        title="About Bluefish Consultancy"
        lead={
          <p>
            Bluefish Consultancy is a PF, ESI, payroll and labour law compliance firm based in Perambur, Chennai. We work
            with businesses across India, and with employees whose PF claims are stuck.
          </p>
        }
      />
      <Stats />
      <About showLink={false} />
      <PageSection tone="mist" title="What we do">
        <PixelList
          columns={2}
          items={serviceContent.map((s) => (
            <Link key={s.slug} href={s.path} className="inline-link">
              {s.name}
            </Link>
          ))}
        />
      </PageSection>
      <HowItWorks />
      <Contact />
    </main>
  );
}
