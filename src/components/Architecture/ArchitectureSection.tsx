"use client";

import React, { useState } from "react";
import { Share2, Cpu, Box, ShieldCheck, Zap, FolderGit2 } from "lucide-react";

export const ArchitectureSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"mfe" | "monorepo">("mfe");

  return (
    <section id="architecture" className="py-20 px-4 sm:px-8 scroll-mt-20">
      <div className="max-w-5xl mx-auto space-y-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-2.5">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
            Frontend Architecture &amp; Tooling
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            How we structured micro-frontends and shared workspaces at NextZen Minds.
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex justify-center">
          <div className="inline-flex p-1 rounded-xl bg-[#d8e1ec] border border-slate-300 gap-1">
            <button
              type="button"
              onClick={() => setActiveTab("mfe")}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                activeTab === "mfe"
                  ? "bg-[#f4f7fb] text-slate-900 shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <Share2 className="w-4 h-4 text-[#0f766e]" />
              <span>Module Federation (Webpack 5)</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("monorepo")}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                activeTab === "monorepo"
                  ? "bg-[#f4f7fb] text-slate-900 shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <Cpu className="w-4 h-4 text-[#0f766e]" />
              <span>Nx &amp; Turborepo Monorepo</span>
            </button>
          </div>
        </div>

        {/* Tab 1: Micro-Frontends */}
        {activeTab === "mfe" && (
          <div className="paper-card rounded-2xl p-6 sm:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-slate-200">
              <div>
                <h3 className="text-lg sm:text-xl font-semibold text-slate-900 flex items-center gap-2">
                  <Box className="w-5 h-5 text-[#1e3a5f]" />
                  <span>Webpack 5 Module Federation</span>
                </h3>
                <p className="text-sm text-slate-600 mt-1">
                  Split a large product frontend into separate remote apps so teams can ship updates independently.
                </p>
              </div>
              <span className="self-start sm:self-center text-xs font-mono text-[#0f766e] bg-teal-50 border border-teal-200 px-3 py-1 rounded-full shrink-0">
                Used in production
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 rounded-xl bg-[#e7edf4]/80 border border-slate-300/80 space-y-1.5">
                <div className="flex items-center gap-2 text-slate-900 font-semibold text-sm">
                  <Zap className="w-4 h-4 text-[#0f766e]" />
                  <span>Independent deploys</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  Each remote module keeps its own repository and CI pipeline, so teams can ship changes without rebuilding the host shell.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#e7edf4]/80 border border-slate-300/80 space-y-1.5">
                <div className="flex items-center gap-2 text-slate-900 font-semibold text-sm">
                  <Share2 className="w-4 h-4 text-[#0f766e]" />
                  <span>Shared singletons</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  React, React DOM, and shared state libraries are loaded as singletons so remotes do not pull duplicate bundles.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#e7edf4]/80 border border-slate-300/80 space-y-1.5">
                <div className="flex items-center gap-2 text-slate-900 font-semibold text-sm">
                  <ShieldCheck className="w-4 h-4 text-[#0f766e]" />
                  <span>Error boundaries</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  Each remote loads inside a React error boundary, keeping the rest of the shell usable if one remote fails to load.
                </p>
              </div>
            </div>

            <div className="pt-1">
              <p className="text-xs font-mono text-slate-500 uppercase tracking-wider mb-3">
                Module split
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                <div className="p-4 rounded-xl bg-[#edf2f7] border border-slate-300/80 space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-slate-900 text-xs">Host Shell</span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-teal-50 text-[#0f766e] border border-teal-200">
                      Host
                    </span>
                  </div>
                  <p className="text-xs text-slate-600">
                    Loads federated remotes at runtime, handles top-level routing, and manages auth tokens.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-[#edf2f7] border border-slate-300/80 space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-slate-900 text-xs">Retail Counter App</span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-200 text-slate-700 border border-slate-300">
                      Remote
                    </span>
                  </div>
                  <p className="text-xs text-slate-600">
                    Branch pledge workflows, barcode lookup, weighing scale sync, and customer receipts.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-[#edf2f7] border border-slate-300/80 space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-slate-900 text-xs">HQ Admin Portal</span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-200 text-slate-700 border border-slate-300">
                      Remote
                    </span>
                  </div>
                  <p className="text-xs text-slate-600">
                    Inventory reconciliation, pricing updates, role permissions, and branch audit reports.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-[#edf2f7] border border-slate-300/80 space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-slate-900 text-xs">Shared UI Library</span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-200 text-slate-700 border border-slate-300">
                      Package
                    </span>
                  </div>
                  <p className="text-xs text-slate-600">
                    Reusable React components shared across 3 product modules, saving ~30% UI build time.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Monorepo */}
        {activeTab === "monorepo" && (
          <div className="paper-card rounded-2xl p-6 sm:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-slate-200">
              <div>
                <h3 className="text-lg sm:text-xl font-semibold text-slate-900 flex items-center gap-2">
                  <FolderGit2 className="w-5 h-5 text-[#1e3a5f]" />
                  <span>Nx &amp; Turborepo Monorepo</span>
                </h3>
                <p className="text-sm text-slate-600 mt-1">
                  Shared workspace using pnpm, cached task pipelines, and static checks with SonarQube.
                </p>
              </div>
              <span className="self-start sm:self-center text-xs font-mono text-[#1e3a5f] bg-slate-200/80 border border-slate-300 px-3 py-1 rounded-full shrink-0">
                pnpm workspaces
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 rounded-xl bg-[#e7edf4]/80 border border-slate-300/80 space-y-1.5">
                <div className="flex items-center gap-2 text-slate-900 font-semibold text-sm">
                  <Box className="w-4 h-4 text-[#0f766e]" />
                  <span>Shared packages</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  Component libraries, custom React hooks, and ESLint/Prettier configs live in shared packages instead of being copied per app.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#e7edf4]/80 border border-slate-300/80 space-y-1.5">
                <div className="flex items-center gap-2 text-slate-900 font-semibold text-sm">
                  <Zap className="w-4 h-4 text-[#0f766e]" />
                  <span>Cached builds</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  Turborepo hashes task inputs so untouched apps and packages pull from cache instead of rebuilding on every commit.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#e7edf4]/80 border border-slate-300/80 space-y-1.5">
                <div className="flex items-center gap-2 text-slate-900 font-semibold text-sm">
                  <ShieldCheck className="w-4 h-4 text-[#0f766e]" />
                  <span>Code quality gates</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  PR templates, Git branching rules, and SonarQube static checks catch bugs and code smells before releases.
                </p>
              </div>
            </div>

            <div className="pt-1">
              <p className="text-xs font-mono text-slate-500 uppercase tracking-wider mb-3">
                Workspace layout
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                <div className="p-4 rounded-xl bg-[#edf2f7] border border-slate-300/80 space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-slate-900 text-xs font-mono">packages/ui</span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-200 text-slate-700 border border-slate-300">
                      Shared
                    </span>
                  </div>
                  <p className="text-xs text-slate-600">
                    Common form controls, modals, buttons, and table components styled with Tailwind CSS.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-[#edf2f7] border border-slate-300/80 space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-slate-900 text-xs font-mono">packages/hooks</span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-200 text-slate-700 border border-slate-300">
                      Shared
                    </span>
                  </div>
                  <p className="text-xs text-slate-600">
                    Reusable hooks for auth state, debounced search, pagination, and query caching.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-[#edf2f7] border border-slate-300/80 space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-slate-900 text-xs font-mono">packages/config</span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-200 text-slate-700 border border-slate-300">
                      Shared
                    </span>
                  </div>
                  <p className="text-xs text-slate-600">
                    Central ESLint, Prettier, and TypeScript presets shared across every app in the repo.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-[#edf2f7] border border-slate-300/80 space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-slate-900 text-xs font-mono">apps/*</span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-teal-50 text-[#0f766e] border border-teal-200">
                      Apps
                    </span>
                  </div>
                  <p className="text-xs text-slate-600">
                    Next.js 14 (App Router + Zustand) and React applications linked via pnpm workspaces.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
