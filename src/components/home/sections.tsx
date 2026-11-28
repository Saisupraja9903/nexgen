import Link from "next/link";
import { ArrowUpRight, Check, Layers3, MousePointerClick, Route } from "lucide-react";
import { company } from "@/content/company";
import { products } from "@/content/products";
import { departments } from "@/content/team";
import { ButtonLink } from "@/components/ui/button";
import { ImageReveal, Reveal } from "@/components/common/reveal";
import { Photo } from "@/components/common/photo";
import { Eyebrow, SectionHeading } from "@/components/common/section-heading";
import { PitchArt } from "@/components/common/pitch-art";
import { siteMedia } from "@/content/site-media";
import { cn } from "@/lib/utils";
import { CourtArchitectureOverlay } from "./court-architecture-overlay";
import { VinylImageViewer } from "./vinyl-image-viewer";

// Homepage-only image choices; product detail pages retain their existing imagery.
const homeFlooringImages: Partial<Record<string, { src: string; alt: string }>> = {
  "acrylic-sports-flooring": {
    src: "/images/photos/acrylic-flooring.webp",
    alt: "Blue outdoor acrylic sports courts with green surrounds and white markings",
  },
  "epdm-flooring": {
    src: "/images/photos/epdm-flooring.webp",
    alt: "Colorful EPDM playground surface beneath slides and swings",
  },
  "sports-synthetic-turf": {
    src: "/images/photos/synthetic-turf-football-flooring.webp",
    alt: "Football players on a green synthetic turf pitch with white markings",
  },
  "athletic-track-systems": {
    src: "/images/photos/stadium-athletics-track-flooring.webp",
    alt: "Red athletics track surrounding a green field inside a stadium",
  },
  "running-track-systems": {
    src: "/images/photos/outdoor-running-track-flooring.webp",
    alt: "Outdoor red running track with numbered lanes beside a sports field",
  },
  "vinyl-sports-flooring": {
    src: "/images/photos/indoor-multipurpose-flooring.webp",
    alt: "Blue indoor multipurpose sports floor with court markings",
  },
  "wooden-sports-flooring": {
    src: "/images/photos/wooden-sports-court-flooring.webp",
    alt: "Wooden indoor sports court with volleyball net and basketball hoops",
  },
};

