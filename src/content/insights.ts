import type { Insight } from "./types";

/**
 * Technical guides written from the NexGen brochure. These are product
 * explanations, not news, so they carry no dates or client claims.
 */
export const insights: Insight[] = [
  {
    slug: "choosing-50mm-or-13mm-turf",
    title: "Choosing between 50 mm and 13 mm synthetic turf",
    excerpt: "The two NexGen turf systems are built for different games. Here is how to think about the choice.",
    category: "Product guide",
    sections: [
      {
        heading: "Start from the game",
        body: [
          "NexGen's 50 mm turf is designed for high-performance outdoor sports. Its multi-layer build gives cushioning and playing comfort, which suits football fields, multi-sports courts and recreational grounds.",
          "The 13 mm turf has a low, dense pile. It is designed for cricket practice pitches and hockey playing areas, where accurate ball movement and controlled speed matter most.",
        ],
      },
      {
        heading: "Look at the base",
        body: [
          "The two systems sit on different build-ups. The 50 mm system uses an infill of rubber granules, a silica sand layer, a primary backing, an optional shock pad and a sub-base. The 13 mm system uses rubber granules, silica sand and a WBM or crushed-stone layer.",
          "Base preparation drives long-term performance. The installation sequence calls for a drainage slope of 1–1.5% and compaction at every layer.",
        ],
      },
    ],
  },
  {
    slug: "five-layer-vs-eight-layer-acrylic",
    title: "Five-layer vs eight-layer acrylic courts",
    excerpt: "Both acrylic systems use the same colour and primer layers. The difference is the cushion.",
    category: "Product guide",
    sections: [
      {
        heading: "What both systems share",
        body: [
          "Both systems finish with a game line marking in a UV-resistant colour coat, and both use pre-coat colour layers, a resurfacer and a primer over the existing sub-base.",
          "This gives courts that are anti-skid, UV-resistant and waterproof, and available in customised colours and markings.",
        ],
      },
      {
        heading: "Where the 8-layer build differs",
        body: [
          "The eight-layer system adds three cushion layers (cushion layers 1, 2 and 3) between the two pre-coat colour layers and the resurfacer. The other layers are the same as in the five-layer build.",
          "Which build suits a court depends on the facility and its existing base, and is confirmed after a site inspection.",
        ],
      },
    ],
  },
  {
    slug: "sandwich-vs-full-pur-tracks",
    title: "Sandwich vs Full PUR athletic tracks",
    excerpt: "Two track builds with the same base and wear layer, differing in the elastic layers beneath the surface.",
    category: "Product guide",
    sections: [
      {
        heading: "Sandwich track",
        body: [
          "The Sandwich Track System combines an SBR rubber base layer with a premium PU and EPDM top finish. It has an EPDM wear layer, a PU pore sealer, an SBR and PU binder layer and a primer on an asphalt or concrete base.",
        ],
      },
      {
        heading: "Full PUR track",
        body: [
          "The Full PUR system is built from fully polyurethane-based layers, using an EPDM wear layer over PU and SBR elastic layers (SBR broadcast over PU in dual layers). It is designed for international-standard athletic tracks and professional stadiums.",
          "Both systems depend on an asphalt or concrete sub-base, which the brochure describes as the stable foundation of the build.",
        ],
      },
    ],
  },
  {
    slug: "why-the-sub-base-matters",
    title: "Why the sub-base decides how long a sports surface lasts",
    excerpt: "Every NexGen system starts with the ground underneath it. These are the steps that come first.",
    category: "Engineering",
    sections: [
      {
        heading: "Survey before you build",
        body: [
          "Every NexGen installation sheet starts the same way: survey and mark the site, excavate to the required depth, then level and compact the subgrade. Only then does the base go down, and the surface layers after that.",
        ],
      },
      {
        heading: "Drainage and compaction",
        body: [
          "The turf installation sheet specifies a drainage slope of 1–1.5% and proper compaction at all layers. The acrylic court sheet specifies a slope of 0.5–1%, and the padel court sheet a 1% slope on the concrete base.",
          "For new acrylic courts on asphalt, the paving sheet builds up 100 mm of WMM, 30 mm of BM and 20 mm of BC over a compacted subgrade. A tack coat goes between layers, and the pavement is allowed to cool and cure before use.",
        ],
      },
    ],
  },
];

export const insightBySlug = (slug: string) => insights.find((i) => i.slug === slug);
