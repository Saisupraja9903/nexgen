import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { products } from "@/content/products";
import { solutions } from "@/content/solutions";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/layout/page-hero";
import { Photo } from "@/components/common/photo";
import { Reveal } from "@/components/common/reveal";
import { SectionHeading } from "@/components/common/section-heading";

export const metadata: Metadata = buildMetadata({
  title: "Products",
  description: "Eight NexGen sports surface systems: synthetic turf, acrylic courts, EPDM, athletic and running tracks, vinyl, wooden and rubber gym flooring.",
  path: "/products",
});

export default function ProductsPage() {
  return (
    <>
      <PageHero
        compact
        eyebrow="Products"
        title="Sports surface systems."
        description="Eight systems from NexGen's brochure, each with its own build-up, applications and installation method."
        image="/images/photos/indoor-multipurpose-flooring.png"
        imageAlt="Blue indoor multipurpose sports floor with court markings and basketball hoops"
        imageAspectRatio={3 / 2}
      />
      <section className="bg-paper pb-24 pt-16 md:pb-28 md:pt-20">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10">
          <SectionHeading title="Choose a system" description="Each product page includes layer diagrams, applications, benefits and installation steps." />
          <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {products.map((p, i) => (
              <Reveal key={p.slug} delay={(i % 3) * 0.08}>
                <Link href={`/products/${p.slug}`} className="group flex h-full flex-col overflow-hidden rounded-[1.8rem] border border-line bg-white transition-[transform,box-shadow] duration-700 ease-premium hover:-translate-y-1.5 hover:shadow-[0_30px_60px_-30px_rgba(14,21,24,0.35)]">
                  <div className="relative aspect-[16/11] overflow-hidden bg-charcoal">
                    <Photo src={p.heroImage} alt={p.heroAlt} sizes="(min-width:1280px) 33vw, (min-width:768px) 50vw, 100vw" className="transition-transform duration-[1400ms] ease-premium group-hover:scale-110" />
                  </div>
                  <div className="flex flex-1 flex-col p-7">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">{solutions.find((s) => s.slug === p.solution)?.name}</p>
                    <h2 className="mt-3 font-display text-2xl font-bold text-charcoal">{p.name}</h2>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{p.summary}</p>
                    <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-green">
                      View product <ArrowUpRight className="size-4 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
