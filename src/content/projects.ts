import type { Project } from "./types";

/**
 * Project records. Only company-verified projects belong here: name, location,
 * category, sports application, status and photographs. The brochure contains
 * installation photography, not project records, so none are listed yet.
 */
export const projects: Project[] = [];

export const projectCategories = [
  "Outdoor Flooring",
  "Indoor Flooring",
  "Athletic Tracks",
  "Turf",
  "EPDM",
  "Acrylic Flooring",
] as const;
