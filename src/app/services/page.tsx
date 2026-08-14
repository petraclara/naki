import { business } from "@/config/business";
import { routes } from "@/config/site";
import { services } from "@/data/services";
import { ServiceViewTracker } from "@/components/analytics/TrackView";
import { PricingNote } from "@/components/services/PricingNote";
import { ServiceList } from "@/components/services/ServiceList";
import { Container } from "@/components/ui/Container";
import { CtaGroup } from "@/components/ui/CtaGroup";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Digital Solutions & Services for Growing Businesses",
  description:
    "Explore NAKI services in Kenya: Free Digital Checkup, Get Online, Get Found, Go Digital, Know Your Numbers, and Digital Transformation for small businesses.",
  path: routes.services,
});

export default function ServicesPage() {
  return (
    <main>
      <ServiceViewTracker />
      <section className="border-b border-border bg-[radial-gradient(ellipse_at_top_left,_rgba(45,90,78,0.10),_transparent_50%)] py-16 sm:py-20">
        <Container>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-naki-green-muted">
            Services
          </p>
          <h1 className="font-display text-3xl text-balance sm:text-4xl lg:text-5xl">
            Practical digital solutions for growing businesses
          </h1>
          <p className="mt-4 max-w-2xl text-base text-muted text-pretty sm:text-lg">
            NAKI helps you get online, digitize manual processes, and turn
            business data into better decisions — starting with the problem,
            not the technology.
          </p>
          <p className="mt-6 max-w-2xl text-sm font-semibold text-naki-green-muted">
            {business.customerJourney.join(" → ")}
          </p>
          <PricingNote className="mt-6 max-w-2xl" />
        </Container>
      </section>

      <section className="py-14 sm:py-16" aria-label="Service packages">
        <Container>
          <nav aria-label="Jump to a service" className="mb-10">
            <ul className="flex flex-wrap gap-2">
              {services.map((service) => (
                <li key={service.id}>
                  <a
                    href={`#${service.id}`}
                    className="inline-flex rounded-md border border-border bg-card px-3 py-1.5 text-sm font-medium text-naki-green-dark transition-colors hover:border-naki-green/30"
                  >
                    {service.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <ServiceList services={services} />
        </Container>
      </section>

      <section className="border-t border-border bg-muted-background/40 py-14 sm:py-16">
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-3xl text-balance sm:text-4xl">
              Not sure which service you need?
            </h2>
            <p className="mt-4 text-base text-muted text-pretty">
              Start with a Free Digital Checkup. We&apos;ll assess where your
              business stands and recommend practical next steps.
            </p>
            <CtaGroup
              className="mt-8"
              align="center"
              primaryHref={routes.digitalCheckup}
              primaryLabel="Get Your Free Digital Checkup"
              secondaryHref={routes.contact}
              secondaryLabel="Contact NAKI"
              trackPrimaryAs="digital_checkup_click"
            />
          </div>
        </Container>
      </section>
    </main>
  );
}
