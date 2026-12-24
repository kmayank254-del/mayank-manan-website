import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/about", "/services", "/music", "/pricing", "/contact", "/privacy", "/terms"];
  const now = new Date();

  return routes.map((route) => ({
    url: `${site.url}${route}`,
    lastModified: now,
    changeFrequency: route === "" || route === "/music" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
