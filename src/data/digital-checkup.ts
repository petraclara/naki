export const checkupEvaluationAreas = [
  "Online presence",
  "Search visibility",
  "Paper/manual processes",
  "Business records",
  "Repetitive tasks",
  "Data collection",
  "Reporting",
  "Current digital tools",
] as const;

export const digitalScoreCategories = [
  {
    id: "online-presence",
    name: "Online Presence",
    description: "Website, profiles, and how customers find and contact you.",
  },
  {
    id: "digital-operations",
    name: "Digital Operations",
    description: "Forms, records, workflows, and day-to-day digital tools.",
  },
  {
    id: "data-analytics",
    name: "Data & Analytics",
    description: "Whether you collect, organise, and use business information.",
  },
  {
    id: "digital-readiness",
    name: "Digital Readiness",
    description: "How prepared your team and processes are for the next step.",
  },
] as const;

export const checkupOutcomes = [
  "A NAKI Digital Score out of 100 across four categories",
  "Clarity on your biggest digital gaps",
  "3 practical recommendations you can act on",
] as const;

export const businessTypeSuggestions = [
  "Restaurant",
  "Salon / Barbershop",
  "Clinic",
  "Hotel / Guest house",
  "Tour business",
  "Retail",
  "Professional services",
  "Training centre",
  "School",
  "Property business",
  "NGO",
  "Other SME",
] as const;
