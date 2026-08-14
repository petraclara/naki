import type { Metadata } from "next";
import { Fraunces, Manrope } from "next/font/google";
import { AnalyticsProvider } from "@/components/analytics/AnalyticsProvider";
import { SiteShell } from "@/components/layout/SiteShell";
import { SiteJsonLd } from "@/components/seo/SiteJsonLd";
import { business } from "@/config/business";
import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/seo";
import "@/styles/globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  ...buildMetadata({
    title: siteConfig.defaultTitle,
    description: siteConfig.defaultDescription,
    path: "/",
    absoluteTitle: true,
  }),
  applicationName: business.name,
  authors: [{ name: business.name }],
  creator: business.name,
  publisher: business.name,
  category: "business",
  keywords: [
    "digital solutions Kenya",
    "digital transformation small business",
    "website development Kenya",
    "SEO services Kenya",
    "business digitization",
    "paper to digital",
    "business dashboards Kenya",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-KE"
      className={`${manrope.variable} ${fraunces.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground font-sans">
        <AnalyticsProvider />
        <SiteJsonLd />
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
