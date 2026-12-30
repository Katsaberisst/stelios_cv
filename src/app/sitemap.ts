import type { MetadataRoute } from "next";
import { profile } from "@/data/profile";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${profile.siteUrl}/`,
      lastModified: "2026-12-30",
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${profile.siteUrl}/cv`,
      lastModified: "2026-12-30",
      changeFrequency: "monthly",
      priority: 0.9,
    },
  ];
}
