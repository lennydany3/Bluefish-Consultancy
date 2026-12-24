import Image from "next/image";
import Link from "next/link";
import { founder } from "@/lib/site-content";
import { founderOverlay, founderSparkle } from "@/lib/pixel-art";
import { reveal } from "@/lib/reveal";
import { ArrowIcon } from "./ArrowIcon";
import { PixelArt, ResponsivePixelArt } from "./PixelArt";
import { SectionHeading } from "./SectionHeading";

export function About({ showLink = true }: { showLink?: boolean }) {
  return (
    <section id="about" className="sec about">
      <div className="two">
        {/* Photo unveils downwards, then the pixel overlay and sparkles pop in. */}
        <div className="founder" {...reveal("draw")}>
          <div className="founder-photo">
            {founder.photo ? (
              <Image
                src={founder.photo}
                alt="Joseph Vijay Anand, founder of Bluefish Consultancy"
                fill
                sizes="(max-width: 1240px) 100vw, 560px"
                className="founder-img"
                style={{ objectFit: "cover", objectPosition: founder.photoFocus }}
              />
            ) : (
              "Founder photo"
            )}
          </div>
          <ResponsivePixelArt
            art={founderOverlay}
            desktop={{ width: 220, height: 220 }}
            mobile={{ width: 130, height: 130 }}
            className="founder-overlay"
          />
          <PixelArt art={founderSparkle} width={80} height={160} className="founder-sparkle" />
        </div>
        <div className="about-copy">
          <SectionHeading className="about-title" muted={founder.role} mutedOnNewLine>
            {founder.name}
          </SectionHeading>
          <p className="about-text" {...reveal("up", 0.15)}>
            {founder.bio}
          </p>
          {showLink ? (
            <div {...reveal("up", 0.25)}>
              <Link href="/about-us" className="arrow-link">
                About Bluefish <ArrowIcon color="#1F4E9E" />
              </Link>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
