/**
 * Company facts. Every value here is taken from the NexGen brochure
 * or the NexGen logo file. Social profile URLs are intentionally empty:
 * they were not supplied, so no social links are rendered until they are.
 */
export const company = {
  name: "NexGen Sports Infra",
  legalName: "NexGen Sports Infra Private Limited",
  tagline: "Building better spaces. Enhancing performance.",
  vision:
    "To be India's most trusted partner in sports infrastructure, driving excellence, innovation, and a healthier tomorrow.",
  values: [
    { title: "Quality", text: "Premium materials" },
    { title: "Innovation", text: "Advanced solutions" },
    { title: "Expertise", text: "Experienced team" },
    { title: "Commitment", text: "Customer satisfaction" },
  ],
  phoneDisplay: process.env.NEXT_PUBLIC_PHONE_DISPLAY || "+91 91213 94606",
  phoneE164: process.env.NEXT_PUBLIC_PHONE_E164 || "919121394606",
  email: process.env.NEXT_PUBLIC_EMAIL || "info@nexgensports.in",
  website: "nexgensports.in",
  address: {
    line1: "H No: 4-59P, 60 & 61, Palkala's Residency, 4th Floor",
    line2: "Road No. 40, Survey of India Colony, Ayyappa Society",
    line3: "Madhapur, Hyderabad, Telangana 500081",
  },
  social: [] as { label: string; href: string }[],
  /** Services named in the brochure and project brief */
  services: [
    "Sports infrastructure consultation",
    "Design and technical planning",
    "Supply of sports surfaces",
    "Professional installation and execution",
    "Maintenance support",
  ],
};

export const whatsappHref = (message = "Hello NexGen Sports, I would like to discuss a sports infrastructure project.") =>
  `https://wa.me/${company.phoneE164}?text=${encodeURIComponent(message)}`;

export const mainNav = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  {
    label: "Solutions",
    href: "/solutions",
    children: [
      { label: "Outdoor Sports Flooring", href: "/solutions/outdoor-sports-flooring", description: "Turf, acrylic courts and paddle courts" },
      { label: "Indoor Sports Flooring", href: "/solutions/indoor-sports-flooring", description: "Wooden, vinyl and rubber systems" },
      { label: "Athletic & Running Tracks", href: "/solutions/athletic-running-tracks", description: "Full PUR, sandwich and spray-coat tracks" },
      { label: "Playground & Recreation Flooring", href: "/solutions/playground-recreation-flooring", description: "EPDM play and recreational surfaces" },
    ],
  },
  {
    label: "Products",
    href: "/products",
    children: [
      { label: "Sports Synthetic Turf", href: "/products/sports-synthetic-turf", description: "50 mm FIFA and 13 mm FIH systems" },
      { label: "Acrylic Sports Flooring", href: "/products/acrylic-sports-flooring", description: "5-layer and 8-layer court systems" },
      { label: "EPDM Flooring", href: "/products/epdm-flooring", description: "Playgrounds, jogging and recreation" },
      { label: "Athletic Track Systems", href: "/products/athletic-track-systems", description: "Full PUR and sandwich tracks" },
      { label: "Running Track Systems", href: "/products/running-track-systems", description: "Spray-coat and turf + shock pad" },
      { label: "Vinyl Sports Flooring", href: "/products/vinyl-sports-flooring", description: "Indoor resilient vinyl systems" },
      { label: "Wooden Sports Flooring", href: "/products/wooden-sports-flooring", description: "Maple wood indoor courts" },
      { label: "Rubber Gym Flooring", href: "/products/rubber-gym-flooring", description: "Gyms and training areas" },
    ],
  },
  { label: "Our Projects", href: "/projects" },
  { label: "Our Team", href: "/team" },
  { label: "Insights", href: "/insights" },
  { label: "Contact Us", href: "/contact" },
] as const;
