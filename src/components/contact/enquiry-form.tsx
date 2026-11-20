"use client";

import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertTriangle, CheckCircle2, Loader2, Mail, MessageCircle } from "lucide-react";
import { company, whatsappHref } from "@/content/company";
import { products } from "@/content/products";
import { countryCodes, enquirySchema, facilityTypes, flooringCategories, type EnquiryInput } from "@/lib/enquiry-schema";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/**
 * idle      – form shown
 * sending   – EmailJS request in flight
 * sent      – EmailJS confirmed delivery
 * handoff   – no email service configured: the validated enquiry is handed to
 *             WhatsApp or the visitor's email app instead (nothing is "sent" by the site)
 * error     – EmailJS failed, or the spam check tripped
 */
type Status = "idle" | "sending" | "sent" | "handoff" | "error";

const emailjsConfig = {
  serviceId: process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID ?? "",
  templateId: process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID ?? "",
  publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY ?? "",
};
export const emailjsConfigured = Boolean(emailjsConfig.serviceId && emailjsConfig.templateId && emailjsConfig.publicKey);

const MIN_FILL_MS = 2500;

const field =
  "w-full rounded-2xl border border-line bg-white px-4 py-3.5 text-[0.95rem] text-ink outline-none transition-colors placeholder:text-muted/70 focus:border-brand-green focus:ring-4 focus:ring-turf-soft aria-[invalid=true]:border-red-500";

function composeMessage(d: EnquiryInput) {
  return [
    "New project enquiry (nexgensports.in)",
    "",
    `Name: ${d.fullName}`,
    `Organisation: ${d.organisation || "Not provided"}`,
    `Email: ${d.email}`,
    `Phone: ${d.countryCode} ${d.phone}`,
    `Project location: ${d.projectLocation}`,
    `Facility: ${d.facilityType}`,
    `Flooring category: ${d.flooringCategory}`,
    "",
    "Project description:",
    d.projectDescription,
  ].join("\n");
}

