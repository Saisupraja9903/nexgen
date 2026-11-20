import type { Metadata, Viewport } from "next";
import "@fontsource-variable/manrope";
import "@fontsource-variable/inter";
import "./globals.css";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { SmoothScroll } from "@/components/layout/smooth-scroll";
import { company } from "@/content/company";
import { siteUrl } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "NexGen Sports Infra | Sports Flooring, Turf, Tracks & Court Construction",
    template: "%s | NexGen Sports Infra",
  },
  description:
    "NexGen Sports Infra Pvt. Ltd. designs, supplies and installs sports turf, acrylic courts, EPDM playgrounds, athletic tracks, wooden and vinyl indoor floors and rubber gym flooring.",
  applicationName: company.name,
  keywords: ["sports flooring", "synthetic turf", "acrylic sports court", "EPDM flooring", "athletic track", "running track", "wooden sports flooring", "vinyl sports flooring", "rubber gym flooring", "Hyderabad"],
  authors: [{ name: company.legalName }],
  icons: { icon: "/brand/nexgen-logo.png" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0e1518",
  width: "device-width",
  initialScale: 1,
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: company.name,
  legalName: company.legalName,
  url: siteUrl,
  logo: `${siteUrl}/brand/nexgen-logo.png`,
  description: company.tagline,
  email: company.email,
  telephone: `+${company.phoneE164}`,
  address: {
    "@type": "PostalAddress",
    streetAddress: `${company.address.line1}, ${company.address.line2}`,
    addressLocality: "Hyderabad",
    addressRegion: "Telangana",
    postalCode: "500081",
    addressCountry: "IN",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }} />
        <SmoothScroll />
        <SiteHeader />
        <main id="main" tabIndex={-1} className="min-h-screen overflow-x-clip">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
