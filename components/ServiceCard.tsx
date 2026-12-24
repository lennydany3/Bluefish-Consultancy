import Link from "next/link";
import type { Service } from "@/lib/site-content";
import { cardCorner } from "@/lib/pixel-art";
import { reveal } from "@/lib/reveal";
import { PixelArt } from "./PixelArt";

type ServiceCardProps = Service & { delay?: number };

/**
 * Service card. Rises in on scroll; on hover it lifts, its icon hops and a
 * pixel corner appears. The reveal sits on a wrapper so its delay never
 * slows the hover.
 */
export function ServiceCard({ title, text, icon, href, delay = 0 }: ServiceCardProps) {
  return (
    <div className="card-wrap" {...reveal("up", delay)}>
      <article className="card">
        <PixelArt art={cardCorner} width={64} height={40} className="card-corner" layerClassName="gp" />
        <PixelArt art={icon} width={64} height={64} className="card-icon" />
        <h3 className="card-title">
          {/* Stretched link: the whole card is clickable. */}
          <Link href={href} className="card-link">
            {title}
          </Link>
        </h3>
        <p className="card-text">{text}</p>
      </article>
    </div>
  );
}
