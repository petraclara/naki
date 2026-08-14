import { JsonLd } from "@/components/seo/JsonLd";
import {
  buildOrganizationJsonLd,
  buildWebsiteJsonLd,
  buildServiceCatalogJsonLd,
} from "@/lib/seo";

/** Sitewide structured data for local/professional SEO. */
export function SiteJsonLd() {
  return (
    <>
      <JsonLd data={buildOrganizationJsonLd()} />
      <JsonLd data={buildWebsiteJsonLd()} />
      <JsonLd data={buildServiceCatalogJsonLd()} />
    </>
  );
}
