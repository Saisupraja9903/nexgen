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
