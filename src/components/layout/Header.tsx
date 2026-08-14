"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { business } from "@/config/business";
import { mainNav, primaryNavCta } from "@/config/navigation";
import { MobileNav } from "@/components/layout/MobileNav";
import { Container } from "@/components/ui/Container";
import { TrackedLinkButton } from "@/components/ui/TrackedLinkButton";
import { analyticsEvents } from "@/lib/analytics";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-background/90 backdrop-blur-md">
      <Container className="flex h-16 items-center justify-between gap-4 sm:h-[4.25rem]">
        <Link
          href="/"
          className="font-display text-2xl tracking-tight text-naki-green-dark"
          aria-label={`${business.name} home`}
        >
          {business.name}
        </Link>

        <nav
          className="hidden items-center gap-1 lg:flex"
          aria-label="Primary"
        >
          {mainNav.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "inline-flex min-h-11 items-center rounded-md px-3 py-2 text-sm font-medium transition-colors",
                  active
                    ? "text-naki-green-dark"
                    : "text-muted hover:text-naki-green-dark",
                )}
                aria-current={active ? "page" : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:block">
          <TrackedLinkButton
            href={primaryNavCta.href}
            variant="primary"
            size="sm"
            event={analyticsEvents.digitalCheckupClick}
            params={{ source: "header" }}
          >
            {primaryNavCta.label}
          </TrackedLinkButton>
        </div>

        <MobileNav />
      </Container>
    </header>
  );
}
