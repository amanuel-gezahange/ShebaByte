import type { MetadataRoute } from "next";
import { products, services, site } from "@/lib/data";
import { guides } from "@/lib/guides";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    { url: site.url, lastModified, changeFrequency: "monthly", priority: 1 },
    ...services.map((s) => ({ url: `${site.url}/services/${s.slug}`, lastModified, changeFrequency: "monthly" as const, priority: 0.9 })),
    ...products.map((p) => ({ url: `${site.url}/products/${p.slug}`, lastModified, changeFrequency: "monthly" as const, priority: 0.8 })),
    { url: `${site.url}/am`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${site.url}/guides`, lastModified, changeFrequency: "monthly", priority: 0.6 },
    ...guides.map((g) => ({ url: `${site.url}/guides/${g.slug}`, lastModified: new Date(g.date), changeFrequency: "yearly" as const, priority: 0.7 })),
  ];
}
