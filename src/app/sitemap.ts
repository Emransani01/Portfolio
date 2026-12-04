import type { MetadataRoute } from "next";
import { projectsData } from "@/data/projectsData";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  // No lastModified: every build would otherwise claim that all pages changed
  // at build time, which is not a reliable signal for search engines.
  return [
    {
      url: siteUrl,
      changeFrequency: "monthly",
      priority: 1,
    },
    ...projectsData.map((project) => ({
      url: `${siteUrl}/project/${project.id}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
