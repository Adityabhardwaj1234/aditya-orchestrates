import { Navbar } from "@/components/layout/Navbar";
import { SectionRail } from "@/components/layout/SectionRail";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { EcosystemSection } from "@/components/sections/EcosystemSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { PhilosophySection } from "@/components/sections/PhilosophySection";
import { WorkflowSection } from "@/components/sections/WorkflowSection";
import { JourneySection } from "@/components/sections/JourneySection";
import { ExploringSection } from "@/components/sections/ExploringSection";
import { ContactSection } from "@/components/sections/ContactSection";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <SectionRail />
      <main id="main-content">
        <HeroSection />
        <AboutSection />
        <EcosystemSection />
        <ProjectsSection />
        <PhilosophySection />
        <WorkflowSection />
        <JourneySection />
        <ExploringSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
