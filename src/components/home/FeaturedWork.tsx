import Link from "next/link";
import { getFeaturedProjects } from "@/data/projects";
import { routes } from "@/config/site";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function FeaturedWork() {
  const featured = getFeaturedProjects();

  return (
    <section
      className="border-b border-border bg-muted-background/50 py-16 sm:py-20"
      aria-labelledby="featured-work-heading"
    >
      <Container>
        <SectionHeading
          id="featured-work-heading"
          eyebrow="Our Work"
          title="See how digital change looks in practice"
          description="These are NAKI concept projects designed to demonstrate real business transformations — clearly labeled, with no fake client claims."
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {featured.map((project) => (
            <article
              key={project.slug}
              className="flex flex-col border border-border bg-card p-6 sm:p-7"
            >
              <Badge tone="neutral">{project.conceptLabel}</Badge>
              <h3 className="mt-4 font-display text-2xl text-balance">
                <Link
                  href={`${routes.work}/${project.slug}`}
                  className="transition-colors hover:text-naki-green-muted"
                >
                  {project.title}
                </Link>
              </h3>
              <p className="mt-3 text-sm text-muted text-pretty">
                {project.summary}
              </p>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">
                    Before
                  </p>
                  <ul className="mt-2 space-y-1.5 text-sm text-foreground/85">
                    {project.transformation.before.slice(0, 3).map((item) => (
                      <li key={item}>· {item}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">
                    After
                  </p>
                  <ul className="mt-2 space-y-1.5 text-sm text-foreground/85">
                    {project.transformation.after.slice(0, 3).map((item) => (
                      <li key={item}>· {item}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <p className="mt-5 text-sm font-medium text-naki-green-dark">
                Services: {project.services.join(" + ")}
              </p>

              <div className="mt-6">
                <Link
                  href={`${routes.work}/${project.slug}`}
                  className="text-sm font-semibold text-naki-green underline-offset-2 hover:underline"
                >
                  View project
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10">
          <Button href={routes.work} variant="secondary">
            Explore our work
          </Button>
        </div>
      </Container>
    </section>
  );
}
