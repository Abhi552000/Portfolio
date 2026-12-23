"use client";

import React, { useState, Suspense } from "react";
import dynamic from "next/dynamic";
import { Navbar } from "@/components/Navigation/Navbar";
import { HeroSection } from "@/components/Hero/HeroSection";
import { Footer } from "@/components/Footer/Footer";

const ExperienceSection = dynamic(
  () => import("@/components/Experience/ExperienceSection").then((m) => m.ExperienceSection),
  {
    loading: () => (
      <div className="py-16 px-4 sm:px-8 max-w-5xl mx-auto">
        <div className="h-72 rounded-2xl animate-pulse bg-[#dce4ef] border border-slate-300 flex items-center justify-center text-xs font-mono text-slate-500">
          Loading experience...
        </div>
      </div>
    ),
  }
);

const ArchitectureSection = dynamic(
  () => import("@/components/Architecture/ArchitectureSection").then((m) => m.ArchitectureSection),
  {
    loading: () => (
      <div className="py-16 px-4 sm:px-8 max-w-5xl mx-auto">
        <div className="h-72 rounded-2xl animate-pulse bg-[#dce4ef] border border-slate-300 flex items-center justify-center text-xs font-mono text-slate-500">
          Loading architecture notes...
        </div>
      </div>
    ),
  }
);

const ProjectsSection = dynamic(
  () => import("@/components/Projects/ProjectsSection").then((m) => m.ProjectsSection),
  {
    loading: () => (
      <div className="py-16 px-4 sm:px-8 max-w-5xl mx-auto">
        <div className="h-72 rounded-2xl animate-pulse bg-[#dce4ef] border border-slate-300 flex items-center justify-center text-xs font-mono text-slate-500">
          Loading projects...
        </div>
      </div>
    ),
  }
);

const SkillsRadar = dynamic(
  () => import("@/components/Skills/SkillsRadar").then((m) => m.SkillsRadar),
  {
    loading: () => (
      <div className="py-16 px-4 sm:px-8 max-w-5xl mx-auto">
        <div className="h-56 rounded-2xl animate-pulse bg-[#dce4ef] border border-slate-300 flex items-center justify-center text-xs font-mono text-slate-500">
          Loading skills...
        </div>
      </div>
    ),
  }
);

const ContactSection = dynamic(
  () => import("@/components/Contact/ContactSection").then((m) => m.ContactSection),
  {
    loading: () => (
      <div className="py-16 px-4 sm:px-8 max-w-5xl mx-auto">
        <div className="h-56 rounded-2xl animate-pulse bg-[#dce4ef] border border-slate-300 flex items-center justify-center text-xs font-mono text-slate-500">
          Loading contact form...
        </div>
      </div>
    ),
  }
);

const ResumeModal = dynamic(
  () => import("@/components/Resume/ResumeModal").then((m) => m.ResumeModal),
  { ssr: false }
);

export default function Home() {
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <main className="min-h-screen relative bg-[#e7edf4] text-slate-900 overflow-x-hidden">
      <Navbar onOpenResume={() => setResumeOpen(true)} />

      <HeroSection onOpenResume={() => setResumeOpen(true)} />

      <ExperienceSection />

      <ArchitectureSection />

      <ProjectsSection />

      <SkillsRadar />

      <ContactSection />

      <Footer />

      {resumeOpen && (
        <Suspense fallback={null}>
          <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
        </Suspense>
      )}
    </main>
  );
}
