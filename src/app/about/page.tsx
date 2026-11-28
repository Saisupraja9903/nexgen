import { JsonLd } from "@/lib/json-ld";
import { breadcrumbSchema } from "@/lib/schema";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { company, whatsappHref } from "@/content/company";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/layout/page-hero";
import { Eyebrow } from "@/components/common/section-heading";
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
      <JsonLd data={breadcrumbSchema("/about")} />
      <PageHero
        eyebrow="About us"
        title="Building better spaces. Enhancing performance."
        description="NexGen Sports Infra Private Limited is a sports infrastructure and sports flooring company based in Hyderabad, Telangana."
        image="/images/photos/indoor-multipurpose-flooring.png"
        imageAlt="Indoor sports facility with blue multipurpose flooring, court markings and basketball hoops"
        imageAspectRatio={3 / 2}
        position="center"
      />

      <div className="bg-paper">
        <section className="mx-auto grid max-w-6xl gap-5 px-5 py-10 sm:px-8 lg:grid-cols-[1fr_1.7fr] lg:gap-12 lg:py-14">
          <div>
            <Eyebrow className="mb-2">Who we are</Eyebrow>
            <h2 className="font-display text-2xl font-bold text-charcoal sm:text-3xl">One partner from survey to maintenance.</h2>
          </div>
          <div className="space-y-3 text-base leading-relaxed text-muted">
            <p>NexGen designs, supplies and installs sports surfaces and facilities. We work across outdoor turf pitches, acrylic courts, EPDM play areas and athletic tracks.</p>
            <p>For indoor courts, halls and gyms, we install maple hardwood, vinyl and rubber flooring suited to the sport and level of use.</p>
          </div>
        </section>

        <section className="border-y border-line bg-white">
          <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 lg:py-14">
            <h2 className="font-display text-2xl font-bold text-charcoal sm:text-3xl">Sports surfaces we build</h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {focusAreas.map((area) => (
                <li key={area.title}>
                  <Link href={area.href} className="group flex h-full flex-col rounded-2xl border border-line bg-paper p-4 transition-colors hover:border-brand-green sm:p-5">
                    <h3 className="font-display text-base font-bold text-charcoal">{area.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{area.text}</p>
                    <span className="mt-auto flex items-center gap-2 pt-3 text-sm font-semibold text-brand-green">
                      Explore <ArrowUpRight className="size-4" aria-hidden="true" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="mx-auto grid max-w-6xl gap-6 px-5 py-10 sm:px-8 lg:grid-cols-[1fr_1.15fr] lg:items-center lg:gap-10 lg:py-14">
          <div className="relative aspect-video overflow-hidden rounded-2xl bg-white">
            <Photo src="/images/photos/vision.png" alt="Sports facility collage showing a running track, football turf, wooden basketball court and swimming lanes" sizes="(min-width:1024px) 500px, 100vw" />
          </div>
          <div>
            <h2 className="font-display text-2xl font-bold text-charcoal sm:text-3xl">Our vision and values</h2>
            <p className="mt-3 text-base leading-relaxed text-muted">{company.vision}</p>
            <ul className="mt-4 grid grid-cols-1 gap-2 min-[420px]:grid-cols-2">
              {company.values.map((value) => (
                <li key={value.title} className="rounded-xl border border-line bg-white px-3 py-2.5">
                  <h3 className="text-sm font-bold text-brand-slate">{value.title}</h3>
                  <p className="mt-1 text-sm leading-snug text-muted">{value.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="bg-charcoal text-white">
          <div className="mx-auto grid max-w-6xl gap-6 px-5 py-10 sm:px-8 lg:grid-cols-[1fr_1.7fr] lg:items-start lg:gap-12 lg:py-14">
            <div>
              <h2 className="font-display text-2xl font-bold sm:text-3xl">How we deliver</h2>
              <Link href="/#process" className="mt-3 inline-block text-sm font-semibold text-turf underline underline-offset-4">See the installation process</Link>
            </div>
            <ol className="grid gap-2 sm:grid-cols-2">
              {company.services.map((service, index) => (
                <li key={service} className="flex items-start gap-3 rounded-xl border border-white/15 px-3 py-2.5 text-sm font-medium">
                  <span className="shrink-0 font-semibold text-turf" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                  {service}
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-5 py-10 sm:px-8 lg:py-14">
          <div className="grid gap-6 rounded-2xl border border-line bg-white p-5 sm:p-7 lg:grid-cols-[1.5fr_1fr] lg:items-center">
            <div>
              <h2 className="font-display text-2xl font-bold text-charcoal sm:text-3xl">Visit or write to us</h2>
              <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-muted">
                <li className="flex gap-3"><MapPin className="mt-0.5 size-4 shrink-0 text-brand-green" aria-hidden="true" /><span>{company.address.line1}<br />{company.address.line2}<br />{company.address.line3}</span></li>
                <li className="flex gap-3"><Phone className="mt-0.5 size-4 shrink-0 text-brand-green" aria-hidden="true" /><a href={`tel:+${company.phoneE164}`} className="hover:text-charcoal">{company.phoneDisplay}</a></li>
                <li className="flex gap-3"><Mail className="mt-0.5 size-4 shrink-0 text-brand-green" aria-hidden="true" /><a href={`mailto:${company.email}`} className="break-all hover:text-charcoal">{company.email}</a></li>
              </ul>
            </div>
            <div className="flex flex-wrap items-center gap-3 border-t border-line pt-5 lg:justify-end lg:border-t-0 lg:pt-0">
              <ButtonLink href="/contact/" size="md">Get a quote</ButtonLink>
              <a href={whatsappHref()} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-brand-green px-5 text-sm font-semibold text-brand-green transition-colors hover:bg-turf-soft">
                WhatsApp us <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
