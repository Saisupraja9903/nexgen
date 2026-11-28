import type { Metadata, Viewport } from "next";
import "@fontsource-variable/manrope";
import "@fontsource-variable/inter";
import "./globals.css";
import Script from "next/script";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { SmoothScroll } from "@/components/layout/smooth-scroll";
import { company } from "@/content/company";
import { buildMetadata, homeDescription, homeTitle, siteUrl } from "@/lib/seo";
import { JsonLd } from "@/lib/json-ld";
import { localBusinessSchema } from "@/lib/schema";

const defaults = buildMetadata({ title: homeTitle, description: homeDescription, path: "/" });
const googleVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim();
const gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: homeTitle,
    template: "%s | NexGen Sports Infra",
  },
  description: homeDescription,
  openGraph: defaults.openGraph,
  twitter: defaults.twitter,
  verification: googleVerification ? { google: googleVerification } : undefined,
  applicationName: company.name,
  keywords: ["sports flooring", "synthetic turf", "acrylic sports court", "EPDM flooring", "athletic track", "running track", "wooden sports flooring", "vinyl sports flooring", "rubber gym flooring", "Hyderabad"],
  authors: [{ name: company.legalName }],
  icons: {
    icon: [{ url: "/brand/favicon-32.png", sizes: "32x32", type: "image/png" }],
    apple: [{ url: "/brand/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0e1518",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN">
      <body>
        <JsonLd data={localBusinessSchema()} />
        {gaId && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`} strategy="afterInteractive" />
            <Script id="google-analytics" strategy="afterInteractive">{`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', ${JSON.stringify(gaId).replace(/</g, "\\u003c")});
            `}</Script>
          </>
        )}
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
