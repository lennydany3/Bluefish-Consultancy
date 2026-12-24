import { howItWorks } from "@/lib/site-content";
import { reveal } from "@/lib/reveal";
import { PixelArt } from "./PixelArt";
import { SectionHeading } from "./SectionHeading";

export function HowItWorks() {
  return (
    <section className="sec steps">
      <div className="container">
        <SectionHeading>How it works</SectionHeading>
        <ol className="steps-list">
          {howItWorks.map((step, i) => (
            // Each step's pixel art builds up colour by colour, then its text rises.
            <li key={step.text} className="step" {...reveal("draw", i * 0.18)}>
              <PixelArt art={step.art} width={288} height={144} className="step-art" />
              <p className="step-text">
                <span className="step-number">{i + 1}.</span>
                <span className="step-label">{step.text}</span>
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
