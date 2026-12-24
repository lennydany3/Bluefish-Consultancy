import type { ReactNode } from "react";
import { reveal } from "@/lib/reveal";

type PageSectionProps = {
  id?: string;
  title?: ReactNode;
  /** Short line under the title. */
  intro?: ReactNode;
  tone?: "white" | "mist";
  children: ReactNode;
};

/** A content section on an inner page: an H2 and its content, in the site's type styles. */
export function PageSection({ id, title, intro, tone = "white", children }: PageSectionProps) {
  return (
    <section id={id} className={`sec page-sec page-sec-${tone}`}>
      <div className="container">
        {title ? (
          <h2 className="heading page-h2" {...reveal("blur-up")}>
            {title}
          </h2>
        ) : null}
        {intro ? (
          <p className="page-intro" {...reveal("up", 0.1)}>
            {intro}
          </p>
        ) : null}
        {children}
      </div>
    </section>
  );
}

/** A list with the site's pixel-square bullets. */
export function PixelList({ items, columns = 1 }: { items: readonly ReactNode[]; columns?: 1 | 2 }) {
  return (
    <ul className={`pixel-list pixel-list-${columns}`}>
      {items.map((item, i) => (
        <li key={i} {...reveal("up", Math.min(i, 6) * 0.05)}>
          {item}
        </li>
      ))}
    </ul>
  );
}
