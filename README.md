# NexGen Sports Infra — Website

A fully static website. `npm run build` writes plain HTML, CSS, JS and images to `out/`, and that folder can be hosted anywhere (Vercel, Netlify, S3, cPanel, nginx). No Node server, database, backend or CMS is needed.

**Stack:** Next.js 15 (App Router, `output: "export"`) · TypeScript · Tailwind CSS v4 · Motion · GSAP + ScrollTrigger · Lenis · Lucide React · React Hook Form + Zod · EmailJS (optional)

## Run locally

```bash
npm install
npm run dev            # development server at http://localhost:3000

npm run build          # static export into ./out
npm run preview        # serve ./out at http://localhost:4173 (plain static server)
```

## Deploy

- **Vercel:** import the repo. `vercel.json` sets the security headers and image caching.
- **Any static host:** upload the contents of `out/`. Pages live at `/about/index.html`, and so on.

## Enquiry form (static-safe)

- Validated with Zod (`src/lib/enquiry-schema.ts`). It has country codes, a honeypot field and a minimum-fill-time check.
- **Without EmailJS keys (default):** after validation, the visitor gets "Send on WhatsApp" and "Send by email" buttons. These open WhatsApp (+91 91213 94606) or their email app with the enquiry pre-written. The site never claims a message was sent.
- **With EmailJS:** copy `.env.example` to `.env.local`, fill in the three `NEXT_PUBLIC_EMAILJS_*` values and rebuild. The template must accept: `from_name, organisation, reply_to, phone, project_location, facility_type, flooring_category, project_description`. "Enquiry received" appears only after EmailJS returns success. A failure shows an error.

## Editing content (no CMS)

| What | File |
| --- | --- |
| Company facts, phone, email, address, navigation | `src/content/company.ts` |
| 8 products: layers, benefits, performance, install steps, galleries | `src/content/products.ts` |
| 4 solution categories + padel court construction | `src/content/solutions.ts` |
| Insight articles | `src/content/insights.ts` |
| Departments and team profiles | `src/content/team.ts` |
| Projects (verified records only) | `src/content/projects.ts` |
| Homepage hero / CTA photo | `src/content/site-media.ts` |

After adding images to `public/images/`, regenerate `src/content/image-sizes.ts`, which page heroes use to pick full-bleed or framed layouts. Any photo 1800 px or wider is shown full-bleed automatically.

Adding a project or team member means adding one object. Its pages, sitemap entries and filters appear on the next build.

## Content sources and open items for NexGen

All product text, layer builds, colours, thicknesses and installation steps come from `Nexgen Broucher.pdf` (page text, diagram labels and the installation sheets on pp.10–11). Each product's `source` field records where.

Needed from NexGen:
1. **High-resolution photography.** Brochure photos are 300–650 px wide originally. They are resampled 2× and shown in framed heroes, but originals would let heroes run full-bleed.
2. **Homepage hero photo** (a 1920 px+ stadium or pitch shot). Until then the hero uses the built-in pitch-line illustration.
3. **Photos for hockey, volleyball, squash, multi-purpose courts and indoor basketball.** These tiles currently show labelled court-layout illustrations.
4. **Verified projects** (title, location, category, sport, status, photos). The Projects page shows a holding message until one is added.
5. **Approved team profiles.** The profile grid is hidden until `teamMembers` has entries. Departments are shown now.
6. **Client/partner logos and social media URLs.** These are hidden until supplied (the brochure shows Facebook, Instagram, LinkedIn and YouTube icons without links).
7. **Wooden floor specification.** The brochure text says hard maple on a plywood/batten layer with rubber pads. Its diagram says 20 mm bamboo, 45 mm LVL sleepers and 10 mm EVA pads. The site uses the text version and publishes no thicknesses for wood.
8. **Exact colour values** for the acrylic and EPDM swatches. The brochure gives colour names only, so on-screen swatches are approximations.
9. **Legal review** of the Privacy Policy and Terms (both are general drafts).

