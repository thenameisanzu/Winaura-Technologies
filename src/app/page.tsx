import { pageMeta } from "@/lib/seo";
import { Hero } from "@/components/home/Hero";
import { Intro } from "@/components/home/Intro";
import { ServicesGrid } from "@/components/home/ServicesGrid";
import { Why } from "@/components/home/Why";
import { ProcessPreview } from "@/components/home/ProcessPreview";
import { Audience } from "@/components/home/Audience";
import { InsightsPreview } from "@/components/home/InsightsPreview";
import { CTABand } from "@/components/ui/CTABand";

export const metadata = pageMeta("/");

// Home page = composition of independent sections (easy to reorder / remove)
export default function HomePage() {
  return (
    <>
      <Hero />
      <Intro />
      <ServicesGrid />
      <Why />
      <ProcessPreview />
      <Audience />
      <InsightsPreview />
      <CTABand />
    </>
  );
}
