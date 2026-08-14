import Link from "next/link";
import { business } from "@/config/business";
import { routes } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <main className="flex flex-1 items-center py-20">
      <Container className="text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-naki-green-muted">
          404
        </p>
        <h1 className="mt-3 font-display text-4xl">Page not found</h1>
        <p className="mx-auto mt-4 max-w-md text-muted">
          That page doesn&apos;t exist. Head back to {business.name} or start a
          Free Digital Checkup.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button href={routes.home} variant="primary">
            Go home
          </Button>
          <Button href={routes.digitalCheckup} variant="secondary">
            Free Digital Checkup
          </Button>
        </div>
        <p className="mt-6 text-sm text-muted">
          <Link
            href={routes.contact}
            className="font-semibold text-naki-green underline-offset-2 hover:underline"
          >
            Contact NAKI
          </Link>
        </p>
      </Container>
    </main>
  );
}
