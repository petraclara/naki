import { projects } from "@/data/projects";
import { PortfolioViewTracker } from "@/components/analytics/TrackView";
import { ProjectCard } from "@/components/portfolio/ProjectCard";
import { Container } from "@/components/ui/Container";
import { CtaGroup } from "@/components/ui/CtaGroup";
import { routes } from "@/config/site";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Our Work — Digital Solutions Concept Projects",
  description:
    "See how NAKI helps businesses get online, digitize paper processes, and grow with data. Concept projects include Savanna Table and paper-to-digital business insights.",
  path: routes.work,
});

export default function WorkPage() {
  return (
    <main>
      <PortfolioViewTracker />
      <section className="border-b border-border bg-[radial-gradient(ellipse_at_top_left,_rgba(45,90,78,0.10),_transparent_50%)] py-16 sm:py-20">
        <Container>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-naki-green-muted">
            Our Work
          </p>
          <h1 className="max-w-3xl font-display text-4xl text-balance sm:text-5xl">
            Practical examples of digital change
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-muted text-pretty">
            These concept projects show how NAKI approaches real business
            problems — online presence, digitization, and clearer decisions.
            Each is clearly labeled. No fake clients or invented results.
          </p>
        </Container>
      </section>

      <section className="py-14 sm:py-16" aria-label="Projects">
        <Container>
          <div className="grid gap-6 lg:grid-cols-2">
            {projects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </Container>
      </section>

      <section className="border-t border-border bg-muted-background/40 py-14">
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-3xl text-balance">
              Have a similar challenge?
            </h2>
            <p className="mt-4 text-muted text-pretty">
              Start with a Free Digital Checkup, or message NAKI to discuss a
              project for your business.
            </p>
            <CtaGroup
              className="mt-8"
              align="center"
              primaryHref={routes.digitalCheckup}
              primaryLabel="Get Your Free Digital Checkup"
              showWhatsApp
              whatsappIntent="portfolio"
              trackPrimaryAs="digital_checkup_click"
            />
          </div>
        </Container>
      </section>
    </main>
  );
}
