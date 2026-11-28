import type { Metadata } from "next";
import { company } from "@/content/company";

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://nexgensports.in").replace(/\/$/, "");

export const withSlash = (path: string) => (path.endsWith("/") ? path : `${path}/`);
export const defaultOgImage = "/images/photos/turf-football-aerial.jpg";
export const homeTitle = "NexGen Sports Infra | Sports Flooring Hyderabad";
export const homeDescription = "Sports flooring in Hyderabad: synthetic turf, acrylic courts, EPDM playgrounds, athletic tracks, wooden, vinyl and gym floors from NexGen Sports Infra.";

/** Avoid repeating the brand and keep long article titles intact without a suffix. */
export function metadataTitle(title: string) {
  const branded = title.includes(company.name) ? title : `${title} | ${company.name}`;
  return branded.length <= 60 ? branded : title;
}

type MetaInput = {
  title: string;
  description: string;
  path: string;
  image?: string;
  imageAlt?: string;
};

/** Builds unique title, description, canonical and Open Graph metadata for a page. */
export function buildMetadata({ title, description, path, image, imageAlt }: MetaInput): Metadata {
  // Static export uses trailing slashes (/about/), so canonical URLs do too.
  const url = `${siteUrl}${withSlash(path)}`;
  const img = new URL(image ?? defaultOgImage, `${siteUrl}/`).href;
  const resolvedTitle = metadataTitle(title);
  return {
    title: { absolute: resolvedTitle },
    description,
    alternates: { canonical: url },
    openGraph: {
      title: resolvedTitle,
      description,
      url,
      siteName: company.legalName,
      locale: "en_IN",
      type: "website",
      images: [{ url: img, alt: imageAlt ?? title }],
    },
    twitter: {
      card: "summary_large_image",
      title: resolvedTitle,
      description,
      images: [img],
    },
  };
}
