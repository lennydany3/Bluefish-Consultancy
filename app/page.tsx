import type { Metadata } from "next";
import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Hero } from "@/components/Hero";
import { HowItWorks } from "@/components/HowItWorks";
import { IntroLoader } from "@/components/IntroLoader";
import { JsonLd } from "@/components/JsonLd";
import { PfClaims } from "@/components/PfClaims";
import { Services } from "@/components/Services";
import { Stats } from "@/components/Stats";
import { pageMetadata } from "@/lib/page-metadata";
import { businessJsonLd } from "@/lib/structured-data";

export const metadata: Metadata = pageMetadata({
  path: "/",
  title: "PF & ESI Consultants in Chennai | Bluefish Consultancy",
  description:
    "Bluefish Consultancy handles PF, ESI, payroll and labour law compliance for businesses in Chennai and across India, including stuck PF claims. Call +91 97104 05200.",
});

// A Server Component: the whole page is rendered to HTML on the server.
// The header, footer and client behaviour come from app/layout.tsx.
export default function Home() {
  return (
    <>
      <IntroLoader />
      <main>
        <JsonLd data={businessJsonLd({ withFounder: true })} />
        <Hero />
        <Stats />
        <Services />
        <PfClaims />
        <About />
        <HowItWorks />
        <Contact />
      </main>
    </>
  );
}
