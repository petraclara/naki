import { business } from "@/config/business";
import { principles } from "@/data/principles";
import { routes } from "@/config/site";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const whoWeHelp = [
  "Restaurants",
  "Salons",
  "Clinics",
  "Hotels",
  "Retail",
  "Professional services",
  "Schools",
  "NGOs",
  "Growing SMEs",
];

export function AboutTeaser() {
  return (
    <section
      className="border-b border-border py-16 sm:py-20"
      aria-labelledby="about-teaser-heading"
    >
      <Container>
        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
          <div>
            <SectionHeading
              id="about-teaser-heading"
              eyebrow="About NAKI"
              title="Digital transformation made practical"
              description="NAKI exists to make digital change accessible for growing businesses. We start with the business problem first, then recommend an appropriate digital solution."
            />
            <p className="mt-6 text-base text-muted text-pretty">
              {business.serviceAreaDescription}
            </p>
            <div className="mt-8">
              <Button href={routes.about} variant="secondary">
                About NAKI
              </Button>
            </div>
          </div>

          <div>
            <h3 className="font-display text-xl">Who we help</h3>
            <p className="mt-3 text-sm text-muted text-pretty">
              Small and growing businesses that want a clearer online presence,
              less paperwork, and better use of their data — including:
            </p>
            <p className="mt-4 text-sm leading-relaxed text-foreground/85">
              {whoWeHelp.join(" · ")}
            </p>

            <h3 className="mt-10 font-display text-xl">How we work</h3>
            <ul className="mt-4 space-y-4">
              {principles.map((principle) => (
                <li key={principle.title}>
                  <p className="font-semibold text-naki-green-dark">
                    {principle.title}
                  </p>
                  <p className="text-sm text-muted">{principle.description}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
