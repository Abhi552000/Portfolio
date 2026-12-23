import React from "react";
import { ArrowRight, FileText, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/Icons/SocialIcons";
import { PERSONAL_INFO } from "@/data/portfolioData";

interface HeroSectionProps {
  onOpenResume?: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenResume }) => {
  return (
    <section
      id="hero"
      className="pt-36 pb-28 sm:pt-44 sm:pb-36 px-4 sm:px-8 w-full scroll-mt-20 border-b border-slate-300/80 bg-gradient-to-b from-[#dce5f0] via-[#e7edf4] to-[#e7edf4]"
    >
      <div className="max-w-4xl mx-auto flex flex-col items-center text-center space-y-8 hero-fade-in">
        {/* Quiet availability line */}
        <div className="inline-flex items-center gap-2 text-xs font-mono text-slate-700 bg-[#f4f7fb] border border-slate-300 px-3.5 py-1.5 rounded-full">
          <span className="w-2 h-2 rounded-full bg-teal-600 shrink-0" />
          <span>{PERSONAL_INFO.location} · Open to software developer roles</span>
        </div>

        {/* Name & role */}
        <div className="space-y-3">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-slate-900 leading-[1.08]">
            {PERSONAL_INFO.name}
          </h1>
          <p className="text-base sm:text-xl font-medium text-[#0f766e]">
            {PERSONAL_INFO.title} · {PERSONAL_INFO.subheading}
          </p>
        </div>

        {/* Intro */}
        <p className="text-base sm:text-lg text-slate-700 max-w-2xl leading-relaxed pt-2 pb-2">
          {PERSONAL_INFO.summary}
        </p>

        {/* Actions */}
        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#1e3a5f] hover:bg-[#162c49] text-[#f4f7fb] text-sm font-medium transition-colors"
          >
            <span>View Projects</span>
            <ArrowRight className="w-4 h-4" />
          </a>

          {onOpenResume && (
            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#f4f7fb] hover:bg-slate-200/70 text-slate-800 border border-slate-300 text-sm font-medium transition-colors cursor-pointer"
            >
              <FileText className="w-4 h-4 text-[#1e3a5f]" />
              <span>Resume</span>
            </button>
          )}
        </div>

        {/* Social links */}
        <div className="pt-1 flex flex-wrap items-center justify-center gap-2 text-sm text-slate-700">
          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg hover:text-slate-900 hover:bg-[#f4f7fb] transition-colors"
          >
            <GithubIcon className="w-4 h-4" />
            <span>GitHub</span>
          </a>
          <span className="text-slate-400">·</span>
          <a
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg hover:text-slate-900 hover:bg-[#f4f7fb] transition-colors"
          >
            <LinkedinIcon className="w-4 h-4" />
            <span>LinkedIn</span>
          </a>
          <span className="text-slate-400">·</span>
          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg hover:text-slate-900 hover:bg-[#f4f7fb] transition-colors"
          >
            <Mail className="w-4 h-4" />
            <span>Email</span>
          </a>
        </div>
      </div>
    </section>
  );
};
