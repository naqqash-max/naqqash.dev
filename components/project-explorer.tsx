"use client";

import React from "react";
import { Project } from "@/data/projects";

interface ProjectExplorerProps {
  projects: Project[];
  selectedProject: Project;
  onSelectProject: (project: Project) => void;
  activeFilter: string;
  onFilterChange: (filter: string) => void;
  categories: string[];
}

export default function ProjectExplorer({
  projects,
  selectedProject,
  onSelectProject,
  activeFilter,
  onFilterChange,
  categories,
}: ProjectExplorerProps) {
  return (
    <div className="flex flex-col h-full bg-[#0B0A10]/60 rounded-xl border border-white/10 overflow-hidden backdrop-blur-md">
      {/* Navigator Panel Header */}
      <div className="p-4 border-b border-white/10 bg-white/[0.02] flex items-center justify-between font-mono text-[0.62rem] uppercase tracking-[0.18em] text-[#C9C5D0]">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#7C3AED] animate-pulse" />
          <span className="text-[#F6F2FF] font-semibold">[ SYS.NAVIGATOR ]</span>
        </div>
        <span>{projects.length} INDEXED</span>
      </div>

      {/* Category Filter Chips Bar */}
      <div className="p-3 border-b border-white/10 flex items-center gap-1.5 overflow-x-auto no-scrollbar scroll-smooth">
        {categories.map((cat) => {
          const isActive = activeFilter === cat;
          return (
            <button
              key={cat}
              onClick={() => onFilterChange(cat)}
              className={`font-mono text-[0.58rem] uppercase tracking-[0.14em] px-2.5 py-1 rounded-md transition-all duration-200 whitespace-nowrap focus:outline-none focus-visible:ring-1 focus-visible:ring-[#7C3AED] ${
                isActive
                  ? "bg-[#7C3AED] text-white font-semibold shadow-[0_0_12px_rgba(124,58,237,0.4)]"
                  : "bg-white/[0.03] text-[#C9C5D0] hover:text-[#F6F2FF] hover:bg-white/[0.08] border border-white/5"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Vertical Project Index List */}
      <div className="flex-1 overflow-y-auto max-h-[580px] divide-y divide-white/5 p-2 space-y-1 scrollbar-thin scrollbar-thumb-[#7C3AED]/30">
        {projects.length > 0 ? (
          projects.map((project) => {
            const isSelected = selectedProject.id === project.id;
            return (
              <button
                key={project.id}
                onClick={() => onSelectProject(project)}
                className={`w-full text-left p-3.5 rounded-lg transition-all duration-300 relative group flex items-start justify-between gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] ${
                  isSelected
                    ? "bg-[#7C3AED]/15 border border-[#7C3AED]/50 shadow-[0_0_20px_rgba(124,58,237,0.15)]"
                    : "bg-transparent hover:bg-white/[0.04] border border-transparent hover:border-white/10"
                }`}
              >
                {/* Active left indicator bar */}
                <div
                  className={`absolute left-0 top-2 bottom-2 w-1 rounded-r bg-[#7C3AED] transition-opacity duration-300 ${
                    isSelected ? "opacity-100 shadow-[0_0_10px_#7C3AED]" : "opacity-0 group-hover:opacity-50"
                  }`}
                />

                <div className="flex items-start gap-3 pl-1">
                  {/* Project Number */}
                  <span
                    className={`font-mono text-xs font-bold tracking-[0.14em] transition-colors ${
                      isSelected ? "text-[#7C3AED]" : "text-[#C9C5D0] group-hover:text-[#7C3AED]"
                    }`}
                  >
                    {project.number}
                  </span>

                  {/* Title & Category */}
                  <div>
                    <div className="flex items-center gap-2">
                      <span
                        className={`font-mono text-sm font-bold uppercase tracking-[0.08em] transition-all ${
                          isSelected
                            ? "text-[#F6F2FF] translate-x-0.5"
                            : "text-[#C9C5D0] group-hover:text-[#F6F2FF]"
                        }`}
                      >
                        {project.title}
                      </span>
                    </div>

                    <span className="block font-mono text-[0.58rem] uppercase tracking-[0.14em] text-[#C9C5D0]/70 mt-0.5">
                      {project.category}
                    </span>
                  </div>
                </div>

                {/* Right Status Indicator / Active Tag */}
                {isSelected ? (
                  <span className="font-mono text-[0.55rem] uppercase tracking-[0.14em] text-[#A855F7] bg-[#7C3AED]/20 border border-[#7C3AED]/40 px-2 py-0.5 rounded flex items-center gap-1 font-semibold">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#A855F7] animate-pulse" />
                    ACTIVE
                  </span>
                ) : (
                  <span className="font-mono text-xs text-[#C9C5D0]/40 group-hover:text-[#7C3AED] group-hover:translate-x-1 transition-all">
                    →
                  </span>
                )}
              </button>
            );
          })
        ) : (
          <div className="p-6 text-center font-mono text-xs text-[#C9C5D0] uppercase">
            NO PROJECTS FOUND FOR CATEGORY: {activeFilter}
          </div>
        )}
      </div>

      {/* Explorer Footer status bar */}
      <div className="p-3 border-t border-white/10 bg-white/[0.01] flex items-center justify-between font-mono text-[0.58rem] uppercase tracking-[0.16em] text-[#C9C5D0]/80">
        <span>STATUS: ONLINE</span>
        <span>SELECT TO INSPECT</span>
      </div>
    </div>
  );
}
