import type { MetadataRoute } from "next";
import { getArticles } from "@/lib/blog";
import { projects } from "@/lib/projects";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, priority: 1 },
    { url: `${site.url}/resume`, priority: 0.6 },
    { url: `${site.url}/blog`, priority: 0.7 },
    ...getArticles().map((a) => ({ url: `${site.url}/blog/${a.slug}`, lastModified: a.date, priority: 0.7 })),
    ...projects.map((p) => ({ url: `${site.url}/work/${p.slug}`, priority: 0.8 })),
  ];
}
