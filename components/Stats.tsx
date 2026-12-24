import { stats } from "@/lib/site-content";
import { SectionHeading } from "./SectionHeading";
import { StatItem } from "./StatItem";

export function Stats() {
  return (
    <section className="sec stats">
      <div className="two">
        <SectionHeading className="stats-title" muted="so your business can focus on growth.">
          We take the complexity out of compliance
        </SectionHeading>
        <div className="stats-grid">
          {stats.map((stat, i) => (
            <StatItem key={stat.label} {...stat} delay={0.1 + i * 0.12} />
          ))}
        </div>
      </div>
    </section>
  );
}
