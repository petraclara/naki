"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { mainNav, primaryNavCta } from "@/config/navigation";
import { TrackedLinkButton } from "@/components/ui/TrackedLinkButton";
import { analyticsEvents } from "@/lib/analytics";
import { cn } from "@/lib/utils";

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const panelId = useId();
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const openButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const openButton = openButtonRef.current;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      openButton?.focus();
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <div className="lg:hidden">
      <button
        ref={openButtonRef}
        type="button"
        className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-border bg-card text-naki-green"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((value) => !value)}
      >
        <MenuIcon open={open} />
      </button>

      {open ? (
        <div
          className="fixed inset-0 z-50 bg-naki-green-dark/40"
          aria-hidden="true"
          onClick={close}
        />
      ) : null}

      <div
        id={panelId}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        className={cn(
          "fixed inset-y-0 right-0 z-50 w-[min(100%,20rem)] flex-col bg-card shadow-soft",
          open ? "flex translate-x-0" : "hidden",
        )}
      >
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <p className="font-display text-lg text-naki-green-dark">Menu</p>
          <button
            ref={closeButtonRef}
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-md text-naki-green"
            aria-label="Close menu"
            onClick={close}
          >
            <MenuIcon open />
          </button>
        </div>

        <nav
          className="flex flex-1 flex-col gap-1 overflow-y-auto px-3 py-4"
          aria-label="Mobile"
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
                onClick={close}
                className={cn(
                  "min-h-11 rounded-md px-3 py-3 text-base font-medium transition-colors",
                  active
                    ? "bg-naki-green/8 text-naki-green-dark"
                    : "text-foreground hover:bg-muted-background",
                )}
                aria-current={active ? "page" : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-border p-4" onClick={close}>
          <TrackedLinkButton
            href={primaryNavCta.href}
            variant="primary"
            fullWidth
            event={analyticsEvents.digitalCheckupClick}
            params={{ source: "mobile_nav" }}
          >
            {primaryNavCta.label}
          </TrackedLinkButton>
        </div>
      </div>
    </div>
  );
}

function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
    >
      {open ? (
        <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
      ) : (
        <>
          <path strokeLinecap="round" d="M4 7h16" />
          <path strokeLinecap="round" d="M4 12h16" />
          <path strokeLinecap="round" d="M4 17h16" />
        </>
      )}
    </svg>
  );
}
