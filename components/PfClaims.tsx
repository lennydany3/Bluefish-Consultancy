import Link from "next/link";
import { claims } from "@/lib/site-content";
import { whatsappLink } from "@/lib/whatsapp";
import { ArrowIcon } from "./ArrowIcon";
import { reveal } from "@/lib/reveal";
import { PillButton } from "./PillButton";
import { PixelArt } from "./PixelArt";
import { SectionHeading } from "./SectionHeading";

export function PfClaims() {
  return (
    <section className="sec claims">
      <div className="two">
        <div className="claims-intro">
          <SectionHeading className="claims-title" muted="We work on the difficult ones." mutedOnNewLine>
            PF claim stuck?
          </SectionHeading>
          <div className="claims-actions" {...reveal("up", 0.2)}>
            <PillButton href={whatsappLink("claim")} variant="blue" external>
              Tell us about your case
            </PillButton>
            <Link href="/services/pf-claim-problems" className="arrow-link">
              How we fix stuck claims <ArrowIcon color="#1F4E9E" />
            </Link>
          </div>
        </div>
        {/* The top rule draws across, then each row slides in. */}
        <ul className="claims-list" {...reveal("draw")}>
          {claims.map((claim, i) => (
            <li key={claim.label} className="row" {...reveal("right", 0.12 + i * 0.09)}>
              <PixelArt art={claim.icon} width={144} height={56} className="row-icon" />
              <span className="row-label">{claim.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
