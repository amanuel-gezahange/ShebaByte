import { ImageResponse } from "next/og";

export const alt = "ShebaByte — Software Development Company in Ethiopia";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 90, backgroundColor: "#070a12", backgroundImage: "linear-gradient(135deg, #12306e 0%, #070a12 55%)", color: "white" }}>
        <div style={{ fontSize: 40, color: "#f0c05a", fontWeight: 700 }}>ShebaByte</div>
        <div style={{ fontSize: 76, fontWeight: 800, marginTop: 24, lineHeight: 1.1 }}>Software built around how your business works.</div>
        <div style={{ fontSize: 30, color: "#a7b1c6", marginTop: 32 }}>Websites · Custom software · Business systems · Ethiopia</div>
      </div>
    ),
    size,
  );
}
