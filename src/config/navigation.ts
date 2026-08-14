import { routes } from "./site";

export type NavItem = {
  label: string;
  href: string;
};

/** Primary header / footer navigation */
export const mainNav: NavItem[] = [
  { label: "Home", href: routes.home },
  { label: "Services", href: routes.services },
  { label: "Our Work", href: routes.work },
  { label: "About", href: routes.about },
  { label: "Digital Checkup", href: routes.digitalCheckup },
  { label: "Contact", href: routes.contact },
];

/** Footer-only links (subset + legal) */
export const footerNav: NavItem[] = [
  { label: "Services", href: routes.services },
  { label: "Our Work", href: routes.work },
  { label: "Digital Checkup", href: routes.digitalCheckup },
  { label: "About", href: routes.about },
  { label: "Contact", href: routes.contact },
];

export const legalNav: NavItem[] = [
  { label: "Privacy Policy", href: routes.privacy },
  { label: "Terms", href: routes.terms },
];

/** Primary conversion CTA in the header */
export const primaryNavCta = {
  label: "Free Digital Checkup",
  href: routes.digitalCheckup,
} as const;
