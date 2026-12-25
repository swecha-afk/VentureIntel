import Hero from "@/components/landing/Hero";
import DiscoverSection from "@/components/landing/DiscoverSection";
import PipelineSection from "@/components/landing/PipelineSection";
import ReportPreviewSection from "@/components/landing/ReportPreviewSection";
import IntelligenceSection from "@/components/landing/IntelligenceSection";
import FinalCTA from "@/components/landing/FinalCTA";

export default function LandingPage() {
  return (
    <>
      <Hero />
      <DiscoverSection />
      <PipelineSection />
      <ReportPreviewSection />
      <IntelligenceSection />
      <FinalCTA />
    </>
  );
}
