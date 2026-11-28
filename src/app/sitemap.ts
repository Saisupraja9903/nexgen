export const dynamic = "force-static";

import type { MetadataRoute } from "next";
import { siteUrl, withSlash } from "@/lib/seo";
import { products } from "@/content/products";
import { solutions } from "@/content/solutions";
import { insights } from "@/content/insights";
import { projects } from "@/content/projects";

// Change only when published site content changes, not on every deployment.
const CONTENT_LAST_MODIFIED = "2026-11-20";

export default function sitemap(): MetadataRoute.Sitemap {
  const fixed = ["", "/about", "/solutions", "/products", "/projects", "/team", "/insights", "/contact", "/privacy-policy", "/terms"];
  return [
    ...fixed.map((p) => ({ url: `${siteUrl}${withSlash(p)}`, lastModified: CONTENT_LAST_MODIFIED, changeFrequency: p === "" ? "monthly" as const : "yearly" as const, priority: p === "" ? 1 : ["/privacy-policy", "/terms"].includes(p) ? 0.2 : 0.7 })),
    ...solutions.map((s) => ({ url: `${siteUrl}/solutions/${s.slug}/`, lastModified: CONTENT_LAST_MODIFIED, changeFrequency: "monthly" as const, priority: 0.8 })),
    ...products.map((p) => ({ url: `${siteUrl}/products/${p.slug}/`, lastModified: CONTENT_LAST_MODIFIED, changeFrequency: "monthly" as const, priority: 0.9 })),
    ...insights.map((i) => ({ url: `${siteUrl}/insights/${i.slug}/`, lastModified: CONTENT_LAST_MODIFIED, changeFrequency: "yearly" as const, priority: 0.5 })),
    ...projects.map((p) => ({ url: `${siteUrl}/projects/${p.slug}/`, lastModified: CONTENT_LAST_MODIFIED, changeFrequency: "yearly" as const, priority: 0.6 })),
  ];
}
