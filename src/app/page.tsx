import dynamic from "next/dynamic";
import Hero from "@/components/Hero";

const WorkShowcase = dynamic(() => import("@/components/WorkShowcase"));
const SystemsSpotlight = dynamic(() => import("@/components/SystemsSpotlight"));
const ExperienceSection = dynamic(() => import("@/components/ExperienceSection"));
const SkillsAndPhilosophy = dynamic(() => import("@/components/SkillsAndPhilosophy"));
const ContactSection = dynamic(() => import("@/components/ContactSection"));

export default function Page() {
  return (
    <>
      <Hero />
      <WorkShowcase />
      <SystemsSpotlight />
      <ExperienceSection />
      <SkillsAndPhilosophy />
      <ContactSection />
    </>
  );
}
