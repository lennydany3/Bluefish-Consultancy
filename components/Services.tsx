import { services } from "@/lib/site-content";
import { servicesBottomWave, servicesTopWave } from "@/lib/pixel-art";
import { reveal } from "@/lib/reveal";
import { PillButton } from "./PillButton";
import { SectionHeading } from "./SectionHeading";
import { ServiceCard } from "./ServiceCard";
import { Wave } from "./Wave";

const waveSize = { desktop: { width: 2400, height: 140 }, mobile: { width: 800, height: 90 } };

export function Services() {
  return (
    <section id="services" className="sec services">
      <Wave art={servicesTopWave} position="top" {...waveSize} className="wave-drift" />
      <Wave art={servicesBottomWave} position="bottom" {...waveSize} className="wave-drift wave-drift-alt" />
      <div className="services-inner">
        <SectionHeading tone="light" className="services-title" muted="from first registration to monthly filing.">
          What we handle for you,
        </SectionHeading>
        <div className="services-grid">
          {services.map((service, i) => (
            <ServiceCard key={service.title} {...service} delay={0.08 + i * 0.1} />
          ))}
        </div>
        <div className="cta-bar" {...reveal("up", 0.15)}>
          <p className="cta-bar-text">Not sure what you need? Talk to us first.</p>
          <PillButton href="/contact" variant="blue">
            Get in touch
          </PillButton>
        </div>
      </div>
    </section>
  );
}
