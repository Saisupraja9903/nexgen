import { JsonLd } from "@/lib/json-ld";
import { breadcrumbSchema } from "@/lib/schema";
import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({ title: "Privacy Policy", description: "How NexGen Sports Infra handles the personal information you share through this website.", path: "/privacy-policy" });

export default function PrivacyPage() {
  return (
    <article className="bg-paper pb-20 pt-32 md:pb-28 md:pt-48">
      <JsonLd data={breadcrumbSchema("/privacy-policy")} />
      <div className="mx-auto max-w-[808px] space-y-8 px-5 leading-relaxed text-ink/85 sm:px-6 [&_a]:break-words [&_a]:font-semibold [&_a]:text-brand-green [&_a]:underline [&_a]:underline-offset-4">
        <header className="space-y-3">
          <h1 className="font-display text-4xl font-bold text-charcoal md:text-5xl">Privacy Policy</h1>
          <p className="font-semibold text-charcoal">Nex Gen Sports Infra Pvt. Ltd.</p>
          <p className="text-sm text-muted"><strong>Last Updated:</strong> <time dateTime="2026-11-23">November 23, 2026</time></p>
        </header>

        <section className="space-y-4 border-t border-line pt-7">
          <h2 className="font-display text-xl font-bold text-charcoal sm:text-2xl">1. Introduction</h2>
          <p>Nex Gen Sports Infra Pvt. Ltd. (&quot;Nex Gen Sports Infra&quot;, &quot;we&quot;, &quot;our&quot;, or &quot;us&quot;) respects your privacy and is committed to protecting the personal information you share with us through our website.</p>
          <p>We provide sports infrastructure solutions, including sports turf, athletic tracks, sports flooring, playground flooring, gym flooring, court construction, installation, and related services.</p>
          <p>This Privacy Policy explains what information we may collect, how we use it, how we protect it, and the choices available to you when you visit our website, contact us, request a quotation, or enquire about our products and services.</p>
        </section>

        <section className="space-y-4 border-t border-line pt-7">
          <h2 className="font-display text-xl font-bold text-charcoal sm:text-2xl">2. Information We Collect</h2>
          <p>We may collect the following categories of information:</p>
          <h3 className="font-display text-base font-semibold text-charcoal sm:text-lg">A. Personal Information You Provide</h3>
          <p>When you contact us, request a quotation, submit an enquiry, or communicate with our team, you may provide:</p>
          <ul className="list-disc space-y-1.5 pl-5">
            <li>Name</li>
            <li>Phone number</li>
            <li>Email address</li>
            <li>Company, organisation, school, institution, or business name</li>
            <li>Project location or address</li>
            <li>Project requirements and specifications</li>
            <li>Preferred sports flooring or infrastructure solutions</li>
            <li>Any information contained in your message or enquiry</li>
          </ul>
          <h3 className="font-display text-base font-semibold text-charcoal sm:text-lg">B. Project and Business Information</h3>
          <p>To understand and respond to your requirements, we may collect information relating to:</p>
          <ul className="list-disc space-y-1.5 pl-5">
            <li>Sports facility or construction project details</li>
            <li>Site dimensions and project location</li>
            <li>Surface and flooring requirements</li>
            <li>Budget estimates, where voluntarily provided</li>
            <li>Project timelines</li>
            <li>Drawings, photographs, documents, or specifications shared with us</li>
          </ul>
          <h3 className="font-display text-base font-semibold text-charcoal sm:text-lg">C. Technical Information</h3>
          <p>When you visit our website, certain technical information may be collected automatically, depending on the website technologies used, including:</p>
          <ul className="list-disc space-y-1.5 pl-5">
            <li>IP address</li>
            <li>Browser type and version</li>
            <li>Device type</li>
            <li>Operating system</li>
            <li>Pages visited</li>
            <li>Date and time of visits</li>
            <li>Referring website</li>
            <li>Website interaction and usage information</li>
          </ul>
          <p>This information may be collected through server logs, cookies, analytics tools, or similar technologies.</p>
        </section>

        <section className="space-y-4 border-t border-line pt-7">
          <h2 className="font-display text-xl font-bold text-charcoal sm:text-2xl">3. How We Use Your Information</h2>
          <p>We use the information collected for legitimate business and website-related purposes, including:</p>
          <ul className="list-disc space-y-1.5 pl-5">
            <li>Responding to enquiries and requests for quotations</li>
            <li>Understanding your sports infrastructure or flooring requirements</li>
            <li>Providing information about our products, services, and installation solutions</li>
            <li>Preparing project proposals, estimates, and specifications</li>
            <li>Communicating with customers, prospective customers, vendors, and business partners</li>
            <li>Coordinating site inspections, consultations, and project discussions</li>
            <li>Improving our website, services, and customer experience</li>
            <li>Maintaining website security and preventing misuse</li>
            <li>Maintaining business records and complying with applicable legal obligations</li>
            <li>Sending relevant business communications, where permitted</li>
          </ul>
          <p>We do not use your personal information for purposes unrelated to the reason it was collected without an appropriate lawful basis.</p>
        </section>

        <section className="space-y-4 border-t border-line pt-7">
          <h2 className="font-display text-xl font-bold text-charcoal sm:text-2xl">4. Cookies and Similar Technologies</h2>
          <p>Our website may use cookies and similar technologies to support website functionality, understand visitor activity, improve performance, and maintain security.</p>
          <p>Cookies may include:</p>
          <ul className="list-disc space-y-1.5 pl-5">
            <li>Essential cookies required for website operation</li>
            <li>Preference cookies used to remember certain settings</li>
            <li>Analytics cookies used to understand website traffic and usage, if analytics tools are enabled</li>
          </ul>
          <p>You may be able to control cookies through your browser settings. Disabling certain cookies may affect website functionality.</p>
          <p>Where required by applicable law, we will obtain consent before using non-essential cookies or similar technologies.</p>
        </section>

        <section className="space-y-4 border-t border-line pt-7">
          <h2 className="font-display text-xl font-bold text-charcoal sm:text-2xl">5. Sharing and Disclosure of Information</h2>
          <p>We do not sell your personal information.</p>
          <p>We may share information, where necessary, with:</p>
          <ul className="list-disc space-y-1.5 pl-5">
            <li>Website hosting and infrastructure providers</li>
            <li>Website maintenance and technology service providers</li>
            <li>Communication and email service providers</li>
            <li>Analytics or website performance providers, if used</li>
            <li>Contractors, installation partners, consultants, or project personnel where necessary to respond to or execute your project</li>
            <li>Professional advisers</li>
            <li>Government authorities, regulators, courts, or law enforcement agencies where required by law</li>
            <li>Other parties where disclosure is necessary to protect our legal rights, website security, or prevent fraud or misuse</li>
          </ul>
          <p>Where appropriate, we take reasonable steps to ensure that service providers process information securely and only for relevant purposes.</p>
        </section>

        <section className="space-y-4 border-t border-line pt-7">
          <h2 className="font-display text-xl font-bold text-charcoal sm:text-2xl">6. Data Security</h2>
          <p>We take reasonable technical, administrative, and organisational measures to protect personal information against unauthorised access, disclosure, alteration, loss, misuse, or destruction.</p>
          <p>However, no website, internet transmission, electronic storage system, or communication method can be guaranteed to be completely secure. We cannot guarantee absolute security of information transmitted through the internet.</p>
        </section>

        <section className="space-y-4 border-t border-line pt-7">
          <h2 className="font-display text-xl font-bold text-charcoal sm:text-2xl">7. Data Retention</h2>
          <p>We retain personal information only for as long as reasonably necessary for the purposes described in this Privacy Policy, including responding to enquiries, maintaining business records, managing projects, resolving disputes, complying with legal requirements, and protecting our legitimate business interests.</p>
          <p>When information is no longer required, we may securely delete, anonymise, or otherwise dispose of it, subject to applicable legal obligations.</p>
        </section>

        <section className="space-y-4 border-t border-line pt-7">
          <h2 className="font-display text-xl font-bold text-charcoal sm:text-2xl">8. Your Privacy Rights</h2>
          <p>Subject to applicable laws, you may have rights regarding your personal information, including:</p>
          <ul className="list-disc space-y-1.5 pl-5">
            <li>Requesting information about personal data processed by us</li>
            <li>Requesting correction or updating of inaccurate information</li>
            <li>Requesting deletion of personal information where legally applicable</li>
            <li>Withdrawing consent where processing is based on consent</li>
            <li>Raising a grievance or privacy-related concern</li>
            <li>Exercising other rights available under applicable data protection laws</li>
          </ul>
          <p>Requests may be submitted using the contact details provided in this Privacy Policy.</p>
          <p>We may need to verify your identity before responding to certain requests.</p>
        </section>

        <section className="space-y-4 border-t border-line pt-7">
          <h2 className="font-display text-xl font-bold text-charcoal sm:text-2xl">9. Children&apos;s Privacy</h2>
          <p>Our website and services are primarily intended for businesses, schools, institutions, sports facilities, organisations, and adults seeking sports infrastructure solutions.</p>
          <p>We do not knowingly collect personal information from children through our website for purposes unrelated to our business. If you believe a child has submitted personal information to us without appropriate authorisation, please contact us so that we can review and take appropriate action.</p>
        </section>

        <section className="space-y-4 border-t border-line pt-7">
          <h2 className="font-display text-xl font-bold text-charcoal sm:text-2xl">10. Third-Party Websites</h2>
          <p>Our website may contain links to third-party websites, social media platforms, or external services.</p>
          <p>We are not responsible for the privacy practices, content, security, or policies of third-party websites. Your use of those websites is subject to their respective terms and privacy policies.</p>
          <p>We encourage you to review the privacy policies of external websites before sharing personal information.</p>
        </section>

        <section className="space-y-4 border-t border-line pt-7">
          <h2 className="font-display text-xl font-bold text-charcoal sm:text-2xl">11. Changes to This Privacy Policy</h2>
          <p>We may update this Privacy Policy from time to time to reflect changes in our business, website functionality, technology, applicable laws, or privacy practices.</p>
          <p>Any updated version will be published on this page with a revised &quot;Last Updated&quot; date.</p>
          <p>Your continued use of our website after an updated policy is published constitutes use of the website subject to the revised policy, to the extent permitted by applicable law.</p>
        </section>

        <section className="space-y-4 border-t border-line pt-7">
          <h2 className="font-display text-xl font-bold text-charcoal sm:text-2xl">12. Contact Us</h2>
          <p>If you have questions, concerns, requests, or complaints relating to this Privacy Policy or the handling of your personal information, you may contact us:</p>
          <p><strong>Nex Gen Sports Infra Pvt. Ltd.</strong></p>
          <p>Address: H No: 4-59P, 60 &amp; 61, Palkala&apos;s Residency, 4th Floor, Road No. 24, Survey of India Colony, Ayyappa Society, Madhapur, Hyderabad, Telangana – 500081, India.</p>
          <p>Phone: <a href="tel:+919121394606">+91-9121394606</a></p>
          <p>Email: <a href="mailto:info@nexgensports.in">info@nexgensports.in</a></p>
          <p>We will review and respond to privacy-related requests within a reasonable time and in accordance with applicable law.</p>
        </section>
      </div>
    </article>
  );
}
