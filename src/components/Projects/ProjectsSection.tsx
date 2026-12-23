"use client";

import React, { useState } from "react";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { GithubIcon } from "@/components/Icons/SocialIcons";
import { PROJECTS, Project } from "@/data/portfolioData";
import { ProjectModal } from "./ProjectModal";

export const ProjectsSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<"product" | "personal">("product");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const categories = [
    { id: "product", label: "Product Work" },
    { id: "personal", label: "Personal Projects" },
  ] as const;

  const filteredProjects = PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="py-20 px-4 sm:px-8 scroll-mt-20">
      <div className="max-w-5xl mx-auto space-y-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-2.5">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
            Featured Projects
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            Client products I contributed to alongside full-stack apps I built independently.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex justify-center">
          <div className="inline-flex p-1 rounded-xl bg-[#d8e1ec] border border-slate-300 gap-1">
            {categories.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-4 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                    isActive
                      ? "bg-[#f4f7fb] text-slate-900 shadow-xs"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className="paper-card-interactive rounded-2xl p-5 sm:p-6 cursor-pointer flex flex-col justify-between gap-5 group"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[11px] font-mono border ${project.badgeTone}`}
                  >
                    {project.domain}
                  </span>
                  <span className="w-7 h-7 rounded-full border border-slate-300 bg-[#e7edf4] flex items-center justify-center text-slate-600 group-hover:text-[#0f766e] group-hover:border-teal-300 transition-colors">
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-slate-900 group-hover:text-[#1e3a5f] transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5 line-clamp-1">
                    {project.subtitle}
                  </p>
                </div>

                <p className="text-sm text-slate-700 leading-relaxed line-clamp-3">
                  {project.description}
                </p>
              </div>

              <div className="space-y-3 pt-3 border-t border-slate-200">
                <div className="flex flex-wrap gap-1.5">
                  {project.techStack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 rounded bg-[#e7edf4] border border-slate-300/80 text-[11px] font-mono text-slate-700"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.techStack.length > 4 && (
                    <span className="px-2 py-0.5 rounded bg-[#e7edf4] border border-slate-300/80 text-[11px] font-mono text-slate-500">
                      +{project.techStack.length - 4}
                    </span>
                  )}
                </div>

                {(project.liveUrl || project.githubUrl) && (
                  <div className="flex items-center gap-2 pt-1">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-teal-50 hover:bg-teal-100 border border-teal-200 text-[#0f766e] text-xs font-medium transition-colors"
                      >
                        <ExternalLink className="w-3 h-3" />
                        <span>{project.id === "swift-security" ? "Concentric.ai" : "Live site"}</span>
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#e7edf4] hover:bg-slate-200 border border-slate-300 text-slate-800 text-xs font-medium transition-colors"
                      >
                        <GithubIcon className="w-3 h-3" />
                        <span>Code</span>
                      </a>
                    )}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>

        <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      </div>
    </section>
  );
};
