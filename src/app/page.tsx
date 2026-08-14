import { AboutTeaser } from "@/components/home/AboutTeaser";
import { FeaturedWork } from "@/components/home/FeaturedWork";
import { FinalCta } from "@/components/home/FinalCta";
import { Hero } from "@/components/home/Hero";
import { HowItWorks } from "@/components/home/HowItWorks";
import { ProblemSection } from "@/components/home/ProblemSection";
import { ServicesPreview } from "@/components/home/ServicesPreview";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "NAKI | Digital Solutions for Growing Businesses in Kenya",
  description:
    "NAKI helps businesses in Kenya build their online presence, improve SEO, digitize paperwork and manual processes, and turn business data into actionable insights.",
  path: "/",
  absoluteTitle: true,
});

export default function HomePage() {
  return (
    <main>
      <Hero />
      <ProblemSection />
      <ServicesPreview />
      <HowItWorks />
      <FeaturedWork />
      <AboutTeaser />
      <FinalCta />
    </main>
  );
}
