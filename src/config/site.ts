import { business } from "./business";

/**
 * Site-wide SEO defaults and route path constants.
 */

export const siteConfig = {
  name: business.name,
  url: business.url,
  locale: "en_KE",
  defaultTitle: "NAKI | Digital Solutions for Growing Businesses in Kenya",
  titleTemplate: "%s | NAKI",
  defaultDescription:
    "NAKI helps businesses in Kenya build their online presence, improve SEO, digitize paperwork and manual processes, and turn business data into actionable insights.",
  ogImagePath: "/opengraph-image",
  twitterHandle: "",
} as const;

export const routes = {
  home: "/",
  services: "/services",
  digitalCheckup: "/digital-checkup",
  work: "/work",
  about: "/about",
  contact: "/contact",
  insights: "/insights",
  privacy: "/privacy",
  terms: "/terms",
} as const;

export type AppRoute = (typeof routes)[keyof typeof routes];
