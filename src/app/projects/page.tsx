import type { Metadata } from "next";
import { ScrollProgress } from "@/components/ScrollProgress";
import { Navbar } from "@/components/Navbar";
import { GlassOrbBackground } from "@/components/GlassOrbBackground";
import { ProjectsSection } from "@/components/ProjectsSection";
import { ContactSection } from "@/components/ContactSection";

export const metadata: Metadata = {
  title: "Projects | Bavankumar Baskar",
  description:
    "Explore Full-Stack, Python, AI/ML, Data & BI, and Automation engineering projects built by Bavankumar Baskar.",
};

export default function ProjectsPage() {
  return (
    <div className="relative min-h-screen text-stone-900 dark:text-neutral-100">
      <ScrollProgress />
      <GlassOrbBackground />
      <Navbar />
      <main className="relative z-10">
        <ProjectsSection isStandalonePage />
        <ContactSection />
      </main>
    </div>
  );
}
