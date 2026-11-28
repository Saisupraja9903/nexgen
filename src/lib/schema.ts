import { company } from "@/content/company";
import { products } from "@/content/products";
import { solutions } from "@/content/solutions";
import { insights } from "@/content/insights";
import { projects } from "@/content/projects";
import type { Insight, ProductSpec, SolutionSpec } from "@/content/types";
import { defaultOgImage, siteUrl, withSlash } from "./seo";

const context = "https://schema.org";
const businessId = `${siteUrl}/#business`;
const provider = { "@id": businessId };
const areaServed = [
  { "@type": "City", name: "Hyderabad" },
  { "@type": "State", name: "Telangana" },
  { "@type": "Country", name: "India" },
];
const absolute = (path: string) => new URL(path, `${siteUrl}/`).href;

export function localBusinessSchema() {
  return {
    "@context": context,
    "@type": "LocalBusiness",
    "@id": businessId,
    name: company.name,
    legalName: company.legalName,
    url: `${siteUrl}/`,
    logo: absolute("/brand/nexgen-logo.png"),
    image: absolute(defaultOgImage),
    description: company.tagline,
    telephone: `+${company.phoneE164}`,
    email: company.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${company.address.line1}, ${company.address.line2}, ${company.address.line3.split(",")[0]}`,
      addressLocality: "Hyderabad",
      addressRegion: "Telangana",
      postalCode: "500081",
      addressCountry: "IN",
    },
    areaServed,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Sports infrastructure services",
      itemListElement: company.services.map((name) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name, provider, areaServed },
      })),
    },
    ...(company.social.length ? { sameAs: company.social.map((social) => social.href) } : {}),
  };
}

export function websiteSchema() {
  return {
    "@context": context, "@type": "WebSite", "@id": `${siteUrl}/#website`,
    name: company.name, url: `${siteUrl}/`, publisher: provider, inLanguage: "en-IN",
  };
}

export function productSchema(product: ProductSpec) {
  const url = `${siteUrl}/products/${product.slug}/`;
  return {
    "@context": context, "@type": "Product", "@id": `${url}#product`,
    name: product.name, description: product.summary, url,
    image: absolute(product.heroImage), brand: { "@type": "Brand", name: company.name },
  };
}

export function serviceSchema(solution: SolutionSpec) {
  const url = `${siteUrl}/solutions/${solution.slug}/`;
  return {
    "@context": context, "@type": "Service", "@id": `${url}#service`,
    name: solution.name, serviceType: solution.name, description: solution.summary,
    url, image: absolute(solution.heroImage), provider, areaServed,
  };
}

export function articleSchema(article: Insight) {
  const url = `${siteUrl}/insights/${article.slug}/`;
  return {
    "@context": context, "@type": "Article", "@id": `${url}#article`,
    headline: article.title, description: article.excerpt, publisher: provider,
    url, mainEntityOfPage: url, inLanguage: "en-IN",
  };
}

/** Canonical breadcrumb URLs follow the actual route; nothing is added to the UI. */
export function breadcrumbSchema(path: string) {
  const segments = path.split("/").filter(Boolean);
  const labels: Record<string, string> = {
    about: "About Us", products: "Products", solutions: "Solutions", projects: "Our Projects",
    team: "Our Team", insights: "Insights", contact: "Contact Us",
    "privacy-policy": "Privacy Policy", terms: "Terms and Conditions",
  };
  const items = [{ name: "Home", item: `${siteUrl}/` }];
  segments.forEach((segment, index) => {
    const collection = segments[0];
    const name = index === 0 ? labels[segment] :
      collection === "products" ? products.find((p) => p.slug === segment)?.name :
      collection === "solutions" ? solutions.find((s) => s.slug === segment)?.name :
      collection === "insights" ? insights.find((a) => a.slug === segment)?.title :
      collection === "projects" ? projects.find((p) => p.slug === segment)?.title : undefined;
    items.push({ name: name ?? segment.replace(/-/g, " "), item: `${siteUrl}${withSlash(`/${segments.slice(0, index + 1).join("/")}`)}` });
  });
  return {
    "@context": context, "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({ "@type": "ListItem", position: index + 1, ...item })),
  };
}
