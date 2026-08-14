import Link from "next/link";
import type { ServicePackage } from "@/data/services";
import { routes } from "@/config/site";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

type ServiceCardProps = {
  service: ServicePackage;
  featured?: boolean;
};

export function ServiceCard({ service, featured = false }: ServiceCardProps) {
  const isCheckup = service.id === "digital-checkup";
  const ctaHref = isCheckup ? routes.digitalCheckup : routes.contact;
  const ctaLabel = isCheckup
    ? "Start Free Digital Checkup"
    : "Discuss this service";

  return (
    <article
      id={service.id}
      className={cn(
        "scroll-mt-28 border bg-card p-6 sm:p-8",
        featured
          ? "border-naki-amber/40 ring-1 ring-naki-amber/20"
          : "border-border",
      )}
    >
      <div className="flex flex-wrap items-center gap-2">
        {service.journeyStage ? (
          <Badge tone={isCheckup ? "amber" : "green"}>
            {service.journeyStage}
          </Badge>
        ) : null}
        {isCheckup ? <Badge tone="amber">Free to start</Badge> : null}
      </div>

      <h2 className="mt-4 font-display text-2xl sm:text-3xl">{service.name}</h2>
      <p className="mt-3 text-base text-muted text-pretty">{service.summary}</p>

      <p className="mt-5 text-sm font-medium text-naki-green-dark">
        Best for: {service.bestFor}
      </p>

      <div className="mt-6">
        <h3 className="text-sm font-semibold uppercase tracking-[0.12em] text-muted">
          What NAKI delivers
        </h3>
        <ul className="mt-3 grid gap-2 sm:grid-cols-2">
          {service.delivers.map((item) => (
            <li
              key={item}
              className="flex gap-2 text-sm text-foreground/90"
            >
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-naki-green" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {service.examples && service.examples.length > 0 ? (
        <div className="mt-8 border-t border-border pt-6">
          <h3 className="text-sm font-semibold uppercase tracking-[0.12em] text-muted">
            What this can look like
          </h3>
          <ul className="mt-4 space-y-3">
            {service.examples.map((example) => (
              <li
                key={`${example.from}-${example.to}`}
                className="grid gap-1 text-sm sm:grid-cols-[1fr_auto_1fr] sm:items-center sm:gap-3"
              >
                <span className="text-muted">{example.from}</span>
                <span className="hidden text-naki-amber sm:inline" aria-hidden="true">
                  →
                </span>
                <span className="font-medium text-naki-green-dark">
                  <span className="mr-2 text-naki-amber sm:hidden" aria-hidden="true">
                    →
                  </span>
                  {example.to}
                </span>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <div className="mt-8 flex flex-col gap-4 border-t border-border pt-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-lg font-semibold text-foreground">
            {service.pricing.label}
          </p>
          {service.pricing.note ? (
            <p className="mt-1 max-w-md text-sm text-muted">
              {service.pricing.note}
            </p>
          ) : null}
        </div>
        <Button
          href={ctaHref}
          variant={isCheckup ? "accent" : "secondary"}
          size="sm"
        >
          {ctaLabel}
        </Button>
      </div>

      {!isCheckup ? (
        <p className="mt-4 text-sm text-muted">
          Not sure if this is the right fit?{" "}
          <Link
            href={routes.digitalCheckup}
            className="font-semibold text-naki-green underline-offset-2 hover:underline"
          >
            Start with a Free Digital Checkup
          </Link>
          .
        </p>
      ) : null}
    </article>
  );
}
