import type { MetadataRoute } from "next";
import { projects } from "@/content/projects";
import { site } from "@/content/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    { url: `${site.url}/`, lastModified, changeFrequency: "monthly", priority: 1 },
    ...["privacy", "terms"].map((p) => ({ url: `${site.url}/${p}/`, lastModified, changeFrequency: "yearly" as const, priority: 0.2 })),
    ...projects.map((p) => ({
      url: `${site.url}/work/${p.slug}/`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
