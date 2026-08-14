export type ServiceId =
  | "digital-checkup"
  | "get-online"
  | "get-found"
  | "go-digital"
  | "know-your-numbers"
  | "digital-transformation";

export type ServicePackage = {
  id: ServiceId;
  name: string;
  journeyStage?: "Get Online" | "Go Digital" | "Grow With Data" | "Start here";
  bestFor: string;
  summary: string;
  delivers: string[];
  pricing: {
    label: string;
    note?: string;
  };
  featured?: boolean;
  homepagePreview?: boolean;
  examples?: Array<{ from: string; to: string }>;
};

export const services: ServicePackage[] = [
  {
    id: "digital-checkup",
    name: "Free Digital Checkup",
    journeyStage: "Start here",
    bestFor: "Businesses unsure where to start with digitization.",
    summary:
      "A practical assessment of your online presence, operations, and data — with a NAKI Digital Score and clear next steps.",
    delivers: [
      "Digital assessment",
      "NAKI Digital Score",
      "Identification of digital gaps",
      "Practical recommendations",
    ],
    pricing: {
      label: "FREE",
      note: "The easiest way to start working with NAKI.",
    },
    featured: true,
    homepagePreview: true,
  },
  {
    id: "get-online",
    name: "Get Online",
    journeyStage: "Get Online",
    bestFor: "Businesses with little or no online presence.",
    summary:
      "A professional online presence so customers can find you, contact you, and trust your business.",
    delivers: [
      "Professional business website",
      "Google Business setup assistance",
      "Professional business email setup",
      "Basic SEO",
      "Contact forms",
      "WhatsApp integration",
      "Analytics setup",
    ],
    pricing: {
      label: "Starting from KSh 25K–50K",
      note: "Final pricing depends on project scope.",
    },
    homepagePreview: true,
  },
  {
    id: "get-found",
    name: "Get Found",
    journeyStage: "Get Online",
    bestFor: "Businesses already online but struggling with visibility.",
    summary:
      "Improve how customers discover your business through search and local presence.",
    delivers: [
      "SEO audit",
      "Keyword research",
      "On-page SEO",
      "Google presence optimization",
      "Analytics setup",
      "Search performance recommendations",
    ],
    pricing: {
      label: "Starting from KSh 15K–30K setup",
      note: "Optional monthly support available. Final pricing depends on scope.",
    },
  },
  {
    id: "go-digital",
    name: "Go Digital",
    journeyStage: "Go Digital",
    bestFor: "Businesses relying heavily on paperwork and manual processes.",
    summary:
      "Turn paper forms, notebooks, and repetitive admin into simple digital systems your team can actually use.",
    delivers: [
      "Business process assessment",
      "Digitization of forms and records",
      "Database/spreadsheet setup",
      "Digital workflows",
      "Workflow automation",
      "Staff handover/training where appropriate",
    ],
    pricing: {
      label: "Starting from KSh 30K+",
      note: "Complex digitization projects begin with an assessment before quotation.",
    },
    homepagePreview: true,
    examples: [
      { from: "Paper customer registration", to: "Digital customer form" },
      { from: "Paper appointment book", to: "Digital booking records" },
      { from: "Filing cabinet", to: "Searchable digital records" },
      { from: "Manual monthly reports", to: "Automated reporting" },
    ],
  },
  {
    id: "know-your-numbers",
    name: "Know Your Numbers",
    journeyStage: "Grow With Data",
    bestFor: "Businesses collecting data but not using it effectively.",
    summary:
      "Your business already has valuable data. NAKI helps you understand what it's telling you.",
    delivers: [
      "Data cleaning",
      "KPI definition",
      "Dashboards",
      "Reporting",
      "Business insights",
    ],
    pricing: {
      label: "Starting from KSh 20K+",
      note: "Final pricing depends on project scope.",
    },
    homepagePreview: true,
  },
  {
    id: "digital-transformation",
    name: "Digital Transformation",
    bestFor: "Businesses needing several NAKI services.",
    summary:
      "A joined-up path from online presence to digitization, automation, and better decisions.",
    delivers: [
      "Online presence",
      "Process digitization",
      "Automation",
      "Data and analytics",
      "Digital transformation roadmap",
    ],
    pricing: {
      label: "Custom quote",
      note: "Starting around KSh 75K+ depending on scope.",
    },
  },
];

export function getHomepageServices() {
  return services.filter((service) => service.homepagePreview);
}

export function getServiceById(id: ServiceId) {
  return services.find((service) => service.id === id);
}
