import { JsonLd } from "@/lib/json-ld";
import { breadcrumbSchema } from "@/lib/schema";
import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({ title: "Terms and Conditions", description: "Terms for using the NexGen Sports Infra website, including how product information, images and quotations should be read.", path: "/terms" });

export default function TermsPage() {
  return (
    <article className="bg-paper pb-20 pt-32 md:pb-28 md:pt-48">
      <JsonLd data={breadcrumbSchema("/terms")} />
      <div className="mx-auto max-w-[808px] space-y-8 px-5 leading-relaxed text-ink/85 sm:px-6 [&_a]:break-words [&_a]:font-semibold [&_a]:text-brand-green [&_a]:underline [&_a]:underline-offset-4">
        <header className="space-y-3">
          <h1 className="font-display text-4xl font-bold text-charcoal md:text-5xl">Terms and Conditions</h1>
          <p className="font-semibold text-charcoal">Nex Gen Sports Infra Pvt. Ltd.</p>
          <p className="text-sm text-muted"><strong>Last Updated:</strong> <time dateTime="2026-11-23">November 23, 2026</time></p>
        </header>

        <section className="space-y-4 border-t border-line pt-7">
          <h2 className="font-display text-xl font-bold text-charcoal sm:text-2xl">1. Acceptance of Terms</h2>
          <p>Welcome to the website of Nex Gen Sports Infra Pvt. Ltd. (&quot;Nex Gen Sports Infra&quot;, &quot;we&quot;, &quot;our&quot;, or &quot;us&quot;).</p>
          <p>These Terms and Conditions govern your access to and use of our website, its content, product information, service descriptions, enquiry facilities, and related website features.</p>
          <p>By accessing or using this website, you agree to these Terms and Conditions. If you do not agree, please discontinue using the website.</p>
        </section>

        <section className="space-y-4 border-t border-line pt-7">
          <h2 className="font-display text-xl font-bold text-charcoal sm:text-2xl">2. About Our Business</h2>
          <p>Nex Gen Sports Infra Pvt. Ltd. provides sports infrastructure products, flooring systems, construction solutions, and related installation services.</p>
          <p>Our offerings may include:</p>
          <ul className="list-disc space-y-1.5 pl-5">
            <li>Artificial sports turf and synthetic grass</li>
            <li>FIFA-style sports turf systems</li>
            <li>Hockey and cricket turf systems</li>
            <li>Acrylic sports flooring</li>
            <li>EPDM rubber flooring</li>
            <li>Athletic tracks and running track systems</li>
            <li>Spray-coat track systems</li>
            <li>Full PUR and sandwich track systems</li>
            <li>Turf and shock pad systems</li>
            <li>Vinyl sports flooring</li>
            <li>Wooden sports flooring</li>
            <li>Rubber gym flooring</li>
            <li>Sports courts and playground solutions</li>
            <li>Sports infrastructure construction, installation, and related services</li>
          </ul>
          <p>The availability of a particular product, system, service, specification, colour, or installation option may vary depending on project requirements and our confirmation.</p>
        </section>

        <section className="space-y-4 border-t border-line pt-7">
          <h2 className="font-display text-xl font-bold text-charcoal sm:text-2xl">3. Website Information</h2>
          <p>The content on this website is provided for general informational and business enquiry purposes.</p>
          <p>Product descriptions, technical specifications, images, diagrams, colours, installation illustrations, dimensions, materials, performance information, and other content are intended to provide an overview of our solutions.</p>
          <p>Actual products and completed installations may vary depending on:</p>
          <ul className="list-disc space-y-1.5 pl-5">
            <li>Site conditions</li>
            <li>Project specifications</li>
            <li>Design requirements</li>
            <li>Material availability</li>
            <li>Installation methods</li>
            <li>Environmental conditions</li>
            <li>Customer requirements</li>
            <li>Final quotation and agreement</li>
          </ul>
          <p>We make reasonable efforts to keep website information accurate and current. However, we do not guarantee that every website description, specification, image, or item of information is complete, current, or error-free.</p>
        </section>

        <section className="space-y-4 border-t border-line pt-7">
          <h2 className="font-display text-xl font-bold text-charcoal sm:text-2xl">4. Enquiries and Quotations</h2>
          <p>Submitting an enquiry through our website, email, telephone, or other communication channels does not constitute a confirmed order, contract, or commitment by either party.</p>
          <p>Any quotation, estimate, proposal, or project offer provided by us is subject to its stated terms, validity period, specifications, pricing, scope, and conditions.</p>
          <p>A project or order will be considered confirmed only when the applicable commercial terms and project requirements have been accepted and confirmed by the authorised parties through an appropriate written agreement, purchase order, quotation acceptance, or other agreed confirmation.</p>
        </section>

        <section className="space-y-4 border-t border-line pt-7">
          <h2 className="font-display text-xl font-bold text-charcoal sm:text-2xl">5. Product Specifications and Performance</h2>
          <p>Sports flooring, turf, tracks, playground surfaces, and infrastructure systems may differ according to the selected system, thickness, materials, sub-base, installation method, and intended use.</p>
          <p>Information regarding shock absorption, durability, weather resistance, UV resistance, traction, drainage, cushioning, playing comfort, maintenance, and performance is provided as general product information.</p>
          <p>Actual performance may depend on factors including:</p>
          <ul className="list-disc space-y-1.5 pl-5">
            <li>Installation quality</li>
            <li>Ground and sub-base preparation</li>
            <li>Drainage</li>
            <li>Weather and environmental exposure</li>
            <li>Usage intensity</li>
            <li>Maintenance practices</li>
            <li>Product specifications</li>
            <li>Site-specific conditions</li>
          </ul>
          <p>Customers should confirm the final technical specifications, product suitability, installation requirements, and project scope before entering into a contract.</p>
        </section>

        <section className="space-y-4 border-t border-line pt-7">
          <h2 className="font-display text-xl font-bold text-charcoal sm:text-2xl">6. Installation and Site Conditions</h2>
          <p>Where installation, construction, or site-related services are provided, the project scope and responsibilities will be determined by the applicable quotation, proposal, contract, or written agreement.</p>
          <p>Customers may be required to provide accurate project information and reasonable access to the installation site.</p>
          <p>Site preparation, excavation, drainage, levelling, base construction, electrical works, fencing, civil works, transportation, removal of existing materials, and other activities will be included only where specifically agreed in the project scope.</p>
          <p>Additional work arising from unforeseen site conditions or changes to the original requirements may require additional charges, revised timelines, and written approval.</p>
        </section>

        <section className="space-y-4 border-t border-line pt-7">
          <h2 className="font-display text-xl font-bold text-charcoal sm:text-2xl">7. Pricing and Payment</h2>
          <p>Prices, estimates, project costs, taxes, transportation, installation charges, payment schedules, and other commercial terms will be communicated separately through quotations, proposals, invoices, or written agreements.</p>
          <p>Unless expressly stated otherwise in a written agreement:</p>
          <ul className="list-disc space-y-1.5 pl-5">
            <li>Website content does not constitute a binding price offer.</li>
            <li>Prices may change depending on specifications, quantities, site conditions, material costs, and project requirements.</li>
            <li>Applicable taxes and charges may be additional.</li>
            <li>Payment terms will be governed by the applicable quotation, invoice, or agreement.</li>
          </ul>
        </section>

        <section className="space-y-4 border-t border-line pt-7">
          <h2 className="font-display text-xl font-bold text-charcoal sm:text-2xl">8. Changes and Cancellation</h2>
          <p>Any changes to project specifications, materials, design, dimensions, scope of work, installation schedule, or other agreed requirements must be mutually agreed upon.</p>
          <p>Cancellation, refund, rescheduling, termination, and payment obligations for a confirmed project will be governed by the applicable written agreement, quotation, purchase order, or contract.</p>
          <p>Nothing in these website Terms and Conditions replaces specific cancellation, payment, warranty, or project terms agreed in writing between the parties.</p>
        </section>

        <section className="space-y-4 border-t border-line pt-7">
          <h2 className="font-display text-xl font-bold text-charcoal sm:text-2xl">9. Warranty and Maintenance</h2>
          <p>Any product warranty, workmanship warranty, installation warranty, maintenance commitment, or performance guarantee will apply only if expressly provided in the relevant quotation, warranty document, or written agreement.</p>
          <p>Warranty coverage, duration, exclusions, maintenance requirements, and claim procedures will be determined by the applicable warranty terms.</p>
          <p>Proper maintenance and use in accordance with the recommended guidelines may be necessary to preserve product performance and service life.</p>
        </section>

        <section className="space-y-4 border-t border-line pt-7">
          <h2 className="font-display text-xl font-bold text-charcoal sm:text-2xl">10. Website Use</h2>
          <p>You agree to use our website lawfully and responsibly.</p>
          <p>You must not:</p>
          <ul className="list-disc space-y-1.5 pl-5">
            <li>Use the website for unlawful, fraudulent, or harmful activities</li>
            <li>Attempt to gain unauthorised access to our website, servers, systems, or data</li>
            <li>Interfere with website security, functionality, or operation</li>
            <li>Introduce malware, viruses, malicious code, or harmful technologies</li>
            <li>Copy, scrape, extract, or misuse website content through automated means without permission, except where permitted by applicable law</li>
            <li>Misrepresent your identity or submit misleading information through enquiry forms</li>
            <li>Use our website or content in a manner that infringes intellectual property rights or applicable laws</li>
          </ul>
          <p>We reserve the right to restrict or suspend access where necessary to protect our website, business, users, or legal interests.</p>
        </section>

        <section className="space-y-4 border-t border-line pt-7">
          <h2 className="font-display text-xl font-bold text-charcoal sm:text-2xl">11. Intellectual Property</h2>
          <p>All website content, including but not limited to:</p>
          <ul className="list-disc space-y-1.5 pl-5">
            <li>Text and descriptions</li>
            <li>Company branding and logos</li>
            <li>Photographs and images</li>
            <li>Graphics and illustrations</li>
            <li>Product diagrams</li>
            <li>Brochure content</li>
            <li>Design elements</li>
            <li>Layouts</li>
            <li>Videos</li>
            <li>Other materials</li>
          </ul>
          <p>is owned by Nex Gen Sports Infra Pvt. Ltd., its licensors, or respective rights holders, unless otherwise stated.</p>
          <p>You may view and use website content for personal, informational, or legitimate business enquiry purposes.</p>
          <p>You may not reproduce, distribute, publish, modify, commercially exploit, republish, or use our intellectual property without prior written permission, except where permitted by applicable law.</p>
        </section>

        <section className="space-y-4 border-t border-line pt-7">
          <h2 className="font-display text-xl font-bold text-charcoal sm:text-2xl">12. Third-Party Links</h2>
          <p>Our website may contain links to third-party websites or services for convenience or informational purposes.</p>
          <p>We do not control and are not responsible for the availability, content, accuracy, security, policies, or practices of third-party websites.</p>
          <p>Accessing third-party websites is at your own discretion and subject to their terms and policies.</p>
        </section>

        <section className="space-y-4 border-t border-line pt-7">
          <h2 className="font-display text-xl font-bold text-charcoal sm:text-2xl">13. Limitation of Liability</h2>
          <p>To the maximum extent permitted by applicable law, Nex Gen Sports Infra Pvt. Ltd. shall not be liable for losses arising from:</p>
          <ul className="list-disc space-y-1.5 pl-5">
            <li>Reliance on general website information without confirming project-specific specifications</li>
            <li>Temporary website unavailability, errors, interruptions, or technical issues</li>
            <li>Unauthorised access or security incidents beyond reasonable control</li>
            <li>Third-party website content or services</li>
            <li>Improper use, maintenance, or installation of products contrary to agreed specifications or recommendations</li>
            <li>Decisions made solely based on general website content rather than a confirmed proposal or written agreement</li>
          </ul>
          <p>Nothing in these Terms and Conditions excludes or limits liability that cannot legally be excluded or limited under applicable law.</p>
        </section>

        <section className="space-y-4 border-t border-line pt-7">
          <h2 className="font-display text-xl font-bold text-charcoal sm:text-2xl">14. Indemnity</h2>
          <p>To the extent permitted by applicable law, you agree to be responsible for losses, claims, damages, liabilities, or expenses arising from your unlawful use of the website, your violation of these Terms and Conditions, or your infringement of the rights of another party.</p>
        </section>

        <section className="space-y-4 border-t border-line pt-7">
          <h2 className="font-display text-xl font-bold text-charcoal sm:text-2xl">15. Privacy</h2>
          <p>Your use of our website is also governed by our Privacy Policy, which explains how we collect, use, store, and protect information submitted through our website or other communications.</p>
          <p>Our Privacy Policy forms part of your understanding of how you interact with our website.</p>
        </section>

        <section className="space-y-4 border-t border-line pt-7">
          <h2 className="font-display text-xl font-bold text-charcoal sm:text-2xl">16. Changes to These Terms</h2>
          <p>We may revise these Terms and Conditions from time to time to reflect changes in our business, website, products, services, or applicable laws.</p>
          <p>Updated terms will be published on this page with a revised &quot;Last Updated&quot; date.</p>
          <p>Your continued use of the website after the updated Terms are published constitutes acceptance of the revised terms, to the extent permitted by applicable law.</p>
        </section>

        <section className="space-y-4 border-t border-line pt-7">
          <h2 className="font-display text-xl font-bold text-charcoal sm:text-2xl">17. Governing Law and Jurisdiction</h2>
          <p>These Terms and Conditions shall be governed by the laws of India.</p>
          <p>Subject to applicable law, disputes arising out of or relating to the use of this website shall be subject to the jurisdiction of the competent courts in Hyderabad, Telangana, India.</p>
          <p>Project-specific disputes, contractual obligations, payment matters, warranties, and construction or installation matters may additionally be governed by the applicable written agreement between the parties.</p>
        </section>

        <section className="space-y-4 border-t border-line pt-7">
          <h2 className="font-display text-xl font-bold text-charcoal sm:text-2xl">18. Contact Information</h2>
          <p>For questions concerning these Terms and Conditions, website content, products, services, or business enquiries, please contact:</p>
          <p><strong>Nex Gen Sports Infra Pvt. Ltd.</strong></p>
          <p>Address: H No: 4-59P, 60 &amp; 61, Palkala&apos;s Residency, 4th Floor, Road No. 24, Survey of India Colony, Ayyappa Society, Madhapur, Hyderabad, Telangana – 500081, India.</p>
          <p>Phone: <a href="tel:+919121394606">+91-9121394606</a></p>
          <p>Email: <a href="mailto:info@nexgensports.in">info@nexgensports.in</a></p>
        </section>
      </div>
    </article>
  );
}
