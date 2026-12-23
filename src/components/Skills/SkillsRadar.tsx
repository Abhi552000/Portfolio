"use client";

import React from "react";
import { Code2, Layers, Cpu, Server, GraduationCap } from "lucide-react";
import { PERSONAL_INFO, SKILL_CATEGORIES } from "@/data/portfolioData";

export const SkillsRadar: React.FC = () => {
  const iconsMap: Record<string, React.ReactNode> = {
    Code: <Code2 className="w-4 h-4 text-[#0f766e]" />,
    Layers: <Layers className="w-4 h-4 text-[#0f766e]" />,
    Cpu: <Cpu className="w-4 h-4 text-[#0f766e]" />,
    Server: <Server className="w-4 h-4 text-[#0f766e]" />,
  };

  return (
    <section id="skills" className="py-20 px-4 sm:px-8 scroll-mt-20">
      <div className="max-w-5xl mx-auto space-y-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-2.5">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
            Skills &amp; Education
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            Languages, frameworks, and tools I work with day to day.
          </p>
        </div>

        {/* 2x2 Category Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {SKILL_CATEGORIES.map((cat) => (
            <div key={cat.title} className="paper-card rounded-2xl p-6 space-y-4">
              <div className="flex items-center gap-2.5 pb-3 border-b border-slate-200">
                <div className="p-2 rounded-lg bg-teal-50 border border-teal-200">
                  {iconsMap[cat.iconName]}
                </div>
                <h3 className="text-base sm:text-lg font-semibold text-slate-900">
                  {cat.title}
                </h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <span
                    key={skill.name}
                    className="px-3 py-1.5 rounded-lg bg-[#e7edf4] border border-slate-300/80 text-xs sm:text-sm text-slate-800"
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Education Card from Resume */}
        <div className="paper-card rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="p-2.5 rounded-lg bg-[#e7edf4] border border-slate-300 text-[#1e3a5f] shrink-0 mt-0.5">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <h3 className="text-base font-semibold text-slate-900">
                {PERSONAL_INFO.education.degree}
              </h3>
              <p className="text-sm text-slate-700">
                {PERSONAL_INFO.education.institution}
              </p>
              <p className="text-xs text-slate-500">
                Relevant coursework: {PERSONAL_INFO.education.coursework}
              </p>
            </div>
          </div>
          <div className="flex sm:flex-col items-center sm:items-end gap-2 sm:gap-1 shrink-0 text-xs font-mono">
            <span className="text-slate-600">{PERSONAL_INFO.education.period}</span>
            <span className="px-2.5 py-0.5 rounded-full bg-teal-50 text-[#0f766e] border border-teal-200 font-medium">
              CGPA {PERSONAL_INFO.education.cgpa}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
