"use client";

import React from "react";
import { ArrowUp } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolioData";

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="py-10 px-4 sm:px-8 border-t border-slate-300 bg-[#dfe7f0] text-xs text-slate-600">
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <span className="font-medium text-slate-900">{PERSONAL_INFO.name}</span>
          <span> · {new Date().getFullYear()}</span>
        </div>

        <div className="font-mono text-slate-600">
          Built with Next.js &amp; TypeScript
        </div>

        <button
          type="button"
          onClick={scrollToTop}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#f4f7fb] hover:bg-slate-200/70 text-slate-800 border border-slate-300 transition-colors cursor-pointer"
        >
          <span>Back to top</span>
          <ArrowUp className="w-3.5 h-3.5" />
        </button>
      </div>
    </footer>
  );
};
