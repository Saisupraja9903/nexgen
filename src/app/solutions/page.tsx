import { JsonLd } from "@/lib/json-ld";
import { breadcrumbSchema } from "@/lib/schema";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { solutions } from "@/content/solutions";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/layout/page-hero";
import { Photo } from "@/components/common/photo";
import { Reveal } from "@/components/common/reveal";

export const metadata: Metadata = buildMetadata({
  title: "Sports Construction Company Hyderabad",
  description: "Outdoor, indoor, athletic and playground sports flooring solutions from NexGen Sports Infra.",
  path: "/solutions",
});

export default function SolutionsPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema("/solutions")} />
      <PageHero
        eyebrow="Solutions"
        title="Surfaces matched to the sport."
        description="Four solution areas cover outdoor pitches, indoor halls, athletic tracks and play spaces."
        image="/images/photos/synthetic-turf-football-flooring.png"
        imageAlt="Football players on a green synthetic turf pitch with white markings"
        imageAspectRatio={3 / 2}
        position="center"
      />
      <section className="bg-paper pb-24 pt-16 md:pb-28 md:pt-20">
        <div className="mx-auto grid max-w-[1440px] gap-6 px-5 md:grid-cols-2 md:px-10">
          {solutions.map((s) => (
            <Link key={s.slug} href={`/solutions/${s.slug}`} prefetch className="group relative flex min-h-[460px] overflow-hidden rounded-[2rem] bg-charcoal text-white">
              <Photo src={s.heroImage} alt={s.heroAlt} sizes="(min-width:768px) 50vw, 100vw" className="transition-transform duration-[1400ms] ease-premium group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/40 to-transparent" aria-hidden="true" />
              <div className="relative mt-auto p-8 md:p-10">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-turf">{s.eyebrow}</p>
                <h2 className="mt-3 font-display text-3xl font-bold md:text-4xl">{s.name}</h2>
                <p className="mt-3 max-w-md text-white/75">{s.summary}</p>
                <span className="mt-6 inline-flex items-center gap-2 font-semibold text-turf">
                  Explore solution <ArrowUpRight className="size-4 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1" aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        </div>
        <div className="mx-auto mt-20 max-w-[1440px] px-5 md:px-10">
          <Reveal className="rounded-[2rem] bg-charcoal p-8 text-white md:p-12">
            <h2 className="max-w-4xl font-display text-3xl font-bold leading-tight md:text-5xl text-balance">Let&apos;s Build the <span className="text-turf">Right Sports Facility</span></h2>
            <div className="mt-5 max-w-3xl space-y-4 text-base leading-relaxed text-white/75 md:text-lg">
              <p>Every space has potential. Let&apos;s turn yours into a high-performance sporting environment.</p>
              <p>Tell us your sport, project requirements and available space. Our team will help you explore the right flooring, infrastructure and facility solutions for your project.</p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
