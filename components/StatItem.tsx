import type { Stat } from "@/lib/site-content";

export function StatItem({ value, label }: Stat) {
  return (
    <div className="stat">
      <span aria-hidden="true" className="stat-marker" />
      <div className="stat-value">{value}</div>
      <div className="stat-label">{label}</div>
    </div>
  );
}