export function EnquiryForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorText, setErrorText] = useState("");
  const [handoff, setHandoff] = useState<{ whatsapp: string; mailto: string } | null>(null);
  const startedAt = useRef(0);
  const statusRef = useRef<HTMLDivElement>(null);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<EnquiryInput>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      fullName: "",
      organisation: "",
      email: "",
      countryCode: "+91",
      phone: "",
      projectLocation: "",
      facilityType: facilityTypes[0],
      flooringCategory: flooringCategories[0],
      projectDescription: "",
      website: "",
      consent: false as unknown as true,
    },
  });

  // Pre-select the flooring category from ?product=<slug> (static-site safe: read on the client).
  useEffect(() => {
    startedAt.current = Date.now();
    const slug = new URLSearchParams(window.location.search).get("product");
    const match = products.find((p) => p.slug === slug);
    if (match) setValue("flooringCategory", match.name);
  }, [setValue]);

  useEffect(() => {
    if (status !== "idle" && status !== "sending") statusRef.current?.focus();
  }, [status]);

  const onSubmit = async (data: EnquiryInput) => {
    if (Date.now() - startedAt.current < MIN_FILL_MS) {
      setErrorText("That was very quick. Please check your details and press Send again.");
      setStatus("error");
      startedAt.current = 0;
      return;
    }

    if (!emailjsConfigured) {
      const body = composeMessage(data);
      setHandoff({
        whatsapp: whatsappHref(body),
        mailto: `mailto:${company.email}?subject=${encodeURIComponent(`Project enquiry: ${data.flooringCategory} – ${data.projectLocation}`)}&body=${encodeURIComponent(body)}`,
      });
      setStatus("handoff");
      return;
    }

    setStatus("sending");
    try {
      const emailjs = await import("@emailjs/browser");
      await emailjs.send(
        emailjsConfig.serviceId,
        emailjsConfig.templateId,
        {
          from_name: data.fullName,
          organisation: data.organisation || "Not provided",
          reply_to: data.email,
          phone: `${data.countryCode} ${data.phone}`,
          project_location: data.projectLocation,
          facility_type: data.facilityType,
          flooring_category: data.flooringCategory,
          project_description: data.projectDescription,
        },
        { publicKey: emailjsConfig.publicKey },
      );
      setStatus("sent");
      reset();
    } catch {
      setErrorText(`Your enquiry could not be sent. Please try again, or contact us directly at ${company.email}.`);
      setStatus("error");
    }
  };

  if (status === "sent") {
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className="flex flex-col items-start gap-4 rounded-[2rem] border border-brand-green/30 bg-turf-soft/40 p-10 outline-none">
        <CheckCircle2 className="size-10 text-brand-green" aria-hidden="true" />
        <h3 className="font-display text-2xl font-bold text-charcoal">Enquiry received</h3>
        <p className="max-w-md text-muted">Thank you. Our team will review your project details and reply to the email address you gave.</p>
        <Button variant="dark" size="sm" onClick={() => setStatus("idle")}>Send another enquiry</Button>
      </div>
    );
  }

  if (status === "handoff" && handoff) {
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className="rounded-[2rem] border border-line bg-paper p-8 outline-none md:p-10">
        <h3 className="font-display text-2xl font-bold text-charcoal">One last step: send your enquiry</h3>
        <p className="mt-3 max-w-xl text-muted">
          Your details are complete. Choose how to send them. We have written the message for you, so just press send in the app that opens. Nothing has been sent yet.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <a href={handoff.whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex h-14 items-center gap-2 rounded-full bg-brand-green px-8 font-display font-semibold text-white hover:bg-[#25601f]">
            <MessageCircle className="size-5" aria-hidden="true" /> Send on WhatsApp
          </a>
          <a href={handoff.mailto} className="inline-flex h-14 items-center gap-2 rounded-full bg-charcoal px-8 font-display font-semibold text-white hover:bg-brand-slate-deep">
            <Mail className="size-5" aria-hidden="true" /> Send by email
          </a>
        </div>
        <button type="button" onClick={() => setStatus("idle")} className="mt-6 text-sm font-semibold text-brand-slate underline-offset-4 hover:underline">
          Edit my details
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="relative space-y-6">
      {status === "error" && (
        <div ref={statusRef} tabIndex={-1} role="alert" className="flex gap-3 rounded-2xl border border-red-300 bg-red-50 p-4 text-sm text-red-900 outline-none">
          <AlertTriangle className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
          <p>{errorText}</p>
        </div>
      )}

      <div className="grid gap-6 md:grid-cols-2">
        <Field id="fullName" label="Full name" error={errors.fullName?.message} required>
          <input id="fullName" className={field} autoComplete="name" aria-invalid={!!errors.fullName} aria-describedby={errors.fullName ? "fullName-error" : undefined} {...register("fullName")} />
        </Field>
        <Field id="organisation" label="Company / organisation" error={errors.organisation?.message}>
          <input id="organisation" className={field} autoComplete="organization" aria-invalid={!!errors.organisation} {...register("organisation")} />
        </Field>
        <Field id="email" label="Email address" error={errors.email?.message} required>
          <input id="email" type="email" className={field} autoComplete="email" aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-error" : undefined} {...register("email")} />
        </Field>
        <Field id="phone" label="Phone number" error={errors.phone?.message} required>
          <div className="grid grid-cols-[8.5rem_1fr] gap-3">
            <select className={field} aria-label="Country code" autoComplete="tel-country-code" {...register("countryCode")}>
              {countryCodes.map((c) => (
                <option key={c.code} value={c.code}>{c.label}</option>
              ))}
            </select>
            <input id="phone" type="tel" inputMode="tel" className={field} autoComplete="tel-national" aria-invalid={!!errors.phone} aria-describedby={errors.phone ? "phone-error" : undefined} {...register("phone")} />
          </div>
        </Field>
        <Field id="projectLocation" label="Project location" error={errors.projectLocation?.message} required>
          <input id="projectLocation" className={field} placeholder="City, state" aria-invalid={!!errors.projectLocation} aria-describedby={errors.projectLocation ? "projectLocation-error" : undefined} {...register("projectLocation")} />
        </Field>
        <Field id="facilityType" label="Required sports facility" error={errors.facilityType?.message} required>
          <select id="facilityType" className={field} {...register("facilityType")}>
            {facilityTypes.map((f) => (
              <option key={f}>{f}</option>
            ))}
          </select>
        </Field>
        <Field id="flooringCategory" label="Flooring category" error={errors.flooringCategory?.message} required className="md:col-span-2">
          <select id="flooringCategory" className={field} {...register("flooringCategory")}>
            {flooringCategories.map((f) => (
              <option key={f}>{f}</option>
            ))}
          </select>
        </Field>
        <Field id="projectDescription" label="Project description" error={errors.projectDescription?.message} required className="md:col-span-2">
          <textarea
            id="projectDescription"
            rows={6}
            className={cn(field, "resize-y")}
            placeholder="Size of the area, sports planned, existing surface, timeline and anything else we should know."
            aria-invalid={!!errors.projectDescription}
            aria-describedby={errors.projectDescription ? "projectDescription-error" : undefined}
            {...register("projectDescription")}
          />
        </Field>
      </div>

      {/* Honeypot: hidden from people and screen readers */}
      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
        <label>
          Leave this field empty
          <input tabIndex={-1} autoComplete="off" {...register("website")} />
        </label>
      </div>

      <div>
        <label className="flex items-start gap-3 text-sm text-muted">
          <input type="checkbox" className="mt-1 size-4 accent-brand-green" aria-invalid={!!errors.consent} aria-describedby={errors.consent ? "consent-error" : undefined} {...register("consent")} />
          <span>I agree to be contacted by NexGen Sports Infra about this enquiry. My details are used only to respond to it.</span>
        </label>
        {errors.consent && <p id="consent-error" className="mt-2 text-sm text-red-700">{errors.consent.message}</p>}
      </div>

      <Button type="submit" size="lg" disabled={isSubmitting || status === "sending"} className="w-full sm:w-auto">
        {status === "sending" || isSubmitting ? (
          <>
            <Loader2 className="size-4 animate-spin" aria-hidden="true" /> Sending…
          </>
        ) : (
          "Send enquiry"
        )}
      </Button>
      {!emailjsConfigured && (
        <p className="text-xs text-muted">After you check your details, you can send them on WhatsApp or by email in one tap.</p>
      )}
    </form>
  );
}

function Field({ id, label, error, required, className, children }: { id: string; label: string; error?: string; required?: boolean; className?: string; children: React.ReactNode }) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <label htmlFor={id} className="text-sm font-semibold text-ink">
        {label}
        {required && <span className="text-brand-green" aria-hidden="true"> *</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="text-sm text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}
