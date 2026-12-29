import type { MetadataRoute } from "next";
import { SITE_URL } from "@/config/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${SITE_URL}/`,
      lastModified: new Date("2026-12-29"),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/press/`,
      lastModified: new Date("2026-12-29"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/privacy/`,
      lastModified: new Date("2026-12-29"),
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}
