import { About } from "@/components/About";
import { BackToTop } from "@/components/BackToTop";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { HowItWorks } from "@/components/HowItWorks";
import { IntroLoader } from "@/components/IntroLoader";
import { PfClaims } from "@/components/PfClaims";
import { ScrollReveal } from "@/components/ScrollReveal";
import { Services } from "@/components/Services";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Stats } from "@/components/Stats";

// A Server Component: the whole page is rendered to HTML on the server.
// Small client pieces add behaviour on top: SmoothScroll, ScrollReveal,
// BackToTop, HeaderShell (scroll state), MobileMenu and HeroParallax.
export default function Home() {
  return (
    <div id="top" className="site">
      <IntroLoader />
      <div className="scroll-progress" aria-hidden="true" />
      <Header />
      <main>
        <Hero />
        <Stats />
        <Services />
        <PfClaims />
        <About />
        <HowItWorks />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
      <SmoothScroll />
      <ScrollReveal />
    </div>
  );
}
