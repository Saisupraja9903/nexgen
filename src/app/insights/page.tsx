import { JsonLd } from "@/lib/json-ld";
import { breadcrumbSchema } from "@/lib/schema";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { insights } from "@/content/insights";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/layout/page-hero";
import { Reveal } from "@/components/common/reveal";

export const metadata: Metadata = buildMetadata({
  title: "Insights",
  description: "Technical guides from NexGen Sports Infra on turf, acrylic courts, athletic tracks and sub-base preparation.",
  path: "/insights",
});

export default function InsightsPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema("/insights")} />
      <PageHero
        compact
        eyebrow="Insights"
        title="Technical guides for sports surfaces."
        description="Plain-language explanations of how NexGen's systems are built and how to choose between them."
        image="/images/photos/a3.jpeg"
        imageAlt="Indoor squash court with wooden flooring, red boundary markings, rackets and a ball"
        imageAspectRatio={1}
        imageClassName="max-w-[400px] lg:mx-0"
        position="center bottom"
      />
      <section className="bg-paper pb-24 pt-6 md:pb-28 md:pt-10">
        <div className="mx-auto max-w-[1100px] divide-y divide-line px-5 md:px-10">
          {insights.map((a, i) => (
            <Reveal key={a.slug} delay={i * 0.05}>
              <Link href={`/insights/${a.slug}`} className="group flex flex-col gap-4 py-10 md:flex-row md:items-center md:justify-between">
                <div className="max-w-2xl">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-green">{a.category}</p>
                  <h2 className="mt-3 font-display text-2xl font-bold text-charcoal transition-colors group-hover:text-brand-green md:text-3xl">{a.title}</h2>
                  <p className="mt-3 text-muted">{a.excerpt}</p>
                </div>
                <ArrowUpRight className="size-7 shrink-0 text-brand-slate transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1" aria-hidden="true" />
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