export function Intro() {
  return (
    <section id="intro" className="relative bg-paper py-16 md:py-24">
      <div className="mx-auto grid max-w-[1440px] items-center gap-16 px-5 md:px-10 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <SectionHeading
            eyebrow="About NexGen"
            title="Built for sport. Engineered for performance."
            description="NexGen Sports Infra Private Limited supplies, designs and installs sports infrastructure, from synthetic turf and court systems to athletic tracks, indoor wooden courts and rubber gym floors."
          />
          <Reveal delay={0.15} className="mt-10 grid gap-4 sm:grid-cols-2">
            {company.services.map((s) => (
              <div key={s} className="flex items-start gap-3 rounded-2xl border border-line bg-white p-4">
                <span className="mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-turf-soft text-brand-green">
                  <Check className="size-3.5" aria-hidden="true" />
                </span>
                <span className="text-sm font-medium text-ink">{s}</span>
              </div>
            ))}
          </Reveal>
          <Reveal delay={0.25} className="mt-10">
            <Link href="/about" className="group inline-flex items-center gap-2 font-display font-semibold text-brand-green">
              Read about NexGen
              <ArrowUpRight className="size-4 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
        <div className="relative lg:col-span-6">
          <ImageReveal className="relative mx-auto aspect-[184/277] w-full max-w-[320px] rounded-[2rem] md:max-w-[360px]">
            <div className="relative h-full w-full">
              <Photo src="/images/photos/main.jpeg" alt="Illustration of a sports complex with a central playing field, surrounding running track and buildings" priority sizes="(min-width:768px) 360px, 320px" position="center" />
            </div>
          </ImageReveal>
          <div className="absolute -bottom-6 -left-4 hidden rounded-2xl bg-white p-6 shadow-[0_30px_60px_-30px_rgba(14,21,24,0.4)] md:block">
            <p className="font-display text-sm font-semibold text-brand-slate">Vision</p>
            <p className="mt-2 max-w-[16rem] text-sm leading-relaxed text-muted">{company.vision}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function SolutionsGrid() {
  return (
    <section id="products" className="bg-white py-16 md:py-24">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading eyebrow="Products" title="Eight sports surface systems." description="Each system has its own build-up, applications and installation method. Open a product for its layers, sports and details." />
          <Reveal>
            <ButtonLink href="/products" variant="dark">All products</ButtonLink>
          </Reveal>
        </div>
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 4) * 0.08}>
              <Link href={`/products/${p.slug}`} className="group flex h-full flex-col overflow-hidden rounded-[1.6rem] border border-line bg-paper transition-[transform,box-shadow] duration-700 ease-premium hover:-translate-y-1.5 hover:shadow-[0_30px_60px_-30px_rgba(14,21,24,0.35)]">
                <div className="relative aspect-[4/3] overflow-hidden bg-charcoal">
                  <Photo src={homeFlooringImages[p.slug]?.src ?? p.heroImage} alt={homeFlooringImages[p.slug]?.alt ?? p.heroAlt} sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw" className="transition-transform duration-[1400ms] ease-premium group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-transparent to-transparent opacity-80 transition-opacity duration-700 group-hover:opacity-100" aria-hidden="true" />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-xl font-bold text-charcoal">{p.name}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{p.summary}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand-green">
                    Explore solution
                    <ArrowUpRight className="size-4 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

type SportTile = { name: string; image: string; alt: string; position?: string; architecture?: string; previewPhoto?: boolean };

const outdoorSports: SportTile[] = [
  { name: "Football", image: "/images/photos/synthetic-turf-football-flooring.webp", alt: "Football players on a green synthetic turf pitch", architecture: "/images/photos/football pitch.png" },
  { name: "Cricket", image: "/images/photos/turf-cricket-indoor.jpg", alt: "Cricket practice pitch in turf with netting", architecture: "/images/photos/cricketpitch.png" },
  { name: "Hockey", image: "/images/photos/a4.jpeg", alt: "Hockey stick and balls on a blue synthetic hockey playing surface", architecture: "/images/photos/hockey court.jpg" },
  { name: "Tennis", image: "/images/photos/acrylic-tennis-courts.jpg", alt: "Aerial view of blue outdoor tennis courts with green surrounds", architecture: "/images/photos/tennis court.png" },
  { name: "Running tracks", image: "/images/photos/outdoor-running-track-flooring.webp", alt: "Outdoor red running track with numbered lanes beside a sports field", architecture: "/images/photos/running track.jpg" },
  { name: "Playgrounds", image: "/images/photos/epdm-flooring.webp", alt: "Colorful EPDM playground surface beneath slides and swings", architecture: "/images/photos/playground.jpg" },
  { name: "Multi-purpose courts", image: "/images/photos/acrylic-flooring.png", alt: "Outdoor blue multi-purpose court with a tennis net and basketball hoops", architecture: "/images/photos/multi-purpose courts.png" },
];

const indoorSports: SportTile[] = [
  { name: "Badminton", image: "/images/photos/badimintonn.png", alt: "Green indoor badminton courts with a central net and spectator seating", position: "center bottom", architecture: "/images/photos/badmintion.png" },
  { name: "Basketball", image: "/images/photos/basketballl.png", alt: "Indoor wooden basketball court with blue markings and hoops at both ends", architecture: "/images/photos/BASKET BALL.jpg" },
  { name: "Volleyball", image: "/images/photos/volleyball.png", alt: "Indoor volleyball court", architecture: "/images/photos/VOLLEY BALL.jpg" },
  { name: "Squash", image: "/images/photos/a3.jpeg", alt: "Indoor squash court with wooden flooring, red boundary lines, rackets and a ball", architecture: "/images/photos/squash court.jpg" },
  { name: "Gymnasiums", image: "/images/photos/gym-interior-rubber.jpg", alt: "Gym with rubber flooring and equipment", architecture: "/images/photos/Gymnasiums.png" },
  { name: "Indoor sports halls", image: "/images/photos/indoor-sports-hall.jpg", alt: "Indoor sports hall with a wooden playing court and spectator seating" },
  { name: "Wooden sports flooring", image: "/images/photos/wooden-court-markings.jpg", alt: "Wooden sports flooring with clearly marked court boundaries" },
  { name: "Vinyl Flooring", image: "/images/photos/vinyl-indoor-court.jpg", alt: "Green indoor vinyl sports flooring with multiple court markings", previewPhoto: true },
];

function SportGrid({ title, items, tone }: { title: string; items: SportTile[]; tone: "outdoor" | "indoor" }) {
  return (
    <div>
      <h3 className="font-display text-2xl font-bold text-white">{title}</h3>
      <div className="mt-6 grid grid-cols-2 gap-3 md:gap-4">
        {items.map((s, i) => {
          const card = (
            <Reveal key={s.name} delay={(i % 4) * 0.06} className={cn("group relative aspect-[4/3] overflow-hidden rounded-2xl bg-brand-slate-deep", i === 0 && "col-span-2 aspect-[16/9]")}>
              <Photo src={s.image} alt={s.alt} position={s.position} sizes={i === 0 ? "(min-width:1024px) 50vw, 100vw" : "(min-width:1024px) 25vw, 50vw"} className="transition-transform duration-[1200ms] ease-premium group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/10 to-transparent" aria-hidden="true" />
              <p className="absolute bottom-4 left-4 right-4 font-display text-base font-semibold text-white md:text-lg">
                {s.name}
              </p>
              <span className="sr-only">{tone === "outdoor" ? " (outdoor)" : " (indoor)"}</span>
              {s.architecture && <CourtArchitectureOverlay sport={s.name} src={s.architecture} />}
            </Reveal>
          );

          return s.previewPhoto ? <VinylImageViewer key={s.name} title={s.name}>{card}</VinylImageViewer> : card;
        })}
      </div>
    </div>
  );
}

const infrastructureExpertise = [
  { title: "Outdoor Sports Infrastructure", text: "Development of outdoor sporting environments including football grounds, cricket facilities, hockey fields, tennis courts, athletics tracks and playgrounds." },
  { title: "Indoor Sports Infrastructure", text: "Purpose-built indoor facilities for basketball, volleyball, badminton, squash and multipurpose sports activities, designed around functional layouts and playing requirements." },
  { title: "Sports Flooring Solutions", text: "Specialized sports flooring options including synthetic turf, acrylic surfaces, EPDM flooring, rubber flooring, vinyl flooring and wooden sports flooring." },
  { title: "Sports & Recreational Facilities", text: "Sports halls, gymnasiums, recreational spaces and multipurpose facilities designed to support different sporting and fitness activities." },
];

const infrastructureWorkflow = [
  { title: "Requirement Understanding", text: "We understand the type of sport, facility purpose, available space, expected usage and project requirements." },
  { title: "Site Assessment & Planning", text: "We assess the site and plan the facility layout, playing dimensions, surface requirements and infrastructure needs." },
  { title: "Design & Surface Selection", text: "We identify suitable flooring systems, sports surfaces, court markings and design specifications for the intended application." },
  { title: "Site Preparation & Installation", text: "We prepare the project site and base, followed by installation of the selected sports flooring and infrastructure components." },
  { title: "Finishing & Handover", text: "We complete the required markings, finishing details and final checks before project handover." },
];

export function OutdoorIndoor() {
  return (
    <section className="relative overflow-hidden bg-charcoal pb-8 pt-10 text-white md:pb-12 md:pt-14">
      <div className="bg-grid-pitch absolute inset-0 opacity-25" aria-hidden="true" />
      <div className="relative mx-auto max-w-[1440px] px-5 md:px-10">
        <div>
          <Reveal y={16} className="max-w-3xl">
            <Eyebrow tone="dark" className="mb-2">Our expertise</Eyebrow>
            <h3 className="flex items-start gap-3 font-display text-2xl font-bold text-white md:text-3xl">
              <Layers3 className="mt-1 size-6 shrink-0 text-turf md:size-7" aria-hidden="true" />
              <span>Complete Sports Infrastructure Solutions</span>
            </h3>
            <p className="mt-3 text-base leading-relaxed text-white/70">Every sport requires a different playing environment. We provide solutions based on sport-specific requirements, surface characteristics, facility layouts and intended usage.</p>
          </Reveal>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {infrastructureExpertise.map((item, i) => (
              <Reveal key={item.title} y={16} delay={i * 0.06} className="rounded-2xl bg-white/[0.04] p-6">
                <span className="font-display text-sm font-semibold text-turf">{String(i + 1).padStart(2, "0")}</span>
                <h4 className="mt-3 font-display text-lg font-semibold text-white">{item.title}</h4>
                <p className="mt-3 text-sm leading-relaxed text-white/70">{item.text}</p>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="mt-12 md:mt-16">
          <Reveal className="max-w-3xl">
            <h3 className="flex items-start gap-3 font-display text-2xl font-bold text-white md:text-3xl">
              <Route className="mt-1 size-6 shrink-0 text-turf md:size-7" aria-hidden="true" />
              <span>From Planning to Play &ndash; How We Build</span>
            </h3>
            <p className="mt-4 text-base leading-relaxed text-white/70">Every successful sports facility starts with a clear plan. Our project approach focuses on understanding requirements, selecting appropriate solutions and completing the facility through a structured execution process.</p>
          </Reveal>
          <ol className="mt-8 grid gap-8 lg:grid-cols-5 lg:gap-6" aria-label="Project execution stages">
            {infrastructureWorkflow.map((stage, i) => (
              <li key={stage.title} className="relative">
                {i < infrastructureWorkflow.length - 1 && <span className="absolute -bottom-8 left-5 top-10 w-px bg-turf/30 lg:-right-6 lg:bottom-auto lg:left-10 lg:top-5 lg:h-px lg:w-auto" aria-hidden="true" />}
                <Reveal delay={i * 0.06} className="relative flex items-start gap-4 lg:flex-col">
                  <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-turf/40 bg-charcoal font-display text-sm font-bold text-turf">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h4 className="font-display text-lg font-semibold text-white">{stage.title}</h4>
                    <p className="mt-3 text-sm leading-relaxed text-white/70">{stage.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>

        <Reveal y={16} className="mx-auto mt-10 max-w-3xl text-center md:mt-12">
          <MousePointerClick className="mx-auto mb-3 size-5 text-turf motion-safe:animate-pulse" aria-hidden="true" />
          <h3 className="font-display text-2xl font-bold leading-tight text-white md:text-4xl text-balance">
            Every Game Has a <span className="text-turf">Blueprint.</span> <span className="text-turf">Discover Yours.</span>
          </h3>
          <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-white/70">
            Explore our sports facilities up close. Select any sports image to reveal its architectural layout and 2D court design, giving you a closer look at how each playing space is planned.
          </p>
        </Reveal>

        <div className="mt-8 grid gap-16 md:mt-10 lg:grid-cols-2 lg:gap-12">
          <SportGrid title="Outdoor" items={outdoorSports} tone="outdoor" />
          <SportGrid title="Indoor" items={indoorSports} tone="indoor" />
        </div>
        <Reveal className="mt-10 max-w-3xl md:mt-12">
          <h3 className="font-display text-2xl font-bold text-white md:text-3xl">Creating Better Spaces for Every Game.</h3>
          <p className="mt-4 text-base leading-relaxed text-white/70">From educational institutions and sports academies to recreational facilities and professional sporting environments, NexGen Sports Infra focuses on developing spaces that bring performance, functionality and durability together.</p>
        </Reveal>
        <Reveal className="mt-14 flex flex-wrap gap-4">
          <ButtonLink href="/solutions/outdoor-sports-flooring" variant="outline">Outdoor solutions</ButtonLink>
          <ButtonLink href="/solutions/indoor-sports-flooring" variant="outline">Indoor solutions</ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}

const whyPoints = [
  { title: "Sports infrastructure expertise", text: "A focus on sports surfaces and facilities across outdoor, indoor and athletic settings." },
  { title: "Technical planning", text: "Site survey, levels and drainage are assessed before any surface layer is specified." },
  { title: "Suitable surface selection", text: "Each facility is matched to the sport, the level of use and the base beneath it." },
  { title: "Quality-focused execution", text: "Premium materials, with proper compaction at every layer of the base." },
  { title: "Professional installation", text: "Each system follows a documented, step-by-step installation sequence, from site survey to final inspection." },
  { title: "Maintenance support", text: "Regular maintenance keeps a surface performing for a long life, and we support it after handover." },
  { title: "Customer-focused delivery", text: "Commitment to customer satisfaction, from the first enquiry to handover." },
];

export function WhyNexGen() {
  return (
    <section className="bg-paper py-16 md:py-24">
      <div className="mx-auto grid max-w-[1440px] gap-16 px-5 md:px-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionHeading eyebrow="Why NexGen" title="The approach behind every surface." description="We don't just build infrastructure, we build opportunities." />
          <Reveal delay={0.2} className="mt-10 grid grid-cols-2 gap-4">
            {company.values.map((v) => (
              <div key={v.title} className="rounded-2xl border border-line bg-white p-5">
                <p className="font-display text-base font-bold text-brand-slate">{v.title}</p>
                <p className="mt-1 text-sm text-muted">{v.text}</p>
              </div>
            ))}
          </Reveal>
        </div>
        <ul className="grid gap-px overflow-hidden rounded-[2rem] border border-line bg-line sm:grid-cols-2 lg:col-span-8">
          {whyPoints.map((p, i) => (
            <li key={p.title} className={cn("bg-white p-8 md:p-10", i === whyPoints.length - 1 && "sm:col-span-2")}>
              <Reveal delay={(i % 2) * 0.08}>
                <span className="font-display text-sm font-bold text-turf">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-4 font-display text-xl font-bold text-charcoal">{p.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{p.text}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function WorkAndTeam() {
  return (
    <section className="bg-white py-16 md:py-24">
      <div className="mx-auto grid max-w-[1440px] gap-6 px-5 md:px-10 lg:grid-cols-2">
        <Reveal className="rounded-[2rem] bg-paper p-10 md:p-14">
          <p className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-brand-green">Our projects</p>
          <h2 className="mt-4 font-display text-3xl font-bold text-charcoal md:text-4xl">Project portfolio</h2>
          <p className="mt-5 max-w-md text-muted">See our project portfolio, filtered by turf, acrylic, EPDM, tracks and indoor flooring. For examples relevant to your facility, ask our team.</p>
          <div className="mt-8">
            <ButtonLink href="/projects" variant="dark">View projects</ButtonLink>
          </div>
        </Reveal>
        <Reveal delay={0.1} className="rounded-[2rem] bg-charcoal p-10 text-white md:p-14">
          <p className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-turf">Our team</p>
          <h2 className="mt-4 font-display text-3xl font-bold md:text-4xl">Organised by responsibility</h2>
          <ul className="mt-6 flex flex-wrap gap-2">
            {departments.map((d) => (
              <li key={d.slug} className="rounded-full border border-white/15 px-3.5 py-1.5 text-xs text-white/75">{d.name}</li>
            ))}
          </ul>
          <div className="mt-8">
            <ButtonLink href="/team" variant="outline">Meet the team</ButtonLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function FinalCta() {
  return (
    <section className="relative isolate overflow-hidden bg-charcoal py-16 text-white md:py-24">
      {siteMedia.ctaImage ? (
        <Photo src={siteMedia.ctaImage} alt="" sizes="100vw" className="-z-20 opacity-40" />
      ) : (
        <PitchArt className="absolute inset-0 -z-20 h-full w-full opacity-60" />
      )}
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-charcoal via-charcoal/70 to-charcoal/40" aria-hidden="true" />
      <div className="mx-auto max-w-[1100px] px-5 text-center md:px-10">
        <Reveal>
          <h2 className="font-display text-5xl font-bold leading-[0.98] md:text-7xl text-balance">Let&apos;s build the future of sports together.</h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mx-auto mt-8 max-w-2xl text-base leading-relaxed text-white/75 md:text-lg">
            Have a sports infrastructure project in mind? Connect with our team to explore the right solution for your facility.
          </p>
        </Reveal>
        <Reveal delay={0.2} className="mt-12 flex flex-wrap justify-center gap-4">
          <ButtonLink href="/contact" size="lg">Start your project</ButtonLink>
          <ButtonLink href="/contact" size="lg" variant="outline">Contact our team</ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}
