export type SolutionSlug =
  | "outdoor-sports-flooring"
  | "indoor-sports-flooring"
  | "athletic-running-tracks"
  | "playground-recreation-flooring";

export type ProductSlug =
  | "sports-synthetic-turf"
  | "acrylic-sports-flooring"
  | "epdm-flooring"
  | "athletic-track-systems"
  | "running-track-systems"
  | "vinyl-sports-flooring"
  | "wooden-sports-flooring"
  | "rubber-gym-flooring";

export type LayerSpec = {
  /** Layer label as written in the brochure */
  name: string;
  /** Optional brochure description for the layer */
  detail?: string;
  /** Visual tone used by the layer diagram (CSS colour token) */
  tone: "turf" | "infill" | "sand" | "granule" | "binder" | "wear" | "base" | "primer" | "subbase" | "cushion" | "wood" | "finish" | "colour" | "foam";
};

export type SystemSpec = {
  id: string;
  name: string;
  /** Short overview taken from the brochure */
  description: string;
  layers: LayerSpec[];
  /** Brochure bullets / key points for this system */
  points?: string[];
  /** Optional brochure note on the system's typical build-up */
  note?: string;
  /** The original brochure diagram for this system, shown beside the interactive one */
  referenceDiagram?: { src: string; alt: string };
};

export type ProductSpec = {
  slug: ProductSlug;
  name: string;
  shortName: string;
  /** Brochure page the content is taken from (internal reference, not shown) */
  source: string;
  /** Short line used on cards */
  summary: string;
  /** Opening paragraphs of the product introduction */
  intro: string[];
  heroImage: string;
  heroAlt: string;
  /** Optional framed hero ratio retained when product photography changes. */
  heroAspectRatio?: number;
  /** Image-only fit or positioning classes for the product hero. */
  heroImageClassName?: string;
  solution: SolutionSlug;
  /** Sports & applications named in the brochure */
  applications: string[];
  benefits: string[];
  /** Performance characteristics, each backed by brochure wording */
  performance: { label: string; text: string }[];
  systems: SystemSpec[];
  /** Brochure installation steps, when the brochure provides them */
  installSteps?: string[];
  installSheet?: string;
  installNote?: string;
  colours?: { name: string; hex: string }[];
  gallery: { src: string; alt: string }[];
  related: ProductSlug[];
  /** Customer-facing note, e.g. that colour swatches are indicative */
  sourceNote?: string;
};

export type SolutionSpec = {
  slug: SolutionSlug;
  name: string;
  eyebrow: string;
  summary: string;
  intro: string[];
  heroImage: string;
  heroAlt: string;
  /** Preserve the existing framed hero when substituting original HD photography. */
  heroAspectRatio?: number;
  heroImageClassName?: string;
  sports: string[];
  products: ProductSlug[];
};

export type Insight = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  sections: { heading: string; body: string[]; sources?: { label: string; href: string }[] }[];
};

export type TeamDepartment = {
  slug: string;
  name: string;
  purpose: string;
  /** Suggested job responsibilities; these are categories, not confirmed staff */
  roles: string[];
};

export type TeamMember = {
  slug: string;
  name: string;
  designation: string;
  department: string;
  bio: string;
  portrait: string;
  portraitPosition?: string;
  linkedin?: string;
};

export type Project = {
  slug: string;
  title: string;
  location: string;
  category: "Outdoor Flooring" | "Indoor Flooring" | "Athletic Tracks" | "Turf" | "EPDM" | "Acrylic Flooring";
  sportsApplication: string;
  status?: "Completed" | "In progress";
  description: string;
  images: { src: string; alt: string }[];
};
