import type { MetadataRoute } from "next";
import { services, site } from "@/lib/data";
import { guides } from "@/lib/guides";
import { locations } from "@/lib/locations";
import { getReviewStats } from "@/lib/reviews";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { count } = await getReviewStats();
  const lastModified = new Date();
  return [
    { url: site.url, lastModified, changeFrequency: "monthly", priority: 1 },
    ...services.map((s) => ({ url: `${site.url}/services/${s.slug}`, lastModified, changeFrequency: "monthly" as const, priority: 0.9 })),
    ...locations.map((l) => ({ url: `${site.url}/locations/${l.slug}`, lastModified, changeFrequency: "monthly" as const, priority: 0.8 })),
    ...(count ? [{ url: `${site.url}/reviews`, lastModified, changeFrequency: "weekly" as const, priority: 0.7 }] : []),
    { url: `${site.url}/am`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${site.url}/guides`, lastModified, changeFrequency: "monthly", priority: 0.6 },
    ...guides.map((g) => ({ url: `${site.url}/guides/${g.slug}`, lastModified: new Date(g.date), changeFrequency: "yearly" as const, priority: 0.7 })),
  ];
}
