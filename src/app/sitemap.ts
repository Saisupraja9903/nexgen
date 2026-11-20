export const dynamic = "force-static";

import type { MetadataRoute } from "next";
import { siteUrl, withSlash } from "@/lib/seo";
import { products } from "@/content/products";
import { solutions } from "@/content/solutions";
import { insights } from "@/content/insights";
import { projects } from "@/content/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const fixed = ["", "/about", "/solutions", "/products", "/projects", "/team", "/insights", "/contact", "/privacy-policy", "/terms"];
  return [
    ...fixed.map((p) => ({ url: `${siteUrl}${withSlash(p)}`, lastModified: now, priority: p === "" ? 1 : 0.7 })),
    ...solutions.map((s) => ({ url: `${siteUrl}/solutions/${s.slug}/`, lastModified: now, priority: 0.8 })),
    ...products.map((p) => ({ url: `${siteUrl}/products/${p.slug}/`, lastModified: now, priority: 0.9 })),
    ...insights.map((i) => ({ url: `${siteUrl}/insights/${i.slug}/`, lastModified: now, priority: 0.5 })),
    ...projects.map((p) => ({ url: `${siteUrl}/projects/${p.slug}/`, lastModified: now, priority: 0.6 })),
  ];
}
