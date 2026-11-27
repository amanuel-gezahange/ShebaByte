import { ImageResponse } from "next/og";

export const alt = "PharmaTrack by ShebaByte — Pharmacy management software for Ethiopia";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 90, background: "#0f172a", color: "white" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 32, color: "#94a3b8" }}>
          <span style={{ color: "#60a5fa", fontWeight: 700 }}>ShebaByte</span><span>·</span><span>Products</span>
        </div>
        <div style={{ fontSize: 92, fontWeight: 800, marginTop: 28, lineHeight: 1.05 }}>PharmaTrack</div>
        <div style={{ fontSize: 44, color: "#bfdbfe", marginTop: 16 }}>Run your pharmacy like a business.</div>
        <div style={{ fontSize: 28, color: "#94a3b8", marginTop: 40 }}>Inventory · Point of sale · Daily reports · Staff accounts · pharmatracket.com</div>
      </div>
    ),
    size,
  );
}
