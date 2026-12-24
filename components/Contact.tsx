import { contact } from "@/lib/site-content";
import { contactTopWave, school, smallFish } from "@/lib/pixel-art";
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
      />
      <div className="two">
        <div className="contact-intro">
          <h2 className="contact-title">Let us handle your compliance, so you can handle your business growth.</h2>
          <PillButton href={contact.phoneHref}>Book a free consultation</PillButton>
        </div>
        <div className="school">
          <PixelArt art={school} width={280} height={150} className="school-big" />
          <div className="school-small">
            {Array.from({ length: SMALL_FISH_COUNT }, (_, i) => (
              <PixelArt key={i} art={smallFish} width={40} height={24} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
