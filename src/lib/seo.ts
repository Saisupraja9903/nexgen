import type { Metadata } from "next";
import { company } from "@/content/company";

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://nexgensports.in").replace(/\/$/, "");

export const withSlash = (path: string) => (path.endsWith("/") ? path : `${path}/`);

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
  const img = image ?? "/images/photos/turf-football-aerial.jpg";
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: `${title} | ${company.name}`,
      description,
      url,
      siteName: company.legalName,
      locale: "en_IN",
      type: "website",
      images: [{ url: `${siteUrl}${img}`, alt: imageAlt ?? title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${siteUrl}${img}`],
    },
  };
}