## SEO setup

All SEO additions are invisible and work in the static export. No search ranking is guaranteed.

- `NEXT_PUBLIC_SITE_URL`: production canonical origin, currently `https://nexgensports.in`. Set it before building; use the same preferred HTTPS host consistently.
- `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`: optional Search Console HTML-tag token (the `content` value only). Blank means no verification tag.
- `NEXT_PUBLIC_GA_MEASUREMENT_ID`: optional GA4 web-stream ID such as `G-XXXXXXXXXX`. Blank means no Analytics scripts or requests. Analytics loads with `next/script` after the page becomes interactive. Enable enhanced measurement > Page views > browser-history changes in GA4 for Next.js client navigation; do not add a second manual page-view tracker. Verify one event per navigation in DebugView.
- All `NEXT_PUBLIC_*` values are public build-time settings. Set them for the Production environment in Vercel, then rebuild/redeploy. This work does not configure any external account or deploy the site.

After deployment:
1. In [Google Search Console](https://search.google.com/search-console/), add a Domain property and verify the DNS TXT record, or add the exact HTTPS URL-prefix property and use the HTML-tag token above.
2. Submit `https://nexgensports.in/sitemap.xml` under Sitemaps. Use URL Inspection on the homepage, key products and solutions; request indexing after checking the live canonical and indexability.
3. Check `/robots.txt`, `/sitemap.xml`, `/llms.txt`, social previews and [Google's Rich Results Test](https://search.google.com/test/rich-results). Product data intentionally has no prices, offers or ratings, so product-rich-result eligibility is not promised. Article dates are omitted because none are verified.
4. Create/verify the real Google Business Profile with the existing company name, contact details, address and accurate service areas. Keep those details consistent in relevant directory listings. Add genuine installation photographs, verified project records and real customer reviews; never fabricate them. These are manual business tasks, not changes made by this setup.
5. Measure search impressions/clicks in Search Console and Analytics if enabled. `llms.txt` is a descriptive resource, not a Google ranking directive.

`src/lib/schema.ts` supplies LocalBusiness, WebSite, Product, Service, Article and route-based BreadcrumbList data. `src/lib/json-ld.tsx` emits script tags only. No FAQ, review or rating schema is added. `/projects/_none/` is the existing empty-project static-export sentinel: it renders the not-found view, is noindex and is excluded from the sitemap. Serve unknown URLs with an actual 404 status using the exported `404.html`.

The sitemap's `CONTENT_LAST_MODIFIED` constant in `src/app/sitemap.ts` is fixed to the content revision date; update it when published content changes, not on every build. Robots and sitemap paths retain their existing URLs. Icons are padded derivatives of the unchanged logo.

Verification: run `npm run typecheck`, then `npm run build`. Inspect exported HTML for JSON-LD, canonical, Open Graph, Twitter and robots tags. Development uses `.next-dev` and production uses `.next`, so their caches are isolated. Run only one development server; use `npm run preview` for production navigation measurements. Heading, image-size and linking audit findings are reported separately; existing images, visible content and components remain unchanged.

References: [LocalBusiness data](https://developers.google.com/search/docs/appearance/structured-data/local-business), [GA4 browser-history measurement](https://developers.google.com/analytics/devguides/collection/ga4/single-page-applications).

## Responsive HD photos

Large PNG photographs now have lossless WebP variants at responsive widths. `Photo` selects a suitable width for the display and device pixel ratio, with responsive priority preloading for heroes. Original HD uploads and full-image viewers remain unchanged. The `predev` and `prebuild` scripts automatically refresh changed large PNGs (unchanged derivatives are reused). After replacing a PNG during an already-running dev session, run `node scripts/optimize-photos.mjs`. Commit the generated `public/images/responsive/` files plus `src/lib/photo-variants.ts`. Content-hashed filenames avoid stale immutable caches. No runtime image server is required.
