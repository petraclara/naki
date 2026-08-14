import { business } from "@/config/business";

export type Project = {
  slug: string;
  title: string;
  summary: string;
  isConcept: true;
  conceptLabel: "NAKI Concept Project";
  services: string[];
  challenge: string;
  solution: string;
  transformation: {
    before: string[];
    after: string[];
  };
  result: string;
  demoUrlKey?: "savannaTableDemoUrl";
  featured?: boolean;
};

export const projects: Project[] = [
  {
    slug: "paper-to-digital-insights",
    title: "From Paper Records to Digital Business Insights",
    summary:
      "A salon digitization concept showing how paper customer records become searchable history and useful business visibility.",
    isConcept: true,
    conceptLabel: "NAKI Concept Project",
    services: ["Go Digital", "Know Your Numbers"],
    challenge:
      "Customer visits, preferences, and sales lived on paper — making follow-up slow and business visibility limited.",
    solution:
      "A simple digital registration flow, centralized records, and a practical dashboard for day-to-day decisions.",
    transformation: {
      before: [
        "Paper customer records",
        "Manual visit records",
        "Manual calculations",
        "Limited visibility",
      ],
      after: [
        "Digital customer registration",
        "Centralized records",
        "Searchable customer history",
        "Automated calculations",
        "Business dashboard",
      ],
    },
    result:
      "A clear path from paperwork to usable business insight — without forcing an overly complex system.",
    featured: true,
  },
  {
    slug: "savanna-table",
    title: "Helping a Local Restaurant Build Its Online Presence",
    summary:
      "Savanna Table is a concept restaurant site showing how a social-media-only business can become findable, contactable, and ready for growth.",
    isConcept: true,
    conceptLabel: "NAKI Concept Project",
    services: ["Get Online", "Get Found"],
    challenge:
      "The restaurant relied on social media, shared menus manually, and was hard to find or contact consistently online.",
    solution:
      "A professional, SEO-ready website with menu access, WhatsApp contact, reservations, location details, and analytics setup.",
    transformation: {
      before: [
        "Social media only",
        "Menu shared manually",
        "Customers repeatedly request information",
        "Limited Google visibility",
      ],
      after: [
        "Professional website",
        "Digital/PDF menu access",
        "SEO-ready website",
        "WhatsApp contact",
        "Reservations",
        "Location information",
        "Analytics-ready website",
      ],
    },
    result:
      "A credible online presence that answers common customer questions and helps the restaurant get found.",
    demoUrlKey: "savannaTableDemoUrl",
    featured: true,
  },
];

export function getFeaturedProjects() {
  return projects.filter((project) => project.featured);
}

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function getProjectDemoUrl(project: Project): string | undefined {
  if (!project.demoUrlKey) return undefined;
  const url = business.portfolio[project.demoUrlKey];
  return url || undefined;
}
