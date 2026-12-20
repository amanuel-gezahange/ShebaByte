import { ImageResponse } from "next/og";
import { locations } from "@/lib/locations";

export const alt = "ShebaByte — software and website development in Ethiopia";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const generateStaticParams = () => locations.map((l) => ({ slug: l.slug }));

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = locations.find((x) => x.slug === slug);
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 90, backgroundColor: "#070a12", backgroundImage: "linear-gradient(135deg, #12306e 0%, #070a12 55%)", color: "white" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 32, color: "#a7b1c6" }}>
          <span style={{ color: "#f0c05a", fontWeight: 700 }}>ShebaByte</span><span>·</span><span>{s?.name ?? "Ethiopia"}</span>
        </div>
        <div style={{ fontSize: 64, fontWeight: 800, marginTop: 28, lineHeight: 1.1 }}>{s?.title ?? "Software development in Ethiopia"}</div>
        <div style={{ fontSize: 28, color: "#a7b1c6", marginTop: 40 }}>Free first chat · Fixed price upfront · You own what we build</div>
      </div>
    ),
    size,
  );
}
