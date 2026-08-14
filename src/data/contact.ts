export const contactServiceOptions = [
  { value: "digital-checkup", label: "Free Digital Checkup" },
  { value: "get-online", label: "Get Online" },
  { value: "get-found", label: "Get Found" },
  { value: "go-digital", label: "Go Digital" },
  { value: "know-your-numbers", label: "Know Your Numbers" },
  { value: "digital-transformation", label: "Digital Transformation" },
  { value: "not-sure", label: "Not Sure" },
] as const;

export type ContactServiceValue =
  (typeof contactServiceOptions)[number]["value"];
