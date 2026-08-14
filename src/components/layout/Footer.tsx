import Link from "next/link";
import { business } from "@/config/business";
import { footerNav, legalNav } from "@/config/navigation";
import { Container } from "@/components/ui/Container";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { WhatsAppTextLink } from "@/components/ui/WhatsAppTextLink";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-border bg-naki-green-dark text-white">
      <Container className="py-14 sm:py-16">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="font-display text-3xl tracking-tight">{business.name}</p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/75">
              {business.shortStatement}
            </p>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-white/55">
              Explore
            </p>
            <ul className="mt-4 space-y-2.5">
              {footerNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-white/85 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-white/55">
              Contact
            </p>
            <ul className="mt-4 space-y-3 text-sm text-white/85">
              <li>
                <a
                  href={`mailto:${business.email}`}
                  className="transition-colors hover:text-white"
                >
                  {business.email}
                </a>
              </li>
              {business.phone ? (
                <li>
                  <a
                    href={`tel:+${business.phone.replace(/^\+/, "")}`}
                    className="transition-colors hover:text-white"
                  >
                    +{business.phone.replace(/^\+/, "")}
                  </a>
                </li>
              ) : null}
              <li className="text-white/65">
                WhatsApp:{" "}
                <WhatsAppTextLink
                  intent="general"
                  source="footer_number"
                  showNumber
                  className="text-white/85 hover:text-white"
                />
              </li>
              <li className="pt-1">
                <WhatsAppButton intent="general" size="sm" source="footer">
                  Message on WhatsApp
                </WhatsAppButton>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-white/50">
            © {year} {business.name}. {business.serviceAreaDescription}
          </p>
          <ul className="flex flex-wrap gap-4">
            {legalNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-xs text-white/55 transition-colors hover:text-white"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </footer>
  );
}
