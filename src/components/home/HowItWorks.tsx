import Link from "next/link";
import { processSection, processSteps } from "@/data/process-steps";
import { routes } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function HowItWorks() {
  return (
    <section
      className="border-b border-border py-16 sm:py-20"
      aria-labelledby="how-it-works-heading"
    >
      <Container>
        <SectionHeading
          id="how-it-works-heading"
          eyebrow="Process"
          title={processSection.title}
          description={processSection.description}
        />

        <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((item) => (
            <li key={item.step} className="relative">
              <p className="font-display text-4xl text-naki-green/25">
                {String(item.step).padStart(2, "0")}
              </p>
              <h3 className="mt-3 font-display text-xl">{item.title}</h3>
              <p className="mt-2 text-sm text-muted text-pretty">
                {item.description}
              </p>
            </li>
          ))}
        </ol>

        <p className="mt-12 max-w-2xl text-base text-foreground/90">
          Not sure where you stand?{" "}
          <Link
            href={routes.digitalCheckup}
            className="font-semibold text-naki-green underline-offset-2 hover:underline"
          >
            Get your Free Digital Checkup
          </Link>{" "}
          and receive a clear view of your digital gaps and next steps.
        </p>
      </Container>
    </section>
  );
}
