import Link from "next/link";
import { business } from "@/config/business";
import { routes } from "@/config/site";
import { principles } from "@/data/principles";
import { processSteps } from "@/data/process-steps";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { CtaGroup } from "@/components/ui/CtaGroup";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "About NAKI — Practical Digital Solutions for Growing Businesses",
  description:
    "NAKI makes digital transformation practical and accessible for growing businesses in Kenya. We start with the business problem, then recommend the right digital solution.",
  path: routes.about,
});

export default function AboutPage() {
  return (
    <main>
      <section className="border-b border-border bg-[radial-gradient(ellipse_at_top_left,_rgba(45,90,78,0.10),_transparent_50%)] py-16 sm:py-20">
        <Container>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-naki-green-muted">
            About
          </p>
          <h1 className="max-w-3xl font-display text-4xl text-balance sm:text-5xl">
            Digital transformation made practical
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-muted text-pretty">
            NAKI exists to make digital change accessible for growing
            businesses. Many businesses know technology could improve their
            operations — they just don&apos;t know where to begin.
          </p>
        </Container>
      </section>

      <section className="border-b border-border py-14 sm:py-16">
        <Container className="max-w-3xl">
          <h2 className="font-display text-2xl sm:text-3xl">
            We start with the business problem
          </h2>
          <p className="mt-4 text-base text-muted text-pretty">
            {business.positioning} Instead of leading with tools and
            technologies, NAKI begins with how your business works today, then
            recommends an appropriate digital solution.
          </p>
          <p className="mt-4 text-base text-muted text-pretty">
            {business.serviceAreaDescription}
          </p>
        </Container>
      </section>

      <section className="border-b border-border bg-card/50 py-14 sm:py-16">
        <Container>
          <h2 className="font-display text-2xl sm:text-3xl">Our principles</h2>
          <ul className="mt-8 grid gap-6 sm:grid-cols-2">
            {principles.map((principle) => (
              <li
                key={principle.title}
                className="border-l-2 border-naki-green/30 pl-4"
              >
                <h3 className="font-display text-xl">{principle.title}</h3>
                <p className="mt-2 text-sm text-muted">{principle.description}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="border-b border-border py-14 sm:py-16">
        <Container>
          <h2 className="font-display text-2xl sm:text-3xl">How we work</h2>
          <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step) => (
              <li key={step.step}>
                <p className="font-display text-3xl text-naki-green/25">
                  {String(step.step).padStart(2, "0")}
                </p>
                <h3 className="mt-2 font-display text-xl">{step.title}</h3>
                <p className="mt-2 text-sm text-muted">{step.description}</p>
              </li>
            ))}
          </ol>
          <p className="mt-8 text-sm text-muted">
            The{" "}
            <Link
              href={routes.digitalCheckup}
              className="font-semibold text-naki-green underline-offset-2 hover:underline"
            >
              Free Digital Checkup
            </Link>{" "}
            is often the simplest place to start.
          </p>
        </Container>
      </section>

      <section className="py-14 sm:py-16">
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-3xl text-balance">
              Explore what NAKI can do for your business
            </h2>
            <p className="mt-4 text-muted text-pretty">
              See our services, or begin with a Free Digital Checkup.
            </p>
            <CtaGroup
              className="mt-8"
              align="center"
              primaryHref={routes.digitalCheckup}
              primaryLabel="Get Your Free Digital Checkup"
              secondaryHref={routes.services}
              secondaryLabel="Explore Our Services"
              trackPrimaryAs="digital_checkup_click"
            />
            <div className="mt-6">
              <Button href={routes.contact} variant="ghost" size="sm">
                Contact NAKI
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
