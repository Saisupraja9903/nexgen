import Image from "next/image";
import Link from "next/link";
import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { company, mainNav, whatsappHref } from "@/content/company";
import { solutions } from "@/content/solutions";
import { products } from "@/content/products";

/** Top-level pages only; solutions and products have their own columns. */
const quick = mainNav.filter((i) => !("children" in i));
const GOOGLE_MAPS_LINK = "https://share.google/S9DW4LDZ1AbIENamV";
const footerSocials = [
  { label: "Instagram", href: "https://www.instagram.com/its_nexgen/", Icon: Instagram },
  { label: "LinkedIn", href: "https://in.linkedin.com/company/nexgen-sports-infra-private-limited", Icon: Linkedin },
  { label: "Facebook", href: "https://www.facebook.com/nexgensportsinfraindia", Icon: Facebook },
];

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-charcoal text-white">
      <div className="bg-grid-pitch absolute inset-0 opacity-30" aria-hidden="true" />
      <div className="relative mx-auto max-w-[1440px] px-5 pb-10 pt-20 md:px-10">
        <div className="grid gap-12 md:grid-cols-2 xl:grid-cols-12">
          <div className="xl:col-span-4">
            <Link href="/" aria-label="NexGen Sports Infra home" className="inline-flex rounded-2xl bg-white px-3 py-2">
              <Image src="/brand/nexgen-logo.png" alt="NexGen Sports Infra Pvt. Ltd." width={2890} height={725} className="h-10 w-auto" />
            </Link>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/65">
              NexGen Sports Infra Private Limited designs, supplies and installs sports surfaces and facilities. {company.tagline}
            </p>
            <ul aria-label="Social media" className="mt-4 flex flex-wrap gap-3">
              {footerSocials.map(({ label, href, Icon }) => (
                <li key={href}>
                  <a href={href} aria-label={label} target="_blank" rel="noopener noreferrer" className="flex size-11 items-center justify-center rounded-full border border-white/15 text-white/75 hover:border-turf hover:text-turf focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-turf">
                    <Icon className="size-5" aria-hidden="true" />
                  </a>
                </li>
              ))}
              <li>
                <a href={GOOGLE_MAPS_LINK} aria-label="Find us on Google Maps" title="Find us on Google Maps" target="_blank" rel="noopener noreferrer" className="flex size-11 items-center justify-center rounded-full border border-white/15 text-white/75 hover:border-turf hover:text-turf focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-turf">
                  <MapPin className="size-5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>

          <FooterCol title="Quick links">
            {quick.map((l) => (
              <FooterLink key={l.href} href={l.href}>{l.label}</FooterLink>
            ))}
            <FooterLink href="/solutions">All solutions</FooterLink>
            <FooterLink href="/products">All products</FooterLink>
            <FooterLink href="/contact#careers">Careers</FooterLink>
          </FooterCol>

          <FooterCol title="Sports flooring solutions">
            {solutions.map((s) => (
              <FooterLink key={s.slug} href={`/solutions/${s.slug}`}>{s.name}</FooterLink>
            ))}
          </FooterCol>

          <FooterCol title="Products">
            {products.map((p) => (
              <FooterLink key={p.slug} href={`/products/${p.slug}`}>{p.name}</FooterLink>
            ))}
          </FooterCol>

          <div className="md:col-span-2 xl:col-span-2">
            <h3 className="font-display text-sm font-semibold uppercase tracking-[0.18em] text-turf">Contact</h3>
            <ul className="mt-5 space-y-4 text-sm text-white/75">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-turf" aria-hidden="true" />
                <span>{company.address.line1}, {company.address.line2}, {company.address.line3}</span>
              </li>
              <li>
                <a href={`tel:+${company.phoneE164}`} className="flex gap-3 hover:text-white">
                  <Phone className="mt-0.5 size-4 shrink-0 text-turf" aria-hidden="true" />
                  {company.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={`mailto:${company.email}`} className="flex gap-3 hover:text-white">
                  <Mail className="mt-0.5 size-4 shrink-0 text-turf" aria-hidden="true" />
                  {company.email}
                </a>
              </li>
              <li>
                <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className="font-semibold text-turf hover:text-white">
                  WhatsApp us →
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-white/10 pt-8 text-xs text-white/50 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} {company.legalName}. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy-policy" className="hover:text-white">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white">Terms and Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="xl:col-span-2">
      <h3 className="font-display text-sm font-semibold uppercase tracking-[0.18em] text-turf">{title}</h3>
      <ul className="mt-5 space-y-3 text-sm">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link href={href} className="text-white/70 transition-colors hover:text-white">
        {children}
      </Link>
    </li>
  );
}
