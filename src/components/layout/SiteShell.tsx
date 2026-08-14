import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileCtaBar } from "@/components/layout/MobileCtaBar";

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-card focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-naki-green-dark focus:shadow-soft"
      >
        Skip to main content
      </a>
      <Header />
      <div
        id="main-content"
        tabIndex={-1}
        className="flex flex-1 flex-col outline-none pb-safe-mobile-cta"
      >
        {children}
      </div>
      <Footer />
      <MobileCtaBar />
    </>
  );
}
