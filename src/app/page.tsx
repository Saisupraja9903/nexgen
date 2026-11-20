import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { Hero } from "@/components/home/hero";
import { Intro, SolutionsGrid, OutdoorIndoor, WhyNexGen, WorkAndTeam, FinalCta } from "@/components/home/sections";
import { InstallProcess } from "@/components/home/install-process";

const homeMeta = buildMetadata({
  title: "NexGen Sports Infra | Sports Flooring & Sports Infrastructure in India",
  description:
    "Sports synthetic turf, acrylic courts, EPDM playgrounds, athletic tracks, wooden and vinyl indoor floors and rubber gym flooring from NexGen Sports Infra, Hyderabad.",
  path: "/",
});

// The root page's own title is not run through the layout's "%s | NexGen" template, so set it in full.
export const metadata: Metadata = { ...homeMeta, title: { absolute: "NexGen Sports Infra | Sports Flooring & Sports Infrastructure in India" } };

export default function HomePage() {
  return (
    <>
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
