import type { Insight } from "./types";

/**
 * NexGen system details come from its product documentation. Governing-body
 * references provide independent guidance on design and testing.
 */
export const insights: Insight[] = [
  {
    slug: "choosing-50mm-or-13mm-turf",
    title: "Choosing between 50 mm And 13 mm synthetic turf",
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
          "NexGen’s 50 mm build lists rubber granules and silica sand within the carpet, a primary backing, an optional shock pad and a supporting sub-base. The 13 mm build lists rubber granules, silica sand and a water-bound macadam (WBM) or crushed-stone layer. Ask for the cross-section of the configuration being quoted, including the drainage route and whether a shock pad is included.",
        ],
        sources: [{ label: "NexGen synthetic turf systems and layer diagrams", href: "/products/sports-synthetic-turf/" }],
      },
      {
        heading: "Compare how the whole surface plays",
        body: [
          "Pile height describes the nominal length of the fibres above the backing. Football surface performance also depends on the carpet, infill, any shock pad and the supporting construction. FIFA’s Football Turf programme evaluates the complete system through laboratory and installed-field testing. Ask for the test documentation for the proposed system and, where specified, the installed pitch.",
          "For hockey, the FIH distinguishes fields by their intended level of play and evaluates qualities such as consistent ball roll. Check whether the proposed turf is designed to play dry or requires watering. For football and hockey on the same field, use the joint FIFA–FIH dual-sport guidance to define the intended level for both games.",
        ],
        sources: [
          { label: "FIFA Football Turf programme and test manuals", href: "https://grassroots.fifa.com/innovation/standards/football-turf" },
          { label: "FIH quality standard for 11-a-side hockey fields", href: "https://www.fih.hockey/about-fih/fih-quality-programme/resources-hub/fih-quality-standard/11-a-side-hockey-fields" },
          { label: "FIFA and FIH guidance for dual-sport pitches", href: "https://www.fih.hockey/2024/news/fih-and-fifa-innovation-join-forces-to-publish-new-guide-on-dual-sport-synthetic-turf-pitches" },
        ],
      },
      {
        heading: "Specify cricket practice separately",
        body: [
          "A cricket practice lane needs a suitable ball response over the area where deliveries pitch. The ECB’s non-turf guidance distinguishes practice and match installations and evaluates the surface with its supporting layers. Before choosing a carpet, confirm the intended use, the required bounce characteristics and how the batting and bowling ends will be constructed.",
        ],
        sources: [{ label: "ECB guidance on non-turf cricket surfaces", href: "https://www.ecb.co.uk/news/74645/cricket-surface-types" }],
      },
    ],
  },
  {
    slug: "five-layer-vs-eight-layer-acrylic",
    title: "Five-layer And eight-layer acrylic courts",
    excerpt: "Both acrylic systems use the same colour and primer layers. The difference is the cushion.",
    category: "Product guide",
    sections: [
      {
        heading: "What both systems share",
        body: [
          "In NexGen’s five-layer specification, the sequence starts with primer on the prepared base, then a resurfacer, two colour pre-coats and a UV-resistant colour finish with game line marking. The layer count refers to the coating system. It excludes the structural pavement and the foundation beneath it.",
          "The ITF’s court construction guide shows acrylic surfacing over an asphalt or concrete base. When comparing quotes, check whether the scope includes pavement construction, base repairs, drainage and line marking, since these can be priced separately from the coating.",
        ],
        sources: [
          { label: "NexGen acrylic flooring and layer diagrams", href: "/products/acrylic-sports-flooring/" },
          { label: "ITF court construction guide", href: "https://www.itftennis.com/media/2234/courts-court-construction.pdf" },
        ],
      },
      {
        heading: "Where the 8-layer build differs",
        body: [
          "The eight-layer system adds three cushion layers (cushion layers 1, 2 and 3) between the two pre-coat colour layers and the resurfacer. The other layers are the same as in the five-layer build.",
          "Compare the proposed cushion materials, installed thickness and any test data for the full system. The number of coats alone cannot tell you how the court will feel underfoot, how fast a tennis ball will play or how long the finish will last.",
        ],
      },
      {
        heading: "Assess the existing pavement before resurfacing",
        body: [
          "Survey the existing court for cracks, movement at joints, uneven areas and persistent puddles. Identify where the runoff goes and whether low spots need levelling. Agree which repairs are included before any coating is applied. A cushion layer follows the base beneath it and should not be used as a substitute for structural repairs or correcting the court’s falls.",
        ],
        sources: [{ label: "ITF guide to tennis courts and facilities", href: "https://www.itftennis.com/en/about-us/tennis-tech/facilities/" }],
      },
      {
        heading: "Check court pace independently of cushioning",
        body: [
          "The ITF Court Pace Rating uses ball–surface friction and vertical rebound to classify tennis surface products into five pace categories, from slow to fast. If pace is important to a club or tournament, ask for the classification of the exact surface product being quoted and confirm any separate requirements for the finished court.",
        ],
        sources: [{ label: "ITF technical booklet on court pace classification", href: "https://www.itftennis.com/media/15639/2026-technical-booklet.pdf" }],
      },
    ],
  },
  {
    slug: "sandwich-vs-full-pur-tracks",
    title: "Sandwich And Full PUR athletic tracks",
    excerpt: "Two track builds with the same base and wear layer, differing in the elastic layers beneath the surface.",
    category: "Product guide",
    sections: [
      {
        heading: "Sandwich track",
        body: [
          "NexGen’s sandwich build starts with a primer over asphalt or concrete. A resilient base of styrene-butadiene rubber (SBR) granules bound with polyurethane (PU) follows. A PU pore sealer closes the open texture of the rubber layer before the PU wear coat is applied and dressed with EPDM granules.",
          "World Athletics describes sandwich tracks as composite systems that combine a rubber-based underlayer with a cast upper layer. When comparing bids, ask for the proposed layer thicknesses, the sealing method and details at edges, runways and drains.",
        ],
        sources: [{ label: "NexGen Sandwich track build and diagram", href: "/products/athletic-track-systems/" }],
      },
      {
        heading: "Full PUR track",
        body: [
          "NexGen’s Full PUR diagram shows SBR granules broadcast over two PU elastic layers, followed by a PU wear layer with EPDM granules. It also shows a primer and an asphalt or concrete base. Full PUR describes the polyurethane-based construction of the elastic build, which can still incorporate rubber granules.",
          "World Athletics groups full polyurethane surfaces under cast elastomer systems. The useful comparison is between complete system specifications and test reports, especially when two bids use the same system name but quote different materials or thicknesses.",
        ],
      },
      {
        heading: "Compare measured performance and facility requirements",
        body: [
          "World Athletics’ facilities manual covers properties including thickness, evenness, shock absorption, vertical deformation, friction and drainage. These are different aspects of performance. For example, shock absorption and vertical deformation describe different responses to a load and should be compared using the relevant test results.",
          "If the facility needs certification for competition, identify the required level before procurement. World Athletics publishes separate documentation for synthetic surface product testing and athletics facility certification. Agree who is responsible for the installed-surface tests, survey and handover records.",
        ],
        sources: [
          { label: "World Athletics Track and Field Facilities Manual, Chapter 3", href: "https://worldathletics.org/download/download?filename=7d39b677-8043-45f4-89f4-6c8814023057.pdf&urlslug=Track+and+Field+Facilities+Manual+2019+Edition+-+Chapters+1-3" },
          { label: "World Athletics technical and certification documents", href: "https://worldathletics.org/about-iaaf/documents/technical-information" },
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
          "The subgrade is the prepared ground. The sub-base is the supporting layer or layers placed over it. An asphalt or concrete pavement may sit above that support, depending on the sports surface. Each part has a different job, so the design should describe the entire cross-section from the soil to the playing surface.",
          "Start by surveying existing levels, identifying weak or wet areas and establishing where water can discharge. Set the finished levels before excavation so entrances, kerbs, drains and the adjoining ground can be tied into the design.",
        ],
      },
      {
        heading: "Drainage and compaction",
        body: [
          "Plan the route water takes from the playing surface or permeable layers to an outlet. Surface falls direct runoff, while a permeable foundation needs a route for the water that enters it. Check the sport’s requirements when setting gradients. FIH field guidance explains, for example, that pronounced slopes can make the same hockey ball roll differently in opposite directions.",
          "Place and compact supporting material in layers to the project specification. Poorly supported areas can settle and alter the finished levels; depressions can then collect water. For courts and tracks, check both the overall grades and local evenness before laying the finish.",
        ],
        sources: [{ label: "FIH guidance on building hockey fields", href: "https://www.fih.hockey/static-assets/pdf/facilities-guidance-building-hockey-fields.pdf" }],
      },
      {
        heading: "Read the pavement build-up as a system detail",
        body: [
          "NexGen’s five-layer acrylic paving detail shows an example asphalt foundation over compacted subgrade: 100 mm of wet mix macadam (WMM), 30 mm of bituminous macadam (BM) and 20 mm of bituminous concrete (BC). The quote for a specific site should confirm the required thicknesses, materials and drainage details based on site conditions and design requirements.",
          "The ITF court construction guide shows asphalt and concrete as base options for acrylic courts. Confirm which one the installer has inspected or allowed for, especially when retaining an existing slab or pavement.",
        ],
        sources: [
          { label: "NexGen acrylic paving detail", href: "/products/acrylic-sports-flooring/" },
          { label: "ITF court construction guide", href: "https://www.itftennis.com/media/2234/courts-court-construction.pdf" },
        ],
      },
      {
        heading: "Agree what gets checked before surfacing",
        body: [
          "Record the approved cross-section, surveyed levels and drainage layout. Agree in advance which inspections and tests the contractor will document, such as layer thickness, specified compaction checks and checks of levels and evenness. Inspect drainage and supporting layers while they are accessible, then confirm the pavement condition before applying the sports surface.",
          "These records help distinguish a finish that needs maintenance from a deeper issue such as settlement or drainage failure. They also give the owner a baseline when planning future resurfacing.",
        ],
        sources: [{ label: "World Athletics Track and Field Facilities Manual, Chapter 3", href: "https://worldathletics.org/download/download?filename=7d39b677-8043-45f4-89f4-6c8814023057.pdf&urlslug=Track+and+Field+Facilities+Manual+2019+Edition+-+Chapters+1-3" }],
      },
    ],
  },
];

export const insightBySlug = (slug: string) => insights.find((i) => i.slug === slug);
