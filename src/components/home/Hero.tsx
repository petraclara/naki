import { business } from "@/config/business";
import { routes } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { CtaGroup } from "@/components/ui/CtaGroup";

export function Hero() {
  return (
    <section
      className="relative overflow-hidden border-b border-border"
      aria-labelledby="hero-heading"
    >
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(45,90,78,0.12),_transparent_55%),radial-gradient(ellipse_at_bottom_left,_rgba(196,123,43,0.08),_transparent_50%)]" />
        <div className="absolute inset-0 opacity-[0.35] [background-image:linear-gradient(to_right,rgba(26,60,52,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(26,60,52,0.04)_1px,transparent_1px)] [background-size:48px_48px]" />
      </div>

      <Container className="relative py-20 sm:py-28 lg:py-32">
        <div className="max-w-3xl animate-[fade-up_0.7s_ease-out]">
          <p className="font-display text-4xl tracking-tight text-naki-green sm:text-5xl">
            {business.name}
          </p>
          <h1
            id="hero-heading"
            className="mt-5 font-display text-4xl text-balance sm:text-5xl lg:text-6xl"
          >
            {business.tagline}
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-muted text-pretty sm:text-xl">
            {business.positioning}
          </p>

          <CtaGroup
            className="mt-10"
            primaryHref={routes.digitalCheckup}
            primaryLabel="Get Your Free Digital Checkup"
            secondaryHref={routes.services}
            secondaryLabel="Explore Our Services"
            trackPrimaryAs="digital_checkup_click"
          />

          <p className="mt-8 text-sm font-medium text-naki-green-muted">
            {business.trustMessage}
          </p>
        </div>
      </Container>
    </section>
  );
}
