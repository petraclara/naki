import { futureInsightTopics } from "@/data/insights";
import { routes } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { buildMetadata } from "@/lib/seo";
import Link from "next/link";

export const metadata = buildMetadata({
  title: "Insights — Practical Digital Guidance for Growing Businesses",
  description:
    "Future home for practical NAKI articles on getting online, digitizing records, SEO basics, and using business data — written for growing businesses in Kenya.",
  path: routes.insights,
});

export default function InsightsPage() {
  return (
    <main>
      <section className="border-b border-border py-16 sm:py-20">
        <Container>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-naki-green-muted">
            Insights
          </p>
          <h1 className="max-w-3xl font-display text-4xl text-balance sm:text-5xl">
            Practical guidance is coming soon
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-muted text-pretty">
            This section is reserved for useful articles — not generic AI filler.
            When published, topics will help growing businesses get online, reduce
            paperwork, and use their data better.
          </p>
        </Container>
      </section>

      <section className="py-14 sm:py-16">
        <Container>
          <h2 className="font-display text-2xl">Planned topics</h2>
          <ul className="mt-6 max-w-2xl space-y-3">
            {futureInsightTopics.map((topic) => (
              <li
                key={topic}
                className="border-l-2 border-border pl-4 text-sm text-foreground/85"
              >
                {topic}
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-wrap gap-3">
            <Button href={routes.digitalCheckup} variant="primary">
              Get a Free Digital Checkup
            </Button>
            <Button href={routes.services} variant="secondary">
              Explore services
            </Button>
          </div>
          <p className="mt-4 text-sm text-muted">
            Looking for help now?{" "}
            <Link
              href={routes.contact}
              className="font-semibold text-naki-green underline-offset-2 hover:underline"
            >
              Contact NAKI
            </Link>
            .
          </p>
        </Container>
      </section>
    </main>
  );
}
