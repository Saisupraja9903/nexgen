import { JsonLd } from "@/lib/json-ld";
import { breadcrumbSchema } from "@/lib/schema";
import type { Metadata } from "next";
import { projects } from "@/content/projects";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/layout/page-hero";
import { ProjectBrowser } from "@/components/projects/project-browser";
import { ProjectBannerBackground } from "@/components/projects/project-banner-background";

export const metadata: Metadata = buildMetadata({
  title: "Our Projects",
  description: "NexGen Sports Infra project portfolio: turf, acrylic, EPDM, track and indoor flooring projects, filtered by category.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema("/projects")} />
      <PageHero
        compact
        background={<ProjectBannerBackground />}
        eyebrow="Our projects"
        title="Our projects."
        description="Sports surfaces delivered by NexGen, with each project's location, flooring category and sports application."
        image="/images/photos/a9.jpeg"
        imageAlt="Collage of sports surfaces including turf, tennis and basketball courts, swimming lanes and a running track"
      />
      <section className="bg-paper pb-24 pt-16 md:pb-28 md:pt-20">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10">
          <ProjectBrowser projects={projects} />
        </div>
      </section>
    </>
  );
}
