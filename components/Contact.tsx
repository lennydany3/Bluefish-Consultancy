import type { CSSProperties } from "react";
import { contactTopWave, school, smallFish } from "@/lib/pixel-art";
import { reveal } from "@/lib/reveal";
import { whatsappLink } from "@/lib/whatsapp";
import { PillButton } from "./PillButton";
import { PixelArt } from "./PixelArt";
import { Wave } from "./Wave";

const SMALL_FISH_COUNT = 5;

export function Contact() {
  return (
    <section id="contact" className="sec contact">
      <Wave
        art={contactTopWave}
        position="top"
        desktop={{ width: 2400, height: 140 }}
        mobile={{ width: 800, height: 90 }}
        className="wave-drift"
      />
      <div className="two">
        <div className="contact-intro">
          <h2 className="contact-title" {...reveal("blur-up")}>
            Let us handle your compliance, so you can handle your business growth.
          </h2>
          <div {...reveal("up", 0.2)}>
            <PillButton href={whatsappLink("consultation")} external>
              Book a free consultation
            </PillButton>
          </div>
        </div>
        {/* The school swims in from the left, then keeps bobbing along. */}
        <div className="school" {...reveal("draw", 0.1)}>
          <div className="school-lead">
            <PixelArt art={school} width={280} height={150} className="school-big" />
          </div>
          <div className="school-small">
            {Array.from({ length: SMALL_FISH_COUNT }, (_, i) => (
              <span key={i} className="small-fish" style={{ "--i": i } as CSSProperties}>
                <PixelArt art={smallFish} width={40} height={24} />
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
