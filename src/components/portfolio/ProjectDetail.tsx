import Link from "next/link";
import type { Project } from "@/data/projects";
import { getProjectDemoUrl } from "@/data/projects";
import { routes } from "@/config/site";
import { BeforeAfter } from "@/components/portfolio/BeforeAfter";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { CtaGroup } from "@/components/ui/CtaGroup";

type ProjectDetailProps = {
  project: Project;
};

export function ProjectDetail({ project }: ProjectDetailProps) {
  const demoUrl = getProjectDemoUrl(project);

  return (
    <article>
      <header className="border-b border-border bg-[radial-gradient(ellipse_at_top_right,_rgba(45,90,78,0.10),_transparent_50%)] py-14 sm:py-20">
        <Container>
          <p className="mb-4">
            <Link
              href={routes.work}
              className="text-sm font-medium text-naki-green-muted underline-offset-2 hover:underline"
            >
              ← Our Work
            </Link>
          </p>
          <Badge tone="neutral">{project.conceptLabel}</Badge>
          <h1 className="mt-4 max-w-3xl font-display text-3xl text-balance sm:text-4xl lg:text-5xl">
            {project.title}
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-muted text-pretty">
            {project.summary}
          </p>
          <p className="mt-5 text-sm font-semibold text-naki-green-dark">
            Services: {project.services.join(" + ")}
          </p>
          {demoUrl ? (
            <div className="mt-6">
              <Button
                href={demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
                size="sm"
              >
                View live demo
              </Button>
            </div>
          ) : project.demoUrlKey ? (
            <p className="mt-5 text-sm text-muted">
              Live demo link will appear here once configured in business
              settings.
            </p>
          ) : null}
        </Container>
      </header>

      <Container className="py-12 sm:py-16">
        <div className="mx-auto max-w-3xl space-y-12">
          <section aria-labelledby="challenge-heading">
            <h2 id="challenge-heading" className="font-display text-2xl">
              Challenge
            </h2>
            <p className="mt-3 text-base text-muted text-pretty">
              {project.challenge}
            </p>
          </section>

          <section aria-labelledby="solution-heading">
            <h2 id="solution-heading" className="font-display text-2xl">
              Solution
            </h2>
            <p className="mt-3 text-base text-muted text-pretty">
              {project.solution}
            </p>
          </section>

          <section aria-labelledby="transformation-heading">
            <h2 id="transformation-heading" className="font-display text-2xl">
              Transformation
            </h2>
            <div className="mt-5">
              <BeforeAfter
                before={project.transformation.before}
                after={project.transformation.after}
              />
            </div>
          </section>

          <section aria-labelledby="result-heading">
            <h2 id="result-heading" className="font-display text-2xl">
              Result
            </h2>
            <p className="mt-3 text-base text-muted text-pretty">
              {project.result}
            </p>
            <p className="mt-4 text-sm text-muted">
              This is a NAKI concept project created to demonstrate capability.
              It is not presented as a paying client case study.
            </p>
          </section>
        </div>
      </Container>

      <section className="border-t border-border bg-muted-background/40 py-14">
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-3xl text-balance">
              Discuss a similar project
            </h2>
            <p className="mt-4 text-muted text-pretty">
              Tell us about your business challenge — or start with a Free
              Digital Checkup.
            </p>
            <CtaGroup
              className="mt-8"
              align="center"
              primaryHref={routes.digitalCheckup}
              primaryLabel="Get Your Free Digital Checkup"
              secondaryHref={routes.contact}
              secondaryLabel="Contact NAKI"
              showWhatsApp
              whatsappIntent="portfolio"
              whatsappLabel="WhatsApp"
              trackPrimaryAs="digital_checkup_click"
            />
          </div>
        </Container>
      </section>
    </article>
  );
}
