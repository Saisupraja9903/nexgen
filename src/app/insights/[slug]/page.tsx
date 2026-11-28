import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { insights, insightBySlug } from "@/content/insights";
import { buildMetadata } from "@/lib/seo";
import { Reveal } from "@/components/common/reveal";
import { JsonLd } from "@/lib/json-ld";
import { articleSchema, breadcrumbSchema } from "@/lib/schema";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return insights.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const a = insightBySlug(slug);
  if (!a) return {};
  return buildMetadata({ title: a.title, description: a.excerpt, path: `/insights/${a.slug}` });
}

export default async function InsightRoute({ params }: { params: Params }) {
  const { slug } = await params;
  const a = insightBySlug(slug);
  if (!a) notFound();
  return (
    <article className="bg-paper pb-28 pt-40 md:pt-48">
      <JsonLd data={[articleSchema(a), breadcrumbSchema(`/insights/${a.slug}`)]} />
      <div className="mx-auto w-full max-w-[808px] px-5 sm:px-6">
        <Link href="/insights" className="inline-flex items-center gap-2 text-sm font-semibold text-brand-green hover:underline underline-offset-4">
          <ArrowLeft className="size-4" aria-hidden="true" /> All insights
        </Link>
        <Reveal>
          <p className="mt-10 text-xs font-semibold uppercase tracking-[0.2em] text-brand-green">{a.category}</p>
          <h1 className="mt-4 font-display text-4xl font-bold leading-tight text-charcoal md:text-6xl text-balance">{a.title}</h1>
          <p className="mt-6 text-lg leading-relaxed text-muted">{a.excerpt}</p>
        </Reveal>
        <div className="mt-14 space-y-12">
          {a.sections.map((s) => (
            <section key={s.heading}>
              <h2 className="font-display text-2xl font-bold text-charcoal">{s.heading}</h2>
              <div className="mt-4 space-y-4 text-[1.02rem] leading-relaxed text-ink/85">
                {s.body.map((p) => <p key={p}>{p}</p>)}
              </div>
              {s.sources && (
                <ul aria-label="References" className="mt-4 space-y-2 border-l-2 border-line pl-4 text-sm">
                  {s.sources.map(({ label, href }) => (
                    <li key={href}>
                      <a href={href} className="font-semibold text-brand-green underline underline-offset-4">{label}</a>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>
        <div className="mt-16 rounded-[2rem] bg-charcoal p-10 text-white">
          <p className="font-display text-2xl font-bold">Need this for a specific facility?</p>
          <p className="mt-3 text-white/70">Send us the sport, the space and the existing surface, and we will recommend a system.</p>
          <Link href="/contact" className="mt-6 inline-flex rounded-full bg-brand-green px-7 py-3 font-semibold text-white hover:bg-[#25601f]">Contact our team</Link>
        </div>
      </div>
    </article>
  );
}
