import { business } from "@/config/business";
import { routes } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { CtaGroup } from "@/components/ui/CtaGroup";

export function FinalCta() {
  return (
    <section
      className="relative overflow-hidden py-16 sm:py-20"
      aria-labelledby="final-cta-heading"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(26,60,52,0.12),_transparent_65%)]"
        aria-hidden="true"
      />
      <Container className="relative">
        <div className="mx-auto max-w-2xl text-center">
          <h2
            id="final-cta-heading"
            className="font-display text-3xl text-balance sm:text-4xl"
          >
            Ready to take your business digital?
          </h2>
          <p className="mt-4 text-base text-muted text-pretty sm:text-lg">
            Start with a Free Digital Checkup. We&apos;ll help you understand
            where you are, what matters most, and what to do next.
          </p>
          <CtaGroup
            className="mt-8"
            align="center"
            primaryHref={routes.digitalCheckup}
            primaryLabel="Get Your Free Digital Checkup"
            showWhatsApp
            whatsappIntent="digital-checkup"
            whatsappLabel="WhatsApp NAKI"
            trackPrimaryAs="digital_checkup_click"
          />
          <p className="mt-6 text-sm text-muted">{business.trustMessage}</p>
        </div>
      </Container>
    </section>
  );
}
