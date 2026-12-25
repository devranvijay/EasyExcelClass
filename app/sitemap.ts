import type { MetadataRoute } from "next";
import { GUIDES } from "@/lib/guides";
import { LESSONS } from "@/lib/lessons";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/fix`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/files`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/guides`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_URL}/shortcuts`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/about`, changeFrequency: "yearly", priority: 0.4 },
    { url: `${SITE_URL}/contact`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/privacy`, changeFrequency: "yearly", priority: 0.2 },
    ...LESSONS.map((l) => ({
      url: `${SITE_URL}/fix/${l.slug}`,
      lastModified: l.modified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...GUIDES.map((g) => ({
      url: `${SITE_URL}/guides/${g.slug}`,
      lastModified: g.modified,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
