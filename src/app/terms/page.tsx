import type { Metadata } from "next";
import { company } from "@/content/company";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({ title: "Terms and Conditions", description: "Terms for using the NexGen Sports Infra website, including how product information, images and quotations should be read.", path: "/terms" });

export default function TermsPage() {
  return (
    <article className="bg-paper pb-28 pt-40 md:pt-48">
      <div className="mx-auto max-w-[760px] space-y-8 px-5 leading-relaxed text-ink/85 md:px-0">
        <h1 className="font-display text-4xl font-bold text-charcoal md:text-5xl">Terms and Conditions</h1>
        <section><h2 className="font-display text-xl font-bold text-charcoal">Information on this website</h2><p className="mt-3">Product descriptions are based on NexGen&apos;s company brochure. Layer builds, sports applications and features are indicative. The final specification for any facility is confirmed in writing after a site survey.</p></section>
        <section><h2 className="font-display text-xl font-bold text-charcoal">Images</h2><p className="mt-3">Photographs on this website come from NexGen&apos;s company brochure. Court layouts marked &ldquo;Layout&rdquo; are illustrations. Diagrams show typical layer builds and are not construction drawings.</p></section>
        <section><h2 className="font-display text-xl font-bold text-charcoal">Quotations</h2><p className="mt-3">An enquiry does not create a contract. Quotations are issued separately by NexGen and are subject to the agreed scope of work.</p></section>
        <section><h2 className="font-display text-xl font-bold text-charcoal">Contact</h2><p className="mt-3">Questions about these terms: {company.email}.</p></section>
      </div>
    </article>
  );
}
