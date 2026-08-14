import { business } from "@/config/business";
import { routes } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Privacy Policy",
  description:
    "Placeholder privacy policy for the NAKI website. Full legal terms will be published before collecting sensitive personal data at scale.",
  path: routes.privacy,
});

export default function PrivacyPage() {
  return (
    <main>
      <Container className="py-16 sm:py-20">
        <h1 className="font-display text-4xl">Privacy Policy</h1>
        <p className="mt-4 text-sm text-muted">Placeholder — to be finalized.</p>
        <div className="mt-8 max-w-2xl space-y-4 text-base text-muted text-pretty">
          <p>
            {business.name} (“we”) operates this website to share information
            about our digital solutions services and to receive enquiries from
            prospective customers.
          </p>
          <p>
            When you submit a contact or Free Digital Checkup form, we collect
            the details you provide (such as name, business name, email, phone,
            and message) so we can respond to your enquiry.
          </p>
          <p>
            We do not sell your information. Form submissions are handled through
            our configured delivery methods and used only to follow up on your
            request.
          </p>
          <p>
            This page is a placeholder for V1. A complete privacy policy will be
            published before broader data collection or marketing tooling is
            enabled. For privacy questions, contact{" "}
            <a
              href={`mailto:${business.email}`}
              className="font-semibold text-naki-green underline-offset-2 hover:underline"
            >
              {business.email}
            </a>
            .
          </p>
        </div>
      </Container>
    </main>
  );
}
