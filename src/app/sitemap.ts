import type { MetadataRoute } from "next";
import { lastUpdated, siteUrl } from "./data";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteUrl,
      lastModified: new Date(lastUpdated.iso),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${siteUrl}/llms.txt`,
      lastModified: new Date(lastUpdated.iso),
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${siteUrl}/CV_Gantang_Masimuja.pdf`,
      changeFrequency: "yearly",
      priority: 0.4,
    },
  ];
}
