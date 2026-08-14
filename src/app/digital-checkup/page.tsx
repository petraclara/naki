import {
  checkupEvaluationAreas,
  checkupOutcomes,
  digitalScoreCategories,
} from "@/data/digital-checkup";
import { DigitalCheckupForm } from "@/components/forms/DigitalCheckupForm";
import { Container } from "@/components/ui/Container";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { routes } from "@/config/site";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Free Digital Checkup for Growing Businesses",
  description:
    "Not sure where to begin with digitization? Start with a free NAKI Digital Checkup — get a Digital Score, gap analysis, and 3 practical recommendations for your business in Kenya.",
  path: routes.digitalCheckup,
});

export default function DigitalCheckupPage() {
  return (
    <main>
      <section className="border-b border-border bg-[radial-gradient(ellipse_at_top,_rgba(196,123,43,0.10),_transparent_55%)] py-16 sm:py-20">
        <Container>
          <div className="max-w-3xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-naki-amber-hover">
              Free Digital Checkup
            </p>
            <h1 className="font-display text-4xl text-balance sm:text-5xl">
              How Digital Is Your Business?
            </h1>
            <p className="mt-5 max-w-2xl text-lg text-muted text-pretty">
              Not sure where to begin? Start with a free NAKI Digital Checkup.
              We&apos;ll help you understand where you stand and what to do
              next — in plain business language.
            </p>
          </div>
        </Container>
      </section>

      <section className="border-b border-border py-14 sm:py-16">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl">
                What NAKI evaluates
              </h2>
              <p className="mt-3 max-w-xl text-muted text-pretty">
                We look at how your business works today — online and offline —
                so recommendations stay practical.
              </p>
              <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                {checkupEvaluationAreas.map((area) => (
                  <li
                    key={area}
                    className="border-l-2 border-naki-green/40 pl-3 text-sm text-foreground/90"
                  >
                    {area}
                  </li>
                ))}
              </ul>

              <h2 className="mt-12 font-display text-2xl sm:text-3xl">
                What you receive
              </h2>
              <ul className="mt-6 space-y-3">
                {checkupOutcomes.map((outcome) => (
                  <li key={outcome} className="flex gap-3 text-sm sm:text-base">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-naki-amber"
                      aria-hidden="true"
                    />
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-10 rounded-md border border-border bg-card p-5 sm:p-6">
                <h3 className="font-display text-xl">NAKI Digital Score</h3>
                <p className="mt-2 text-sm text-muted text-pretty">
                  A score out of 100 across four categories. Automated scoring
                  will be added later — for now, NAKI reviews your request and
                  follows up personally.
                </p>
                <ul className="mt-5 grid gap-4 sm:grid-cols-2">
                  {digitalScoreCategories.map((category) => (
                    <li key={category.id}>
                      <p className="text-sm font-semibold text-naki-green-dark">
                        {category.name}
                      </p>
                      <p className="mt-1 text-sm text-muted">
                        {category.description}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div id="checkup-form" className="scroll-mt-28">
              <div className="border border-border bg-card p-5 shadow-soft sm:p-7">
                <h2 className="font-display text-2xl">
                  Start My Free Digital Checkup
                </h2>
                <p className="mt-2 text-sm text-muted">
                  Share a few details about your business. NAKI will follow up
                  with your assessment.
                </p>
                <div className="mt-6">
                  <DigitalCheckupForm />
                </div>
              </div>

              <div className="mt-5 text-center sm:text-left">
                <p className="mb-3 text-sm text-muted">
                  Prefer WhatsApp?
                </p>
                <WhatsAppButton
                  intent="digital-checkup"
                  source="checkup_page"
                  variant="secondary"
                  size="sm"
                >
                  Request checkup on WhatsApp
                </WhatsAppButton>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
