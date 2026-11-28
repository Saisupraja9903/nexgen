import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check } from "lucide-react";
import { solutions, solutionBySlug, padelCourt } from "@/content/solutions";
import Image from "next/image";
import { imageSizes } from "@/content/image-sizes";
import { productBySlug } from "@/content/products";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/layout/page-hero";
import { ButtonLink } from "@/components/ui/button";
import { Photo } from "@/components/common/photo";
import { Reveal } from "@/components/common/reveal";
import { SectionHeading } from "@/components/common/section-heading";
import { JsonLd } from "@/lib/json-ld";
import { breadcrumbSchema, serviceSchema } from "@/lib/schema";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return solutions.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const s = solutionBySlug(slug);
  if (!s) return {};
  return buildMetadata({ title: s.name, description: s.summary, path: `/solutions/${s.slug}`, image: s.heroImage, imageAlt: s.heroAlt });
}

export default async function SolutionRoute({ params }: { params: Params }) {
  const { slug } = await params;
  const s = solutionBySlug(slug);
  if (!s) notFound();
  const products = s.products.map((p) => productBySlug(p)).filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <>
      <JsonLd data={[serviceSchema(s), breadcrumbSchema(`/solutions/${s.slug}`)]} />
      <PageHero
        eyebrow={s.eyebrow}
        title={s.name}
        description={s.summary}
        image={s.heroImage}
        imageAlt={s.heroAlt}
        imageAspectRatio={s.heroAspectRatio}
        imageClassName={s.heroImageClassName}
      >
        <ButtonLink href="/contact" size="lg">Discuss this solution</ButtonLink>
      </PageHero>

      <section className="bg-white pb-24 pt-16 md:pb-28 md:pt-20">
        <div className="mx-auto grid max-w-[1440px] gap-12 px-5 md:px-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <SectionHeading title="Overview" />
          </Reveal>
          <div className="space-y-6 text-lg leading-relaxed text-muted lg:col-span-7">
            {s.intro.map((p, i) => (
              <Reveal key={i} delay={i * 0.08}><p>{p}</p></Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-paper py-24">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10">
          <SectionHeading eyebrow="Sports" title="Suitable sports and spaces" />
          <ul className="mt-12 flex flex-wrap gap-3">
            {s.sports.map((sport) => (
              <li key={sport} className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-5 py-3 text-sm font-medium text-ink">
                <Check className="size-4 text-brand-green" aria-hidden="true" />
                {sport}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-charcoal py-24 text-white md:py-32">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10">
          <SectionHeading tone="dark" eyebrow="Products in this solution" title="Systems" />
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {products.map((p, i) => (
              <Reveal key={p.slug} delay={i * 0.1}>
                <Link href={`/products/${p.slug}`} className="group relative flex aspect-[16/11] items-end overflow-hidden rounded-[1.8rem] bg-brand-slate-deep">
                  <Photo src={p.heroImage} alt={p.heroAlt} sizes="(min-width:768px) 50vw, 100vw" className="transition-transform duration-[1400ms] ease-premium group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/30 to-transparent" aria-hidden="true" />
                  <div className="relative p-8">
                    <h3 className="font-display text-2xl font-bold">{p.name}</h3>
                    <p className="mt-2 text-sm text-white/70">{p.summary}</p>
                    <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-turf">View product <ArrowUpRight className="size-4" aria-hidden="true" /></span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {s.slug === "outdoor-sports-flooring" && (
        <section id="padel" className="scroll-mt-24 bg-paper py-24 md:py-32">
          <div className="mx-auto max-w-[1440px] px-5 md:px-10">
            <div className="grid gap-12 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <SectionHeading eyebrow="Padel courts" title={padelCourt.title} description={padelCourt.intro} />
                <div className="mt-8">
                  <ButtonLink href="/contact/" variant="dark">Discuss a padel court</ButtonLink>
                </div>
              </div>
              <ol className="grid content-start gap-3 sm:grid-cols-2 lg:col-span-7">
                {padelCourt.steps.map((step, i) => (
                  <li key={step.title}>
                    <Reveal delay={(i % 4) * 0.04} className="h-full rounded-2xl border border-line bg-white p-5">
                      <span className="font-display text-sm font-bold text-turf">{String(i + 1).padStart(2, "0")}</span>
                      <p className="mt-2 font-display font-semibold text-charcoal">{step.title}</p>
                      <p className="mt-1 text-sm leading-relaxed text-muted">{step.text}</p>
                    </Reveal>
                  </li>
                ))}
              </ol>
            </div>
            <Reveal className="mt-16">
              <figure className="mx-auto overflow-hidden rounded-[2rem] border border-line bg-white" style={{ maxWidth: imageSizes[padelCourt.sheet].w }}>
                <a href={padelCourt.sheet} target="_blank" rel="noopener" className="block" aria-label="Open the padel court construction sheet in a new tab">
                  <Image
                    src={padelCourt.sheet}
                    alt="NexGen padel court construction sheet showing 15 steps with photographs, from site marking to the finished blue-turf court"
                    width={imageSizes[padelCourt.sheet].w}
                    height={imageSizes[padelCourt.sheet].h}
                    className="h-auto w-full"
                    sizes="(min-width:1440px) 1360px, 100vw"
                  />
                </a>
                <figcaption className="border-t border-line px-6 py-4 text-sm text-muted">NexGen padel court construction sheet. Select it to open full size.</figcaption>
              </figure>
            </Reveal>
          </div>
        </section>
      )}
    </>
  );
}
