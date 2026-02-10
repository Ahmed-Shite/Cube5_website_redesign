import { HeroSection } from "@/components/home/hero";
import { CapabilitiesBar } from "@/components/home/capabilities-bar";
import { SolutionsSection } from "@/components/home/solutions";
import { VideoSection } from "@/components/home/videos";
import { WhySection } from "@/components/home/why-cube5";
import { CTASection } from "@/components/home/cta";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CapabilitiesBar />
      <SolutionsSection />
      <VideoSection />
      <WhySection />
      <CTASection />
    </>
  );
}
