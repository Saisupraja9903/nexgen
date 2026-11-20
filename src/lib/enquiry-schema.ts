import { z } from "zod";
import { products } from "@/content/products";

export const countryCodes = [
  { code: "+91", label: "India (+91)" },
  { code: "+1", label: "USA / Canada (+1)" },
  { code: "+44", label: "UK (+44)" },
  { code: "+971", label: "UAE (+971)" },
  { code: "+65", label: "Singapore (+65)" },
  { code: "+61", label: "Australia (+61)" },
] as const;

export const facilityTypes = [
  "Football / cricket ground",
  "Tennis, basketball or volleyball court",
  "Badminton or indoor sports hall",
  "Athletic or running track",
  "Playground or recreation area",
  "Gymnasium or fitness centre",
  "School, academy or club",
  "Other",
] as const;

export const flooringCategories = products.map((p) => p.name);

export const enquirySchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name.").max(100),
  organisation: z.string().trim().max(120).optional().or(z.literal("")),
  email: z.string().trim().email("Please enter a valid email address.").max(160),
  countryCode: z.enum(countryCodes.map((c) => c.code) as [string, ...string[]]),
  phone: z
    .string()
    .trim()
    .regex(/^[0-9 ()-]{6,15}$/, "Enter a valid phone number, digits only."),
  projectLocation: z.string().trim().min(3, "Please tell us where the project is.").max(160),
  facilityType: z.enum(facilityTypes),
  flooringCategory: z.enum(flooringCategories as [string, ...string[]]),
  projectDescription: z.string().trim().min(20, "Please describe the project in at least 20 characters.").max(2000),
  /** Honeypot: must stay empty. Real users never see this field. */
  website: z.string().max(0, "Spam check failed.").optional().or(z.literal("")),
  consent: z.literal(true, { errorMap: () => ({ message: "Please agree to be contacted about this enquiry." }) }),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;
