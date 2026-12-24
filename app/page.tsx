import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { HowItWorks } from "@/components/HowItWorks";
import { IntroLoader } from "@/components/IntroLoader";
import { PfClaims } from "@/components/PfClaims";
import { Services } from "@/components/Services";
import { Stats } from "@/components/Stats";

// A Server Component: the whole page is rendered to HTML on the server.
// Small client pieces: MobileMenu, HeaderShell (scroll state) and HeroParallax.
export default function Home() {
  return (
    <div id="top" className="site">
      <IntroLoader />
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
    </div>
  );
}
