import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { products, productBySlug } from "@/content/products";
import { buildMetadata } from "@/lib/seo";
import { ProductPage } from "@/components/product/product-page";
import { JsonLd } from "@/lib/json-ld";
import { breadcrumbSchema, productSchema } from "@/lib/schema";

// Search snippets only: catalogue names, specifications and on-page copy are untouched.
const searchMetadata: Record<string, { title: string; description: string }> = {
  "sports-synthetic-turf": {
    title: "Sports Synthetic Turf Hyderabad",
    description: "Synthetic turf supply and installation in Hyderabad for football, cricket and hockey, with sports flooring systems from NexGen Sports Infra.",
  },
  "acrylic-sports-flooring": {
    title: "Acrylic Court Construction Hyderabad",
    description: "Acrylic sports court construction in Hyderabad with five-layer and eight-layer surface systems for tennis, basketball and volleyball.",
  },
  "athletic-track-systems": {
    title: "Athletic Track Construction India",
    description: "Athletic running track construction in India with Sandwich and Full PUR systems for running, sprinting and field events from NexGen Sports Infra.",
  },
};

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const product = productBySlug(slug);
  if (!product) return {};
  return buildMetadata({
    title: searchMetadata[product.slug]?.title ?? product.name,
    description: searchMetadata[product.slug]?.description ?? product.summary,
    path: `/products/${product.slug}`,
    image: product.heroImage,
    imageAlt: product.heroAlt,
  });
}

export default async function ProductRoute({ params }: { params: Params }) {
  const { slug } = await params;
  const product = productBySlug(slug);
  if (!product) notFound();
  return <><JsonLd data={[productSchema(product), breadcrumbSchema(`/products/${product.slug}`)]} /><ProductPage product={product} /></>;
}
