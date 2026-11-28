import type { Metadata } from "next";
import { buildMetadata, homeDescription, homeTitle } from "@/lib/seo";
import { JsonLd } from "@/lib/json-ld";
import { websiteSchema } from "@/lib/schema";
import { Hero } from "@/components/home/hero";
import { Intro, SolutionsGrid, OutdoorIndoor, WhyNexGen, WorkAndTeam, FinalCta } from "@/components/home/sections";
import { InstallProcess } from "@/components/home/install-process";

const homeMeta = buildMetadata({
  title: homeTitle,
  description: homeDescription,
  path: "/",
});

// The root page's own title is not run through the layout's "%s | NexGen" template, so set it in full.
export const metadata: Metadata = homeMeta;

export default function HomePage() {
  return (
    <>
      <JsonLd data={websiteSchema()} />
      <Hero />
      <Intro />
      <SolutionsGrid />
      <OutdoorIndoor />
      <InstallProcess />
      <WhyNexGen />
      <WorkAndTeam />
      <FinalCta />
    </>
  );
}
