import { JsonLd } from "@/lib/json-ld";
import { breadcrumbSchema } from "@/lib/schema";
import type { Metadata } from "next";
import { MapPin, Mail, Phone, MessageCircle } from "lucide-react";
import { company, whatsappHref } from "@/content/company";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/layout/page-hero";
import { EnquiryForm } from "@/components/contact/enquiry-form";
import { Reveal } from "@/components/common/reveal";

export const metadata: Metadata = buildMetadata({
  title: "Contact Us & Get a Quote",
  description: "Request a quote for sports turf, acrylic courts, EPDM, athletic tracks, indoor wood, vinyl or rubber gym flooring. Contact NexGen Sports Infra, Hyderabad.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema("/contact")} />
      <PageHero
        compact
        eyebrow="Contact us"
        title="Tell us about your facility."
        description="Share the sport, the location and the space. Our team will come back with the right system and a clear next step."
        image="/images/photos/contact.png"
        imageAlt="Sports flooring samples, facility plans and a laptop on a consultation table"
        imageAspectRatio={3 / 2}
      />

      <section className="bg-paper pb-24 pt-16 md:pb-28 md:pt-20">
        <div className="mx-auto grid max-w-[1440px] gap-14 px-5 md:px-10 lg:grid-cols-12">
          <Reveal className="rounded-[2rem] bg-white p-8 md:p-12 lg:col-span-7">
            <h2 className="font-display text-2xl font-bold text-charcoal md:text-3xl">Enquiry form</h2>
            <p className="mt-2 text-sm text-muted">Fields marked * are required.</p>
            <div className="mt-10">
              <EnquiryForm />
            </div>
          </Reveal>

          <div className="space-y-6 lg:col-span-5">
            <Reveal className="rounded-[2rem] bg-charcoal p-8 text-white md:p-10">
              <h2 className="font-display text-2xl font-bold">Contact details</h2>
              <ul className="mt-8 space-y-6 text-white/80">
                <li className="flex gap-4"><MapPin className="mt-1 size-5 shrink-0 text-turf" aria-hidden="true" /><span>{company.address.line1}, {company.address.line2}, {company.address.line3}</span></li>
                <li className="flex gap-4"><Phone className="mt-1 size-5 shrink-0 text-turf" aria-hidden="true" /><a href={`tel:+${company.phoneE164}`} className="hover:text-white">{company.phoneDisplay}</a></li>
                <li className="flex gap-4"><Mail className="mt-1 size-5 shrink-0 text-turf" aria-hidden="true" /><a href={`mailto:${company.email}`} className="hover:text-white">{company.email}</a></li>
              </ul>
              <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className="mt-10 inline-flex items-center gap-3 rounded-full bg-brand-green px-6 py-3.5 font-semibold text-white transition-colors hover:bg-[#25601f]">
                <MessageCircle className="size-5" aria-hidden="true" /> Chat on WhatsApp
              </a>
            </Reveal>

            <Reveal delay={0.1} className="rounded-[2rem] border border-line bg-white p-8 md:p-10">
              <div id="careers" className="scroll-mt-28">
                <h2 className="font-display text-2xl font-bold text-charcoal">Careers</h2>
                <p className="mt-3 leading-relaxed text-muted">Interested in working in sports infrastructure with NexGen? Send your CV with a short note about your experience and the kind of role you are looking for.</p>
                <a href={`mailto:${company.email}?subject=Career%20enquiry`} className="mt-6 inline-flex font-semibold text-brand-green underline-offset-4 hover:underline">Email your CV to {company.email}</a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
