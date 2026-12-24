import type { ResponsiveArt } from "@/lib/pixel-art";
import { ResponsivePixelArt } from "./PixelArt";

type WaveProps = {
  art: ResponsiveArt;
  position: "top" | "bottom";
  desktop: { width: number; height: number };
  mobile: { width: number; height: number };
  className?: string;
};

/** Pixel wave pinned to the top or bottom edge of a section, centred. */
export function Wave({ art, position, desktop, mobile, className }: WaveProps) {
  return (
    <ResponsivePixelArt
      art={art}
      desktop={desktop}
      mobile={mobile}
      className={["wave", `wave-${position}`, className].filter(Boolean).join(" ")}
    />
  );
}
