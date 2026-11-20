import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { products, productBySlug } from "@/content/products";
import { buildMetadata } from "@/lib/seo";
import { ProductPage } from "@/components/product/product-page";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const product = productBySlug(slug);
  if (!product) return {};
  return buildMetadata({
    title: product.name,
    description: product.summary,
    path: `/products/${product.slug}`,
    image: product.heroImage,
    imageAlt: product.heroAlt,
  });
}

export default async function ProductRoute({ params }: { params: Params }) {
  const { slug } = await params;
  const product = productBySlug(slug);
  if (!product) notFound();
  return <ProductPage product={product} />;
}
