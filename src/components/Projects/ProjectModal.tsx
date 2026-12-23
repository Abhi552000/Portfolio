"use client";

import React, { useEffect, useCallback } from "react";
import { X, ExternalLink } from "lucide-react";
import { GithubIcon } from "@/components/Icons/SocialIcons";
import { Project } from "@/data/portfolioData";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    },
    [onClose]
  );

  useEffect(() => {
    if (project) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, handleKeyDown]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 bg-slate-900/45 backdrop-blur-xs overflow-hidden"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-[#f4f7fb] border border-slate-300 rounded-2xl w-full max-w-2xl max-h-[82dvh] sm:max-h-[85vh] flex flex-col overflow-hidden shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-300 bg-[#e7edf4] shrink-0">
          <div className="flex items-center gap-2.5 min-w-0 pr-2">
            <span
              className={`px-2.5 py-0.5 rounded-full text-[11px] font-mono border shrink-0 ${project.badgeTone}`}
            >
              {project.domain}
            </span>
            <h3 className="font-semibold text-slate-900 text-sm sm:text-base truncate">
              {project.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg bg-[#f4f7fb] hover:bg-slate-200 text-slate-700 hover:text-slate-900 border border-slate-300 transition-colors cursor-pointer shrink-0"
            aria-label="Close modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto overscroll-contain p-5 sm:p-6 space-y-6 text-sm text-slate-700">
          <div className="space-y-1">
            <span className="text-xs font-mono text-slate-500">Role: {project.role}</span>
            <h3 className="text-xl sm:text-2xl font-bold text-slate-900">{project.title}</h3>
            <p className="text-sm text-slate-600">{project.subtitle}</p>
          </div>

          <div className="space-y-1.5">
            <h4 className="text-xs font-mono uppercase tracking-wider text-slate-500 font-medium">
              Overview
            </h4>
            <p className="leading-relaxed text-slate-700">{project.longDescription}</p>
          </div>

          <div className="space-y-2.5 p-4 rounded-xl bg-[#e7edf4] border border-slate-300">
            <h4 className="text-xs font-mono uppercase tracking-wider text-slate-600 font-medium">
              Implementation Notes
            </h4>
            <ul className="space-y-2">
              {project.technicalDetails.map((detail, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#0f766e] shrink-0" />
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2">
            <h4 className="text-xs font-mono uppercase tracking-wider text-slate-500 font-medium">
              Highlights
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {project.highlights.map((item, idx) => (
                <div
                  key={idx}
                  className="px-3 py-2 rounded-lg bg-teal-50/80 border border-teal-200 text-xs font-medium text-[#0f766e]"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-2 pt-2 border-t border-slate-300">
            <h4 className="text-xs font-mono uppercase tracking-wider text-slate-500 font-medium">
              Stack
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded-md bg-[#e7edf4] text-xs font-mono text-slate-700 border border-slate-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-5 py-3.5 bg-[#e7edf4] border-t border-slate-300 flex flex-wrap items-center justify-between gap-2.5 shrink-0">
          <div className="flex items-center gap-2 flex-wrap">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#1e3a5f] hover:bg-[#162c49] text-[#f4f7fb] font-medium text-xs transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>{project.id === "swift-security" ? "Concentric.ai" : "Visit site"}</span>
              </a>
            )}
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#f4f7fb] hover:bg-slate-200 text-slate-800 border border-slate-300 text-xs font-medium transition-colors"
              >
                <GithubIcon className="w-3.5 h-3.5" />
                <span>Source code</span>
              </a>
            ) : (
              <span className="text-xs text-slate-500 hidden sm:inline">
                Private client repository
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="px-3.5 py-2 rounded-lg bg-[#f4f7fb] hover:bg-slate-200 text-slate-700 border border-slate-300 text-xs font-medium transition-colors cursor-pointer ml-auto"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
