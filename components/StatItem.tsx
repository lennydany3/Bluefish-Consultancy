import type { Stat } from "@/lib/site-content";
import { reveal } from "@/lib/reveal";

type StatItemProps = Stat & { delay?: number };

/** One stat. Numbers like "1,000+" count up when they scroll into view. */
export function StatItem({ value, label, delay = 0 }: StatItemProps) {
  const match = /^([\d,]+)(.*)$/.exec(value);
  const counter = match
    ? {
        "data-count": match[1].replace(/,/g, ""),
        "data-suffix": match[2],
        "data-grouped": String(match[1].includes(",")),
      }
    : {};

  return (
    <div className="stat" {...reveal("draw", delay)}>
      <span aria-hidden="true" className="stat-marker" />
      <div className="stat-value" {...counter}>
        {value}
      </div>
      <div className="stat-label">{label}</div>
    </div>
  );
}
