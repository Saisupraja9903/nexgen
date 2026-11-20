import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Check, MessageCircle } from "lucide-react";
import type { ProductSpec } from "@/content/types";
import { products } from "@/content/products";
import { solutions } from "@/content/solutions";
import { whatsappHref } from "@/content/company";
import { imageSizes } from "@/content/image-sizes";
import { PageHero } from "@/components/layout/page-hero";
import { ButtonLink } from "@/components/ui/button";
import { Photo } from "@/components/common/photo";
import { Gallery } from "@/components/common/gallery";
import { Reveal } from "@/components/common/reveal";
import { SectionHeading } from "@/components/common/section-heading";
import { LayerDiagram } from "./layer-diagram";
import { ColourPreview } from "./colour-preview";

function Section({ id, children, tone = "light", intro = false }: { id?: string; children: React.ReactNode; tone?: "light" | "dark" | "paper"; intro?: boolean }) {
  const bg = tone === "dark" ? "bg-charcoal text-white" : tone === "paper" ? "bg-paper" : "bg-white";
  const spacing = intro ? "pb-24 pt-16 md:pb-28 md:pt-20" : "py-24 md:py-32";
  return (
    <section id={id} className={`scroll-mt-24 ${spacing} ${bg}`}>
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">{children}</div>
    </section>
  );
}

