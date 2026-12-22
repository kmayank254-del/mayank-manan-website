import type { MetadataRoute } from "next";
import { journalEnabled, posts, site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/about", "/services", "/music", "/pricing", "/contact", ...(journalEnabled ? ["/blog"] : [])];
  const pages = paths.map((path) => ({
    url: `${site.url}${path}`,
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1 : 0.7,
  }));
  const articles = journalEnabled
    ? posts.map((p) => ({
        url: `${site.url}/blog/${p.slug}`,
        lastModified: p.date,
        changeFrequency: "yearly" as const,
        priority: 0.5,
      }))
    : [];
  return [...pages, ...articles];
}
