import { ImageResponse } from "next/og";
import { logoMark } from "@/lib/logo";

// One branded share image for every page (1200 x 630), generated at build time.
export const alt = "Bluefish Consultancy: PF, ESI, payroll and labour law compliance in Chennai";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** The logo's pixel fish, recoloured for the navy background. */
const light: Record<string, string> = { "#5A8FDD": "#CFE1FA", "#1F4E9E": "#8DB8F0", "#0B1B4A": "#5A8FDD" };
const SCALE = 9;

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "linear-gradient(180deg, #0B1B4A 0%, #1F4E9E 70%, #2F66BF 100%)",
          color: "#FFFFFF",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
          <div style={{ display: "flex", position: "relative", width: 42 * SCALE * 0.5, height: 27 * SCALE * 0.5 }}>
            {logoMark.map(([x, y, w, h, fill]) => (
              <div
                key={`${x}-${y}`}
                style={{
                  position: "absolute",
                  left: x * SCALE * 0.5,
                  top: y * SCALE * 0.5,
                  width: w * SCALE * 0.5,
                  height: h * SCALE * 0.5,
                  background: light[fill] ?? fill,
                }}
              />
            ))}
          </div>
          <div style={{ fontSize: 52, fontWeight: 600 }}>Bluefish Consultancy</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 76, lineHeight: 1.1, letterSpacing: -2, maxWidth: 980 }}>
            PF and labour compliance, made clear.
          </div>
          <div style={{ fontSize: 34, color: "#CFE1FA" }}>
            PF, ESI, payroll and labour law consultants in Chennai, for businesses across India
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 28, color: "#CFE1FA" }}>
          <span>bluefishconsultancy.com</span>
          <span>+91 97104 05200</span>
        </div>
      </div>
    ),
    size,
  );
}
