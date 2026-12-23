import type { MetadataRoute } from "next";
import { PROJECTS } from "@/data/projects";
import { SITE } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base: MetadataRoute.Sitemap = [
    {
      url: SITE.url,
      lastModified: new Date("2026-12-23"),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];

  const projects: MetadataRoute.Sitemap = PROJECTS.map((p) => ({
    url: `${SITE.url}/projects/${p.slug}`,
    lastModified: new Date("2026-12-23"),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...base, ...projects];
}
