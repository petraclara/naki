import { business } from "@/config/business";
import { routes } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Terms of Use",
  description:
    "Placeholder terms of use for the NAKI website. Full legal terms will be published as the business grows.",
  path: routes.terms,
});

export default function TermsPage() {
  return (
    <main>
      <Container className="py-16 sm:py-20">
        <h1 className="font-display text-4xl">Terms of Use</h1>
        <p className="mt-4 text-sm text-muted">Placeholder — to be finalized.</p>
        <div className="mt-8 max-w-2xl space-y-4 text-base text-muted text-pretty">
          <p>
            By using the {business.name} website, you agree to use it for lawful
            purposes and to provide accurate information when submitting
            enquiries or Free Digital Checkup requests.
          </p>
          <p>
            Content on this website — including concept projects — is provided
            for information and demonstration. Concept projects are clearly
            labeled and are not presented as paid client case studies unless
            stated otherwise.
          </p>
          <p>
            Service descriptions and starting prices are guides only. Final
            project scope and pricing are confirmed in writing before work
            begins.
          </p>
          <p>
            This page is a placeholder for V1. Full terms will be published as
            needed. Questions:{" "}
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
