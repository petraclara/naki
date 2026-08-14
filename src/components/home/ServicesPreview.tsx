import Link from "next/link";
import { business } from "@/config/business";
import { routes } from "@/config/site";
import { getHomepageServices } from "@/data/services";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ServicesPreview() {
  const previewServices = getHomepageServices();

  return (
    <section
      className="border-b border-border bg-card/60 py-16 sm:py-20"
      aria-labelledby="services-preview-heading"
    >
      <Container>
        <SectionHeading
          id="services-preview-heading"
          eyebrow="Services"
          title="Get Online. Go Digital. Grow With Data."
          description={business.supportingMessage}
        />

        <ol className="mt-8 flex flex-wrap items-center gap-2 text-sm font-semibold text-naki-green-muted sm:gap-3">
          {business.customerJourney.map((stage, index) => (
            <li key={stage} className="flex items-center gap-2 sm:gap-3">
              {index > 0 ? (
                <span className="text-border" aria-hidden="true">
                  →
                </span>
              ) : null}
              <span>{stage}</span>
            </li>
          ))}
        </ol>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {previewServices.map((service) => (
            <article
              key={service.id}
              className="flex flex-col border border-border bg-background p-6 transition-colors hover:border-naki-green/30 sm:p-7"
            >
              <div className="flex flex-wrap items-center gap-2">
                {service.journeyStage ? (
                  <Badge tone={service.id === "digital-checkup" ? "amber" : "green"}>
                    {service.journeyStage}
                  </Badge>
                ) : null}
                {service.pricing.label === "FREE" ? (
                  <Badge tone="amber">Free</Badge>
                ) : null}
              </div>
              <h3 className="mt-4 font-display text-2xl">{service.name}</h3>
              <p className="mt-3 text-sm text-muted text-pretty">
                {service.summary}
              </p>
              <p className="mt-4 text-sm font-medium text-naki-green-dark">
                Best for: {service.bestFor}
              </p>
              <p className="mt-auto pt-5 text-sm font-semibold text-foreground">
                {service.pricing.label}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-10">
          <Button href={routes.services} variant="secondary">
            View all services
          </Button>
          <p className="mt-3 text-sm text-muted">
            Prefer a conversation first?{" "}
            <Link
              href={routes.digitalCheckup}
              className="font-semibold text-naki-green underline-offset-2 hover:underline"
            >
              Start with a Free Digital Checkup
            </Link>
            .
          </p>
        </div>
      </Container>
    </section>
  );
}
