import type { Metadata } from "next";
import { business } from "@/config/business";
import { siteConfig } from "@/config/site";
import { services } from "@/data/services";
import { absoluteUrl } from "@/lib/utils";

type BuildMetadataInput = {
  title: string;
  description: string;
  path?: string;
  /** When true, use title as-is without "| NAKI" template */
  absoluteTitle?: boolean;
  /** Optional explicit OG image path. Defaults to generated /opengraph-image */
  ogImage?: string;
  noIndex?: boolean;
};

/**
 * Build consistent page metadata (title, description, canonical, Open Graph).
 */
export function buildMetadata({
  title,
  description,
  path = "/",
  absoluteTitle = false,
  ogImage,
  noIndex = false,
}: BuildMetadataInput): Metadata {
  const url = absoluteUrl(path);
  const ogImageUrl = absoluteUrl(ogImage || siteConfig.ogImagePath);
  const resolvedTitle =
    absoluteTitle || path === "/" ? title : `${title} | ${business.name}`;

  return {
    title: {
      absolute: resolvedTitle,
    },
    description,
    metadataBase: new URL(
      process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
        "http://localhost:3000",
    ),
    alternates: {
      canonical: url,
    },
    openGraph: {
      type: "website",
      locale: siteConfig.locale,
      url,
      siteName: business.name,
      title: resolvedTitle,
      description,
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: `${business.name} — ${business.tagline}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: resolvedTitle,
      description,
      images: [ogImageUrl],
    },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
  };
}

/**
 * ProfessionalService JSON-LD from central business config.
 * Omits street address when not configured.
 */
export function buildOrganizationJsonLd() {
  const sameAs = Object.values(business.social).filter(Boolean);

  const jsonLd: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${business.url}/#organization`,
    name: business.name,
    description: business.positioning,
    url: business.url,
    email: business.email,
    image: absoluteUrl(siteConfig.ogImagePath),
    areaServed: {
      "@type": "Country",
      name: business.serviceArea,
    },
    slogan: business.tagline,
    priceRange: "$$",
    knowsAbout: [
      "Digital transformation for small businesses",
      "Website development",
      "SEO",
      "Business process digitization",
      "Business dashboards and analytics",
    ],
  };

  if (business.phone) {
    jsonLd.telephone = `+${business.phone.replace(/^\+/, "")}`;
  }

  if (business.address.streetAddress) {
    jsonLd.address = {
      "@type": "PostalAddress",
      streetAddress: business.address.streetAddress,
      addressLocality: business.address.addressLocality,
      addressRegion: business.address.addressRegion,
      addressCountry: business.address.addressCountry,
    };
  } else {
    jsonLd.address = {
      "@type": "PostalAddress",
      addressCountry: business.address.addressCountry,
    };
  }

  if (sameAs.length > 0) {
    jsonLd.sameAs = sameAs;
  }

  return jsonLd;
}

export function buildWebsiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${business.url}/#website`,
    name: business.name,
    url: business.url,
    description: siteConfig.defaultDescription,
    publisher: {
      "@id": `${business.url}/#organization`,
    },
    inLanguage: "en-KE",
  };
}

export function buildServiceCatalogJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "OfferCatalog",
    name: "NAKI Digital Solutions",
    itemListElement: services.map((service, index) => ({
      "@type": "Offer",
      position: index + 1,
      itemOffered: {
        "@type": "Service",
        name: service.name,
        description: service.summary,
        provider: {
          "@id": `${business.url}/#organization`,
        },
        areaServed: business.serviceArea,
      },
    })),
  };
}
