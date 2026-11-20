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