/** Full product detail page, built from the product's brochure-based data. */
export function ProductPage({ product }: { product: ProductSpec }) {
  const relatedProducts = product.related
    .map((slug) => products.find((p) => p.slug === slug))
    .filter((p): p is ProductSpec => Boolean(p));
  const solution = solutions.find((s) => s.slug === product.solution);
  const quoteHref = `/contact/?product=${product.slug}`;

  return (
    <>
      {/* 1. Hero */}
      <PageHero eyebrow={solution?.name ?? "Products"} title={product.name} description={product.summary} image={product.heroImage} imageAlt={product.heroAlt} imageAspectRatio={product.heroAspectRatio} imageClassName={product.heroImageClassName}>
        <ButtonLink href={quoteHref} size="lg">Request a quote</ButtonLink>
        <ButtonLink href="#systems" size="lg" variant="outline">View the build-up</ButtonLink>
      </PageHero>

      {/* 2. Introduction */}
      <Section intro>
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow="Introduction" title={`About ${product.shortName.toLowerCase()}`} />
          </div>
          <div className="space-y-6 text-lg leading-relaxed text-muted lg:col-span-7">
            {product.intro.map((p, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <p>{p}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* 3. Applications and key benefits */}
      <Section tone="paper">
        <div className="grid gap-12 lg:grid-cols-2">
          <Reveal>
            <h2 className="font-display text-2xl font-bold text-charcoal md:text-3xl">Applications and suitable sports</h2>
            <ul className="mt-8 flex flex-wrap gap-3">
              {product.applications.map((a) => (
                <li key={a} className="rounded-full border border-line bg-white px-5 py-2.5 text-sm font-medium text-ink">{a}</li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="font-display text-2xl font-bold text-charcoal md:text-3xl">Key benefits</h2>
            <ul className="mt-8 space-y-4">
              {product.benefits.map((b) => (
                <li key={b} className="flex items-start gap-3 text-muted">
                  <span className="mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-turf-soft text-brand-green">
                    <Check className="size-3.5" aria-hidden="true" />
                  </span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Section>

      {/* 4. Technical construction and layer diagrams */}
      <Section id="systems">
        <SectionHeading eyebrow="Technical construction" title="Layer by layer" description="Each system is listed top to bottom. Hover over or tab to a layer to highlight it." />
        <div className="mt-16 space-y-20">
          {product.systems.map((system) => {
            const ref = system.referenceDiagram;
            const refSize = ref ? imageSizes[ref.src] : undefined;
            return (
              <div key={system.id} className="grid gap-10 lg:grid-cols-12">
                <div className="lg:col-span-4">
                  <Reveal>
                    <h3 className="font-display text-2xl font-bold text-charcoal md:text-3xl">{system.name}</h3>
                    <p className="mt-4 leading-relaxed text-muted">{system.description}</p>
                    {system.points && (
                      <ul className="mt-6 space-y-2.5">
                        {system.points.map((p) => (
                          <li key={p} className="flex gap-3 text-sm text-ink">
                            <span className="mt-2 size-1.5 shrink-0 rounded-full bg-turf" aria-hidden="true" />
                            {p}
                          </li>
                        ))}
                      </ul>
                    )}
                    {system.note && <p className="mt-6 rounded-2xl bg-paper p-4 text-sm leading-relaxed text-muted">{system.note}</p>}
                  </Reveal>
                  {ref && refSize && (
                    <Reveal delay={0.1} className="mt-8">
                      <figure className="mx-auto overflow-hidden rounded-2xl border border-line bg-white" style={{ maxWidth: refSize.w }}>
                        <Image src={ref.src} alt={ref.alt} width={refSize.w} height={refSize.h} className="h-auto w-full" sizes="(min-width:1024px) 30vw, 100vw" />
                        <figcaption className="border-t border-line px-4 py-3 text-xs text-muted">Brochure diagram: {system.name}</figcaption>
                      </figure>
                    </Reveal>
                  )}
                </div>
                <div className="lg:col-span-8">
                  <LayerDiagram layers={system.layers} title={system.name} />
                </div>
              </div>
            );
          })}
        </div>
      </Section>

      {/* Colour options */}
      {product.colours && product.slug === "acrylic-sports-flooring" && (
        <Section tone="dark">
          <SectionHeading tone="dark" eyebrow="Court colours" title="Preview the court in colour." description="Choose a colour from the brochure range to see it on an illustrative court." />
          <div className="mt-14">
            <ColourPreview colours={product.colours} />
          </div>
          {product.sourceNote && <p className="mt-8 text-sm text-white/55">{product.sourceNote}</p>}
        </Section>
      )}
      {product.colours && product.slug !== "acrylic-sports-flooring" && (
        <Section tone="dark">
          <SectionHeading tone="dark" eyebrow="Colour range" title="Vibrant, colour-stable finishes." description={`${product.colours.length} colours from the brochure range.`} />
          <ul className="mt-14 grid grid-cols-3 gap-4 sm:grid-cols-5 lg:grid-cols-7">
            {product.colours.map((c) => (
              <li key={c.name}>
                <span className="block aspect-square rounded-2xl ring-1 ring-white/10" style={{ backgroundColor: c.hex }} aria-hidden="true" />
                <span className="mt-2 block text-xs text-white/75">{c.name}</span>
              </li>
            ))}
          </ul>
          {product.sourceNote && <p className="mt-8 text-sm text-white/55">{product.sourceNote}</p>}
        </Section>
      )}

      {/* 5. Installation methodology */}
      <Section tone="paper">
        {product.installSteps ? (
          <>
            <div className="grid gap-12 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <SectionHeading eyebrow="Installation" title="How it is installed." description="Step by step, as set out in NexGen's on-ground installation sheet." />
                {product.installNote && <p className="mt-6 rounded-2xl border border-line bg-white p-4 text-sm leading-relaxed text-muted">{product.installNote}</p>}
              </div>
              <ol className="grid content-start gap-3 sm:grid-cols-2 lg:col-span-7">
                {product.installSteps.map((step, i) => (
                  <li key={step}>
                    <Reveal delay={(i % 4) * 0.05} className="flex h-full items-center gap-4 rounded-2xl border border-line bg-white p-4">
                      <span className="font-display text-sm font-bold text-turf">{String(i + 1).padStart(2, "0")}</span>
                      <span className="text-sm font-medium text-ink">{step}</span>
                    </Reveal>
                  </li>
                ))}
              </ol>
            </div>
            {product.installSheet && imageSizes[product.installSheet] && (
              <Reveal className="mt-16">
                <figure className="mx-auto overflow-hidden rounded-[2rem] border border-line bg-white" style={{ maxWidth: imageSizes[product.installSheet].w }}>
                  <a href={product.installSheet} target="_blank" rel="noopener" className="block" aria-label="Open the full installation sheet in a new tab">
                    <Image
                      src={product.installSheet}
                      alt={`NexGen installation sheet for ${product.name}, showing each step with a photograph`}
                      width={imageSizes[product.installSheet].w}
                      height={imageSizes[product.installSheet].h}
                      className="h-auto w-full"
                      sizes="(min-width:1440px) 1360px, 100vw"
                    />
                  </a>
                  <figcaption className="border-t border-line px-6 py-4 text-sm text-muted">NexGen installation sheet. Select it to open full size.</figcaption>
                </figure>
              </Reveal>
            )}
          </>
        ) : (
          <div className="max-w-3xl rounded-[2rem] border border-line bg-white p-8 md:p-10">
            <SectionHeading eyebrow="Installation" title="Installed to suit the site." />
            <p className="mt-6 leading-relaxed text-muted">
              Installation starts with a site survey. The base is then prepared and the system&apos;s layers are laid in the order shown above. NexGen&apos;s team confirms the method for your facility after the survey.{" "}
              <Link href="/contact/" className="font-semibold text-brand-green underline-offset-4 hover:underline">Book a site discussion</Link>.
            </p>
          </div>
        )}
      </Section>

      {/* 6. Performance characteristics */}
      <Section>
        <SectionHeading eyebrow="Performance" title="Performance characteristics." />
        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {product.performance.map((item, i) => (
            <li key={item.label} className="rounded-[1.6rem] border border-line bg-paper p-7">
              <Reveal delay={(i % 4) * 0.06}>
                <span className="font-display text-sm font-bold text-turf">{String(i + 1).padStart(2, "0")}</span>
                <p className="mt-4 font-display text-lg font-semibold text-charcoal">{item.label}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.text}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </Section>

      {/* 7. Gallery */}
      <Section tone="paper">
        <SectionHeading eyebrow="Gallery" title="Product photography." />
        <div className="mt-14">
          <Gallery items={product.gallery} />
        </div>
      </Section>

      {/* 8. Related solutions */}
      <Section>
        <SectionHeading eyebrow="Related" title="Related solutions" />
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {relatedProducts.map((p) => (
            <Link key={p.slug} href={`/products/${p.slug}/`} className="group relative flex aspect-[4/3] items-end overflow-hidden rounded-[1.6rem] bg-charcoal">
              <Photo src={p.heroImage} alt={p.heroAlt} sizes="(min-width:1024px) 33vw, 100vw" className="transition-transform duration-[1200ms] ease-premium group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/20 to-transparent" aria-hidden="true" />
              <div className="relative p-6">
                <p className="font-display text-xl font-bold text-white">{p.name}</p>
                <span className="mt-2 inline-flex items-center gap-1 text-sm text-turf">View product <ArrowUpRight className="size-4" aria-hidden="true" /></span>
              </div>
            </Link>
          ))}
        </div>
      </Section>

      {/* 9. Enquiry CTA */}
      <Section tone="dark">
        <div className="flex flex-col items-start justify-between gap-10 rounded-[2rem] border border-white/10 bg-white/[0.03] p-8 md:flex-row md:items-center md:p-14">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-bold md:text-5xl text-balance">Planning a {product.shortName.toLowerCase()} project?</h2>
            <p className="mt-5 text-white/70">Tell us about the facility, sport and location, and our team will recommend the right system for the site.</p>
          </div>
          <div className="flex flex-wrap gap-4">
            <ButtonLink href={quoteHref} size="lg">Get a quote</ButtonLink>
            <a
              href={whatsappHref(`Hello NexGen Sports, I would like to discuss a ${product.name} project.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-14 items-center gap-2 rounded-full border border-white/40 bg-white/5 px-9 font-display font-semibold text-white transition-colors hover:border-white hover:bg-white/15"
            >
              <MessageCircle className="size-5" aria-hidden="true" /> WhatsApp us
            </a>
          </div>
        </div>
      </Section>
    </>
  );
}
