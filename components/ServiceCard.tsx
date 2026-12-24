import type { Service } from "@/lib/site-content";
import { cardCorner } from "@/lib/pixel-art";
import { PixelArt } from "./PixelArt";

/** Service card; a pixel corner appears on hover (CSS only). */
export function ServiceCard({ title, text, icon }: Service) {
  return (
    <article className="card">
      <PixelArt art={cardCorner} width={64} height={40} className="card-corner" layerClassName="gp" />
      <PixelArt art={icon} width={64} height={64} />
      <h3 className="card-title">{title}</h3>
      <p className="card-text">{text}</p>
    </article>
  );
}
