import Link from "next/link";
import type { ReactNode } from "react";
import { servicesTopWave } from "@/lib/pixel-art";
import type { Crumb } from "@/lib/structured-data";
import { HeroParticles } from "./HeroParticles";
import { Wave } from "./Wave";

type PageHeroProps = {
  /** Visible breadcrumb trail, starting at Home and ending at this page. */
  crumbs: readonly Crumb[];
  title: ReactNode;
  /** Opening paragraph(s), shown under the H1. */
  lead?: ReactNode;
  children?: ReactNode;
};

/**
 * Top of every inner page: the hero's sea gradient and drifting pixels,
 * a breadcrumb trail, the page's single H1 and its opening answer.
 */
export function PageHero({ crumbs, title, lead, children }: PageHeroProps) {
  return (
    <section className="page-hero">
      <HeroParticles />
      <div className="page-hero-inner">
        <nav aria-label="Breadcrumb" className="crumbs">
          <ol>
            {crumbs.map((c, i) => (
              <li key={c.path}>
                {i < crumbs.length - 1 ? <Link href={c.path}>{c.name}</Link> : <span aria-current="page">{c.name}</span>}
              </li>
            ))}
          </ol>
        </nav>
        <h1 className="page-title">{title}</h1>
        {lead ? <div className="page-lead">{lead}</div> : null}
        {children ? <div className="page-actions">{children}</div> : null}
      </div>
      <Wave
        art={servicesTopWave}
        position="bottom"
        desktop={{ width: 2400, height: 140 }}
        mobile={{ width: 800, height: 90 }}
        className="wave-flip"
      />
    </section>
  );
}
