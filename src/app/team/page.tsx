import { JsonLd } from "@/lib/json-ld";
import { breadcrumbSchema } from "@/lib/schema";
import type { Metadata } from "next";
import { departments } from "@/content/team";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/layout/page-hero";
import { Reveal } from "@/components/common/reveal";
import { SectionHeading } from "@/components/common/section-heading";
import { TeamSection } from "@/components/team/team-section";
import { ButtonLink } from "@/components/ui/button";

export const metadata: Metadata = buildMetadata({
  title: "Our Team",
  description: "The NexGen Sports Infra team, organised by engineering, project execution, quality, business development and maintenance.",
  path: "/team",
});

export default function TeamPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema("/team")} />
      <PageHero
        compact
        eyebrow="Our team"
        title="Organised around the work."
        description="NexGen's team is grouped by what each person does on a project: planning, building, checking, selling and maintaining."
        image="/images/photos/outdoor-running-track-flooring.png"
        imageAlt="Red athletics track with numbered lanes surrounding a green sports field"
        imageAspectRatio={3 / 2}
        position="center"
      />

      <section className="bg-paper pb-24 pt-16 md:pb-28 md:pt-20">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10">
          <SectionHeading eyebrow="Departments" title="How the team works." />
          <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {departments.map((d, i) => (
              <Reveal key={d.slug} delay={(i % 3) * 0.08}>
                <article className="flex h-full flex-col rounded-[1.8rem] border border-line bg-white p-8">
                  <h2 className="font-display text-xl font-bold text-charcoal">{d.name}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{d.purpose}</p>
                  <ul className="mt-6 space-y-2 border-t border-line pt-5">
                    {d.roles.map((r) => (
                      <li key={r} className="text-sm text-ink">{r}</li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>

        </div>
      </section>

      <TeamSection />

      <section className="bg-charcoal py-24 text-white">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-8 px-5 md:flex-row md:items-center md:px-10">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-bold md:text-4xl">Talk to the team.</h2>
            <p className="mt-4 text-white/70">Share your project and the right people from engineering, execution and business development will come back to you.</p>
          </div>
          <div className="flex flex-wrap gap-4">
            <ButtonLink href="/contact/" size="lg">Contact our team</ButtonLink>
            <ButtonLink href="/contact/#careers" size="lg" variant="outline">Careers</ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
