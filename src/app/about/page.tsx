import type { Metadata } from "next";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { company, whatsappHref } from "@/content/company";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/layout/page-hero";
import { Reveal, ImageReveal } from "@/components/common/reveal";
import { SectionHeading } from "@/components/common/section-heading";
import { Photo } from "@/components/common/photo";
import { ButtonLink } from "@/components/ui/button";

export const metadata: Metadata = buildMetadata({
  title: "About Us",
  description: "About NexGen Sports Infra Private Limited: vision, values, services and how we deliver sports infrastructure from Hyderabad.",
  path: "/about",
});

/** The four focus areas from the brochure cover. */
const focusAreas = [
  { title: "Athletic tracks", text: "High-performance running surfaces", href: "/solutions/athletic-running-tracks/" },
  { title: "Sports courts", text: "Durable, versatile and high-quality courts", href: "/products/acrylic-sports-flooring/" },
  { title: "Artificial turf", text: "Premium synthetic turf for every game", href: "/products/sports-synthetic-turf/" },
  { title: "Play areas", text: "Safe, vibrant and innovative play spaces", href: "/solutions/playground-recreation-flooring/" },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="Building better spaces. Enhancing performance."
        description="NexGen Sports Infra Private Limited is a sports infrastructure and sports flooring company based in Hyderabad, Telangana."
        image="/images/photos/indoor-multipurpose-flooring.png"
        imageAlt="Indoor sports facility with blue multipurpose flooring, court markings and basketball hoops"
        imageAspectRatio={3 / 2}
        position="center"
      />

      <section className="bg-paper pb-24 pt-16 md:pb-28 md:pt-20">
        <div className="mx-auto grid max-w-[1440px] gap-16 px-5 md:px-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <SectionHeading eyebrow="Who we are" title="One partner from survey to maintenance." />
          </Reveal>
          <div className="space-y-6 text-lg leading-relaxed text-muted lg:col-span-7">
            <Reveal><p>NexGen supplies, designs and installs sports surfaces and facilities. The range covers synthetic turf for football, cricket and hockey; acrylic courts for tennis, basketball, volleyball and badminton; EPDM for playgrounds and jogging paths; and athletic and running tracks for training and competition.</p></Reveal>
            <Reveal delay={0.1}><p>Indoors, NexGen installs maple hardwood, vinyl and rubber systems for courts, halls and gymnasiums, each chosen for the sport and the level of use.</p></Reveal>
          </div>
        </div>
      </section>

      <section className="bg-white py-24 md:py-28">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10">
          <SectionHeading eyebrow="Built for performance. Engineered for the future." title="Innovative sports infrastructure for a stronger tomorrow." />
          <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {focusAreas.map((f, i) => (
              <li key={f.title} className="rounded-[1.6rem] border border-line bg-paper p-7">
                <Reveal delay={i * 0.06}>
                  <p className="font-display text-lg font-bold text-charcoal">{f.title}</p>
                  <p className="mt-2 text-sm text-muted">{f.text}</p>
                  <Link href={f.href} className="mt-5 inline-block text-sm font-semibold text-brand-green underline-offset-4 hover:underline">Explore</Link>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-paper py-24 md:py-32">
        <div className="mx-auto grid max-w-[1440px] items-center gap-16 px-5 md:px-10 lg:grid-cols-2">
          <ImageReveal className="relative aspect-[38/15] rounded-[2rem]">
            <div className="relative h-full w-full">
              <Photo src="/images/photos/football-turf-close.jpg" alt="Green synthetic turf with a white line and a football" sizes="(min-width:1024px) 50vw, 100vw" />
            </div>
          </ImageReveal>
          <div>
            <Reveal>
              <p className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-brand-green">Our vision</p>
              <p className="mt-5 font-display text-3xl font-bold leading-tight text-charcoal md:text-4xl text-balance">{company.vision}</p>
            </Reveal>
            <Reveal delay={0.15} className="mt-12 grid grid-cols-2 gap-4">
              {company.values.map((v) => (
                <div key={v.title} className="rounded-2xl border border-line bg-white p-6">
                  <p className="font-display text-lg font-bold text-brand-slate">{v.title}</p>
                  <p className="mt-1 text-sm text-muted">{v.text}</p>
                </div>
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-charcoal py-24 text-white md:py-32">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10">
          <SectionHeading tone="dark" eyebrow="What we do" title="Five services, one team." />
          <ol className="mt-14 grid gap-px overflow-hidden rounded-[2rem] border border-white/10 bg-white/10 md:grid-cols-5">
            {company.services.map((s, i) => (
              <li key={s} className="bg-charcoal p-8">
                <span className="font-display text-sm font-bold text-turf">{String(i + 1).padStart(2, "0")}</span>
                <p className="mt-4 font-display text-lg font-semibold">{s}</p>
              </li>
            ))}
          </ol>
          <Reveal className="mt-12">
            <Link href="/#process" className="font-semibold text-turf underline-offset-4 hover:underline">See the installation process</Link>
          </Reveal>
          <Reveal className="mt-20 max-w-3xl border-l-2 border-turf pl-6">
            <p className="font-display text-3xl font-bold leading-tight md:text-4xl">&ldquo;We don&apos;t just build infrastructure, we build opportunities.&rdquo;</p>
            <p className="mt-5 text-white/65">Together, we create world-class sports infrastructure that empowers athletes and strengthens communities.</p>
          </Reveal>
        </div>
      </section>

      <section className="bg-paper py-24 md:py-32">
        <div className="mx-auto grid max-w-[1440px] gap-10 px-5 md:px-10 lg:grid-cols-3">
          <div className="rounded-[2rem] bg-white p-10 lg:col-span-2">
            <h2 className="font-display text-2xl font-bold text-charcoal">Visit or write to us</h2>
            <ul className="mt-8 space-y-6 text-muted">
              <li className="flex gap-4"><MapPin className="mt-1 size-5 shrink-0 text-brand-green" aria-hidden="true" /><span>{company.address.line1}<br />{company.address.line2}<br />{company.address.line3}</span></li>
              <li className="flex gap-4"><Phone className="mt-1 size-5 shrink-0 text-brand-green" aria-hidden="true" /><a href={`tel:+${company.phoneE164}`} className="hover:text-charcoal">{company.phoneDisplay}</a></li>
              <li className="flex gap-4"><Mail className="mt-1 size-5 shrink-0 text-brand-green" aria-hidden="true" /><a href={`mailto:${company.email}`} className="hover:text-charcoal">{company.email}</a></li>
            </ul>
          </div>
          <div className="flex flex-col justify-center gap-4 rounded-[2rem] bg-charcoal p-10 text-white">
            <p className="font-display text-2xl font-bold">Start a conversation</p>
            <ButtonLink href="/contact" size="md">Get a quote</ButtonLink>
            <ButtonLink href={whatsappHref()} variant="outline" size="md">WhatsApp us</ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
