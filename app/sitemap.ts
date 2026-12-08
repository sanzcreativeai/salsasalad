import type { MetadataRoute } from "next";
import { PAGE_SEO, SITE_URL } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const priority: Record<string, number> = {
    "/": 1, "/menu/": 0.9, "/plans/": 0.9, "/delivery/": 0.8,
    "/story/": 0.7, "/contact/": 0.7, "/dietitian/": 0.6,
  };
  return Object.values(PAGE_SEO).map((p) => ({
    url: `${SITE_URL}${p.path}`,
    lastModified: now,
    changeFrequency: p.path === "/" ? "weekly" : "monthly",
    priority: priority[p.path] ?? 0.6,
  }));
}
