"use client";

import React from "react";
import { WORK_EXPERIENCES } from "@/data/portfolioData";

export const ExperienceSection: React.FC = () => {
  return (
    <section id="experience" className="py-20 px-4 sm:px-8 scroll-mt-20">
      <div className="max-w-5xl mx-auto space-y-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-2.5">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
            Career History
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            4+ years building web products across fintech, cloud security, healthcare, and EdTech.
          </p>
        </div>

        {/* Experience Cards */}
        <div className="space-y-5">
          {WORK_EXPERIENCES.map((exp) => (
            <article
              key={exp.id}
              className="paper-card rounded-2xl p-6 sm:p-8 space-y-4"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-200">
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <h3 className="text-lg sm:text-xl font-semibold text-slate-900">
                      {exp.role}
                    </h3>
                    {exp.isCurrent && (
                      <span className="px-2.5 py-0.5 rounded-full bg-teal-50 text-[#0f766e] border border-teal-200 text-[11px] font-mono font-medium">
                        Current
                      </span>
                    )}
                  </div>
                  <p className="text-sm font-medium text-[#1e3a5f]">{exp.company}</p>
                </div>

                <div className="text-xs font-mono text-slate-500 sm:text-right shrink-0">
                  <span>{exp.period}</span>
                  <span className="mx-1.5 text-slate-300">·</span>
                  <span>{exp.location}</span>
                </div>
              </div>

              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                {exp.summary}
              </p>

              <ul className="space-y-2">
                {exp.achievements.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed"
                  >
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#0f766e] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-1.5 pt-2">
                {exp.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-2.5 py-1 rounded-md bg-[#e7edf4] border border-slate-300/80 text-xs font-mono text-slate-700"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
