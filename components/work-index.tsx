"use client";

import React, { useState, useMemo } from "react";
import { projects, Project } from "@/data/projects";
import ProjectExplorer from "./project-explorer";
import ProjectDetail from "./project-detail";
import ScrollReveal from "./scroll-reveal";

export default function WorkIndex() {
  const [selectedProject, setSelectedProject] = useState<Project>(projects[0]);
  const [activeFilter, setActiveFilter] = useState<string>("ALL");

  // Dynamically extract unique categories from projects data
  const categories = useMemo(() => {
    const cats = new Set<string>();
    cats.add("ALL");
    projects.forEach((p) => {
      if (p.category.includes("INFRASTRUCTURE")) cats.add("INFRASTRUCTURE");
      if (p.category.includes("NETWORKING")) cats.add("NETWORKING");
      if (p.category.includes("LAB")) cats.add("LAB");
      if (p.category.includes("DESKTOP")) cats.add("DESKTOP");
    });
    return Array.from(cats);
  }, []);

  // Filter projects dynamically
  const filteredProjects = useMemo(() => {
    if (activeFilter === "ALL") return projects;
    return projects.filter((p) => p.category.includes(activeFilter));
  }, [activeFilter]);

  // Handle category filter switch
  const handleFilterChange = (filter: string) => {
    setActiveFilter(filter);
    const newFiltered = filter === "ALL" 
      ? projects 
      : projects.filter((p) => p.category.includes(filter));
    
    if (newFiltered.length > 0 && !newFiltered.some((p) => p.id === selectedProject.id)) {
      setSelectedProject(newFiltered[0]);
    }
  };

  return (
    <section
      id="work"
      className="relative w-full bg-[#030304] text-[#F6F2FF] py-20 sm:py-28 px-4 sm:px-8 md:px-12 border-t border-white/10 overflow-hidden scroll-mt-6 select-none"
    >
      {/* Ambient background glow & grid lines */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff04_1px,transparent_1px),linear-gradient(to_bottom,#ffffff04_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[300px] bg-[#7C3AED]/10 blur-[130px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header with Staggered Reveal */}
        <ScrollReveal delay={0}>
          <header className="mb-10 sm:mb-14 flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-white/10">
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-[0.64rem] uppercase tracking-[0.18em] text-[#7C3AED] bg-[#7C3AED]/10 border border-[#7C3AED]/30 px-3 py-1 rounded-full mb-3">
                <span className="w-1.5 h-1.5 rounded-full bg-[#7C3AED] animate-ping" />
                <span>[ PROJECT ARCHIVE // SELECTED SYSTEMS ]</span>
              </div>

              <h2 className="font-mono text-3xl sm:text-5xl font-bold uppercase tracking-[0.08em] text-[#F6F2FF] mb-2">
                WORK INDEX
              </h2>

              <p className="font-mono text-xs sm:text-sm tracking-[0.14em] text-[#C9C5D0] uppercase">
                INFRASTRUCTURE LABS / NETWORKING / SELECTED SYSTEMS
              </p>
            </div>

            {/* Right Side Dynamic Projects Counter */}
            <div className="font-mono text-xs sm:text-sm uppercase tracking-[0.2em] text-[#C9C5D0] bg-white/[0.03] border border-white/10 px-4 py-2 rounded-lg flex items-center gap-2 self-start md:self-end">
              <span className="text-[#7C3AED] font-bold">PROJECTS //</span>
              <span className="text-white font-bold">{String(projects.length).padStart(2, "0")}</span>
            </div>
          </header>
        </ScrollReveal>

        {/* Command Center Layout: Left Explorer (30-35%) | Right Detail (65-70%) */}
        <ScrollReveal delay={150}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch min-h-[640px]">
            {/* Left Panel: Project Explorer Navigator */}
            <div className="lg:col-span-4 flex flex-col">
              <ProjectExplorer
                projects={filteredProjects}
                selectedProject={selectedProject}
                onSelectProject={setSelectedProject}
                activeFilter={activeFilter}
                onFilterChange={handleFilterChange}
                categories={categories}
              />
            </div>

            {/* Right Panel: Selected Project Command View */}
            <div className="lg:col-span-8 flex flex-col">
              <ProjectDetail
                project={selectedProject}
                totalProjects={projects.length}
              />
            </div>
          </div>
        </ScrollReveal>

        {/* Section Footer */}
        <ScrollReveal delay={250}>
          <footer className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[0.6rem] uppercase tracking-[0.16em] text-[#C9C5D0]">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>COMMAND CENTER // ACTIVE SYSTEM MODE: STABLE</span>
            </div>

            <a
              href="https://github.com/naqqash-max"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[#C9C5D0] hover:text-[#F6F2FF] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] group"
            >
              <span>FULL GITHUB ARCHIVE</span>
              <span className="text-[#7C3AED] font-bold transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
            </a>
          </footer>
        </ScrollReveal>
      </div>
    </section>
  );
}
