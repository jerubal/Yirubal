import type { MetadataRoute } from "next";
import { PROFILE, PROJECTS } from "@/data/profile";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: PROFILE.siteUrl,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${PROFILE.siteUrl}/projects`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${PROFILE.siteUrl}/resume`,
      changeFrequency: "monthly",
      priority: 0.85,
    },
  ];

  const projectRoutes: MetadataRoute.Sitemap = PROJECTS.map((project) => ({
    url: `${PROFILE.siteUrl}/projects/${project.slug}`,
    changeFrequency: "monthly",
    priority: project.featured ? 0.9 : 0.75,
  }));

  return [...staticRoutes, ...projectRoutes];
}
