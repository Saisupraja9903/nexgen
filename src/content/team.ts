import type { TeamDepartment, TeamMember } from "./types";

/**
 * Departments follow the organisational categories suggested in the
 * master brief. They describe how work is organised, not confirmed staff.
 */
export const departments: TeamDepartment[] = [
  {
    slug: "leadership",
    name: "Leadership & Management",
    purpose: "Sets direction for the company and its client relationships.",
    roles: ["Managing Director", "Operations Head", "Business Leadership"],
  },
  {
    slug: "engineering-design",
    name: "Engineering & Design",
    purpose: "Plans the surface, base and layer build for each facility.",
    roles: ["Sports Infrastructure Consultant", "Civil / Project Engineer", "Architectural Designer", "Technical Design Specialist"],
  },
  {
    slug: "project-execution",
    name: "Project Execution",
    purpose: "Runs site work from setting out to handover.",
    roles: ["Project Manager", "Site Manager", "Site Engineer", "Installation Supervisor"],
  },
  {
    slug: "quality-safety",
    name: "Quality & Safety",
    purpose: "Checks materials, layers and finishes against the specification.",
    roles: ["Quality Control Engineer", "Safety Supervisor", "Site Inspection Team"],
  },
  {
    slug: "business-development",
    name: "Business Development",
    purpose: "Connects with clients and manages enquiries from first contact.",
    roles: ["Business Development Manager", "Sales Manager", "Client Relationship Executive"],
  },
  {
    slug: "operations-maintenance",
    name: "Operations & Maintenance",
    purpose: "Supports facilities after handover.",
    roles: ["Maintenance Supervisor", "Service Coordinator", "Technical Support Team"],
  },
];

/**
 * Approved profiles only. Add entries here once NexGen supplies names,
 * designations, approved biographies and portraits. None are published yet.
 */
export const teamMembers: TeamMember[] = [];

/** Temporary profiles shown until approved team details are available. */
export const sampleTeamMembers: TeamMember[] = [
  {
    slug: "leadership",
    name: "Prahasith",
    designation: "Founder",
    department: "GM Projects",
    bio: "Sets project priorities and helps teams coordinate from planning through delivery.",
    portrait: "/images/team/prahasith.jpeg",
    portraitPosition: "center 25%",
  },
  {
    slug: "praneeth",
    name: "Praneeth",
    designation: "Managing Director",
    department: "Leadership & Management",
    bio: "Sets the company’s direction and oversees business operations and project priorities.",
    portrait: "/images/team/praneeth.jpeg",
    portraitPosition: "center 45%",
  },
  {
    slug: "bhanu",
    name: "Bhanu",
    designation: "Sales Manager",
    department: "Business Development",
    bio: "Works with clients to understand their requirements, recommend suitable sports surfaces, and coordinate quotations.",
    portrait: "/images/team/bhanu.jpeg",
    portraitPosition: "center 35%",
  },
  {
    slug: "kranthi",
    name: "Kranthi",
    designation: "Execution Head",
    department: "Project Execution",
    bio: "Oversees site teams, schedules, and installation work from preparation through handover.",
    portrait: "/images/team/kranthi.jpeg",
    portraitPosition: "center 13%",
  },
  {
    slug: "hithakshi",
    name: "Hithakshi",
    designation: "Procurement Manager",
    department: "Procurement",
    bio: "Sources materials and equipment, coordinates with suppliers, and schedules deliveries to keep installations on track.",
    portrait: "/images/team/hithakshi.jpeg",
  },
  {
    slug: "business-development",
    name: "Team Member 6",
    designation: "Business Development",
    department: "Business Development",
    bio: "Works with clients to understand their needs and shape the project brief.",
    portrait: "/images/photos/indoor-sports-hall.jpg",
  },
  {
    slug: "project-coordinator",
    name: "Team Member 7",
    designation: "Project Coordinator",
    department: "Project Execution",
    bio: "Tracks project milestones and keeps teams informed about upcoming work.",
    portrait: "/images/photos/running-track-lanes.jpg",
  },
  {
    slug: "support-team",
    name: "Team Member 8",
    designation: "Support Team",
    department: "Operations & Maintenance",
    bio: "Helps clients with handover questions and routine facility care.",
    portrait: "/images/photos/wooden-court-markings.jpg",
  },
];
