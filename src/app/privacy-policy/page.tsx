import type { Metadata } from "next";
import { company } from "@/content/company";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({ title: "Privacy Policy", description: "How NexGen Sports Infra handles the personal information you share through this website.", path: "/privacy-policy" });

export default function PrivacyPage() {
  return (
    <article className="bg-paper pb-28 pt-40 md:pt-48">
      <div className="mx-auto max-w-[760px] space-y-8 px-5 leading-relaxed text-ink/85 md:px-0">
        <h1 className="font-display text-4xl font-bold text-charcoal md:text-5xl">Privacy Policy</h1>
        <section><h2 className="font-display text-xl font-bold text-charcoal">What we collect</h2><p className="mt-3">When you send an enquiry, we receive the details you enter: your name, organisation, email address, phone number, project location, facility type, flooring category and project description.</p></section>
        <section><h2 className="font-display text-xl font-bold text-charcoal">How we use it</h2><p className="mt-3">We use these details only to respond to your enquiry and to discuss your project. We do not sell personal information.</p></section>
        <section><h2 className="font-display text-xl font-bold text-charcoal">Email delivery</h2><p className="mt-3">If the enquiry form is connected to an email service, your enquiry is passed to that service for delivery to NexGen. The service provider&apos;s own privacy terms apply to that delivery.</p></section>
        <section><h2 className="font-display text-xl font-bold text-charcoal">Your choices</h2><p className="mt-3">To ask for your details to be corrected or deleted, email {company.email}.</p></section>
      </div>
    </article>
  );
}
