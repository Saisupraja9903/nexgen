import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { projects } from "@/content/projects";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/layout/page-hero";
import { ButtonLink } from "@/components/ui/button";
import { Gallery } from "@/components/common/gallery";
import { Reveal } from "@/components/common/reveal";
import { JsonLd } from "@/lib/json-ld";
import { breadcrumbSchema } from "@/lib/schema";

type Params = Promise<{ slug: string }>;

export const dynamicParams = false;

/**
 * A static export needs at least one path. Until verified projects are added
 * to src/content/projects.ts, a sentinel path is generated and renders 404.
 */
export function generateStaticParams() {
  return projects.length ? projects.map((p) => ({ slug: p.slug })) : [{ slug: "_none" }];
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) return { title: "Project not found", robots: { index: false } };
  return buildMetadata({ title: p.title, description: p.description, path: `/projects/${p.slug}`, image: p.images[0]?.src, imageAlt: p.images[0]?.alt });
}

export default async function ProjectRoute({ params }: { params: Params }) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) notFound();

  const facts = [
    { label: "Location", value: p.location },
    { label: "Flooring category", value: p.category },
    { label: "Sports application", value: p.sportsApplication },
    ...(p.status ? [{ label: "Status", value: p.status }] : []),
  ];

  return (
    <>
      <JsonLd data={breadcrumbSchema(`/projects/${p.slug}`)} />
      <PageHero eyebrow={p.category} title={p.title} description={p.location} image={p.images[0]?.src ?? "/images/photos/turf-football-aerial.jpg"} imageAlt={p.images[0]?.alt ?? p.title}>
        <ButtonLink href="/contact/" size="lg">Start a similar project</ButtonLink>
      </PageHero>

      <section className="bg-white py-24 md:py-32">
        <div className="mx-auto grid max-w-[1440px] gap-12 px-5 md:px-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <dl className="divide-y divide-line rounded-[1.8rem] border border-line bg-paper">
              {facts.map((f) => (
                <div key={f.label} className="p-6">
                  <dt className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">{f.label}</dt>
                  <dd className="mt-2 font-display text-lg font-semibold text-charcoal">{f.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-8">
            <h2 className="font-display text-3xl font-bold text-charcoal">About the project</h2>
            <p className="mt-6 text-lg leading-relaxed text-muted">{p.description}</p>
          </Reveal>
        </div>
      </section>

      {p.images.length > 0 && (
        <section className="bg-paper py-24 md:py-32">
          <div className="mx-auto max-w-[1440px] px-5 md:px-10">
            <h2 className="font-display text-3xl font-bold text-charcoal">Project gallery</h2>
            <div className="mt-12">
              <Gallery items={p.images} />
            </div>
            <Link href="/projects/" className="mt-14 inline-flex items-center gap-2 font-semibold text-brand-green underline-offset-4 hover:underline">
              <ArrowLeft className="size-4" aria-hidden="true" /> All projects
            </Link>
          </div>
        </section>
      )}
    </>
  );
}
