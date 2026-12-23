"use client";

import React from "react";
import { PERSONAL_INFO } from "@/data/portfolioData";

export const ImpactStatsSection: React.FC = () => {
  return (
    <section className="px-4 sm:px-8 max-w-5xl mx-auto w-full">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-stone-200 border border-stone-200 rounded-2xl overflow-hidden shadow-xs">
        {PERSONAL_INFO.stats.map((stat) => (
          <div
            key={stat.label}
            className="bg-white p-5 sm:p-6 flex flex-col justify-between gap-2"
          >
            <span className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900">
              {stat.value}
            </span>
            <span className="text-xs sm:text-sm text-zinc-600 leading-snug">
              {stat.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};
