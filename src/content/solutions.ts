import type { SolutionSpec } from "./types";

export const solutions: SolutionSpec[] = [
  {
    slug: "outdoor-sports-flooring",
    name: "Outdoor Sports Flooring",
    eyebrow: "Solution 01",
    summary: "Turf for football, cricket and hockey, acrylic courts for tennis, basketball and volleyball, and on-ground padel courts.",
    intro: [
      "Outdoor facilities face sun, rain and heavy use every day. NexGen's outdoor range pairs synthetic turf for pitches and practice areas with multi-layer acrylic courts for tennis, basketball, volleyball and badminton, and builds on-ground padel courts.",
      "Each system is specified for the sport it serves. The surface, base and drainage are chosen together so the facility performs in the conditions it actually faces.",
    ],
    heroImage: "/images/photos/synthetic-turf-football-flooring.png",
    heroAlt: "Football players on a green synthetic turf pitch with white markings",
    heroAspectRatio: 3 / 2,
    sports: ["Football", "Cricket practice", "Hockey", "Tennis", "Basketball", "Volleyball", "Multi-purpose courts", "Padel courts"],
    products: ["sports-synthetic-turf", "acrylic-sports-flooring"],
  },
  {
    slug: "indoor-sports-flooring",
    name: "Indoor Sports Flooring",
    eyebrow: "Solution 02",
    summary: "Maple hardwood, resilient vinyl and rubber systems for courts, halls and gymnasiums.",
    intro: [
      "Indoor sports depend on a surface that returns the ball, protects joints and holds up under constant use. NexGen offers hardwood, vinyl and rubber systems, each engineered for a particular kind of indoor play.",
      "Maple hardwood is the reference choice for courts and halls. Vinyl suits multi-purpose halls and fitness spaces, and rubber gym flooring handles weights and training.",
    ],
    heroImage: "/images/photos/wooden-sports-court-flooring.png",
    heroAlt: "Wooden indoor sports court with volleyball net and basketball hoops",
    heroAspectRatio: 3 / 2,
    sports: ["Badminton", "Basketball", "Volleyball", "Squash", "Gymnasiums", "Indoor sports halls", "Fitness centres"],
    products: ["wooden-sports-flooring", "vinyl-sports-flooring", "rubber-gym-flooring"],
  },
  {
    slug: "athletic-running-tracks",
    name: "Athletic & Running Tracks",
    eyebrow: "Solution 03",
    summary: "Full PUR, sandwich, spray-coat and turf-with-shock-pad track systems for training and competition.",
    intro: [
      "Athletic tracks are built to deliver traction, shock absorption and spike resistance across many seasons of use. NexGen's track range covers professional and training tracks as well as schools and multi-purpose grounds.",
      "Track choice depends on the level of use, the budget and the surface beneath. Every build starts with a properly prepared asphalt or concrete base.",
    ],
    heroImage: "/images/photos/stadium-athletics-track-flooring.png",
    heroAlt: "Red athletics track surrounding a green sports field inside a stadium",
    heroAspectRatio: 3 / 2,
    sports: ["Running", "Sprinting", "Field events", "Training grounds", "School sports"],
    products: ["athletic-track-systems", "running-track-systems"],
  },
  {
    slug: "playground-recreation-flooring",
    name: "Playground & Recreation Flooring",
    eyebrow: "Solution 04",
    summary: "EPDM rubber surfaces in a wide colour range for playgrounds, jogging paths and parks.",
    intro: [
      "Play areas need surfaces that cushion falls, grip in wet weather and keep their colour. NexGen's EPDM system is made from rubber granules, bonded in layers over a sound base.",
      "The result is a vibrant, slip-resistant surface for schools, parks, recreational spaces and gym areas, with recyclable material in the mix.",
    ],
    heroImage: "/images/photos/epdm-flooring.png",
    heroAlt: "Colorful EPDM playground surface beneath slides and swings",
    heroAspectRatio: 3 / 2,
    sports: ["Playgrounds", "Jogging tracks", "Schools", "Parks", "Recreational spaces", "Gym areas"],
    products: ["epdm-flooring"],
  },
];

export const solutionBySlug = (slug: string) => solutions.find((s) => s.slug === slug);

/** On-ground padel court construction, from the brochure's step-by-step sheet (p.11). */
export const padelCourt = {
  title: "Padel court construction",
  intro:
    "NexGen builds on-ground padel courts with blue turf, tempered glass panels and a metal fence framework. The court is set out at approximately 20 m × 10 m on a compacted WMM sub-base and a concrete slab.",
  sheet: "/images/process/padel-installation-sheet.jpg",
  steps: [
    { title: "Site selection and marking", text: "Select a level ground area (approx. 20 m × 10 m) and mark the court dimensions." },
    { title: "Excavation", text: "Excavate the ground to a depth of 25–30 cm." },
    { title: "Sub-base (WMM) layer", text: "Lay and compact the WMM (wet mix macadam) layer for a strong base (10–12 cm)." },
    { title: "Base compaction", text: "Compact the base with a roller for evenness and stability." },
    { title: "Concrete layer", text: "Pour the concrete layer (10–12 cm) with the proper slope for drainage, and allow it to cure for 7–10 days." },
    { title: "Surface levelling", text: "Check the surface level, evenness and slope (1% slope for drainage)." },
    { title: "Waterproofing / sealing", text: "Apply a waterproofing or acrylic sealing coat to prevent moisture." },
    { title: "Fence and structure installation", text: "Install the metal fence, posts and framework (height 3–4 m) to padel court standards." },
    { title: "Glass panel installation", text: "Fix the tempered glass panels with proper fittings and alignment." },
    { title: "Turf underlay installation", text: "Lay the foam / underlay roll on the entire court surface for shock absorption." },
    { title: "Blue turf installation", text: "Roll out the blue turf and align it along the edges." },
    { title: "Joint taping and adhesive", text: "Apply joint tape and adhesive at the seams and join the turf rolls neatly." },
    { title: "Sand infill", text: "Spread silica sand evenly over the turf and brush it into the fibres." },
    { title: "Line marking", text: "Apply white line markings to official padel court dimensions." },
    { title: "Final check and setup", text: "Install the net and posts, check all measurements and fixtures, and clean the court." },
  ],
};
