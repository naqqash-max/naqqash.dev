import CognitionHero from "@/components/cognition-hero";
import WorkIndex from "@/components/work-index";
import AboutSection from "@/components/about-section";
import CapabilitiesSection from "@/components/capabilities-section";
import JourneySection from "@/components/journey-section";
import ContactSection from "@/components/contact";
import CustomCursor from "@/components/custom-cursor";
import ScrollProgress from "@/components/scroll-progress";

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <CustomCursor />
      <CognitionHero />
      <WorkIndex />
      <AboutSection />
      <CapabilitiesSection />
      <JourneySection />
      <ContactSection />
    </>
  );
}
