import { business } from "@/config/business";
import { routes } from "@/config/site";
import { ContactForm } from "@/components/forms/ContactForm";
import { Container } from "@/components/ui/Container";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { WhatsAppTextLink } from "@/components/ui/WhatsAppTextLink";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Contact NAKI — Digital Solutions for Growing Businesses",
  description:
    "Contact NAKI by WhatsApp, email, phone, or enquiry form. Ask about a Free Digital Checkup, websites, SEO, digitization, or business dashboards in Kenya.",
  path: routes.contact,
});

export default function ContactPage() {
  return (
    <main>
      <section className="border-b border-border bg-[radial-gradient(ellipse_at_top,_rgba(45,90,78,0.10),_transparent_55%)] py-16 sm:py-20">
        <Container>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-naki-green-muted">
            Contact
          </p>
          <h1 className="max-w-3xl font-display text-4xl text-balance sm:text-5xl">
            Let&apos;s talk about your business
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-muted text-pretty">
            Tell us what you&apos;re working on. If you&apos;re not sure where
            to start, choose &ldquo;Not Sure&rdquo; — we&apos;ll often point you
            toward a Free Digital Checkup.
          </p>
        </Container>
      </section>

      <section className="py-14 sm:py-16">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <aside className="space-y-8">
              <div>
                <h2 className="font-display text-2xl">Reach NAKI directly</h2>
                <ul className="mt-5 space-y-4 text-sm">
                  <li>
                    <p className="font-semibold text-naki-green-dark">Email</p>
                    <a
                      href={`mailto:${business.email}`}
                      className="text-muted underline-offset-2 hover:text-naki-green hover:underline"
                    >
                      {business.email}
                    </a>
                  </li>
                  <li>
                    <p className="font-semibold text-naki-green-dark">
                      WhatsApp
                    </p>
                    <WhatsAppTextLink
                      intent="general"
                      source="contact_number"
                      showNumber
                      className="text-muted hover:text-naki-green"
                    />
                  </li>
                  {business.phone ? (
                    <li>
                      <p className="font-semibold text-naki-green-dark">Phone</p>
                      <a
                        href={`tel:+${business.phone.replace(/^\+/, "")}`}
                        className="text-muted underline-offset-2 hover:text-naki-green hover:underline"
                      >
                        +{business.phone.replace(/^\+/, "")}
                      </a>
                    </li>
                  ) : null}
                  <li>
                    <p className="font-semibold text-naki-green-dark">
                      Service area
                    </p>
                    <p className="text-muted">{business.serviceAreaDescription}</p>
                  </li>
                </ul>
              </div>

              <WhatsAppButton intent="general" source="contact_page">
                Chat on WhatsApp
              </WhatsAppButton>
            </aside>

            <div className="border border-border bg-card p-5 shadow-soft sm:p-7">
              <h2 className="font-display text-2xl">Send an enquiry</h2>
              <p className="mt-2 text-sm text-muted">
                We&apos;ll follow up using your preferred details.
              </p>
              <div className="mt-6">
                <ContactForm />
              </div>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
