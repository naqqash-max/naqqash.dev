"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { Project } from "@/data/projects";

interface ProjectDetailProps {
  project: Project;
  totalProjects: number;
}

export default function ProjectDetail({ project, totalProjects }: ProjectDetailProps) {
  const [imageError, setImageError] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [displayedProject, setDisplayedProject] = useState<Project>(project);

  // Reset image error whenever project changes or displayed project image changes
  useEffect(() => {
    setImageError(false);
  }, [project.id, project.image]);

  // Trigger smooth 300ms state transition when selected project changes
  useEffect(() => {
    if (project.id !== displayedProject.id) {
      setIsTransitioning(true);
      const timer = setTimeout(() => {
        setDisplayedProject(project);
        setImageError(false);
        setIsTransitioning(false);
      }, 150);
      return () => clearTimeout(timer);
    } else {
      setDisplayedProject(project);
    }
  }, [project, displayedProject.id]);

  const getStatusBadgeStyle = (status: Project["status"]) => {
    switch (status) {
      case "LIVE":
        return "bg-emerald-950/60 text-emerald-400 border-emerald-500/30 shadow-[0_0_12px_rgba(16,185,129,0.2)]";
      case "DESKTOP APP":
        return "bg-[#7C3AED]/15 text-[#A855F7] border-[#7C3AED]/40 shadow-[0_0_12px_rgba(124,58,237,0.2)]";
      case "MOBILE APP":
        return "bg-indigo-950/60 text-indigo-300 border-indigo-500/30 shadow-[0_0_12px_rgba(99,102,241,0.2)]";
      case "MOBILE + WEB":
        return "bg-purple-950/60 text-purple-300 border-purple-500/30 shadow-[0_0_12px_rgba(168,85,247,0.2)]";
      default:
        return "bg-white/5 text-[#C9C5D0] border-white/10";
    }
  };

  return (
    <div
      className={`flex flex-col h-full bg-[#0B0A10]/70 rounded-xl border border-white/10 p-6 sm:p-8 backdrop-blur-md relative overflow-hidden transition-all duration-300 ${
        isTransitioning
          ? "opacity-40 translate-y-2 scale-[0.995]"
          : "opacity-100 translate-y-0 scale-100"
      }`}
      style={{
        transitionProperty: "opacity, transform",
        transitionDuration: "300ms",
        transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)",
      }}
    >
      {/* Background Subtle Gradient & Grid lines */}
      <div className="absolute top-0 right-0 w-[400px] h-[250px] bg-[#7C3AED]/10 blur-[100px] pointer-events-none rounded-full" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:3rem_3rem] pointer-events-none" />

      <div className="relative z-10 flex flex-col justify-between flex-1 space-y-6">
        {/* Top Header Rail: Project Index & Status */}
        <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#7C3AED] font-bold">
              SYS.ID // {displayedProject.number} / {String(totalProjects).padStart(2, "0")}
            </span>
          </div>

          <span
            className={`font-mono text-[0.6rem] uppercase tracking-[0.16em] px-3 py-1 rounded-full border flex items-center gap-1.5 font-medium ${getStatusBadgeStyle(
              displayedProject.status
            )}`}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
            {displayedProject.status}
          </span>
        </div>

        {/* Title & Subtitle */}
        <div>
          <h3 className="font-mono text-2xl sm:text-4xl font-bold uppercase tracking-[0.08em] text-[#F6F2FF] mb-1">
            {displayedProject.title}
          </h3>
          <p className="font-mono text-xs sm:text-sm uppercase tracking-[0.14em] text-[#7C3AED] font-semibold">
            {displayedProject.subtitle}
          </p>
        </div>

        {/* Project Preview Image Container */}
        <div className="relative w-full h-[220px] sm:h-[300px] md:h-[340px] rounded-lg border border-white/10 bg-[#030304] overflow-hidden group transition-all duration-500 hover:border-[#7C3AED]/40 hover:shadow-[0_0_30px_rgba(124,58,237,0.15)]">
          {!imageError ? (
            <Image
              key={`${displayedProject.id}-${displayedProject.image}`}
              src={displayedProject.image}
              alt={`${displayedProject.title} Interface Preview`}
              fill
              sizes="(max-width: 768px) 100vw, 60vw"
              priority={true}
              className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
              onError={() => setImageError(true)}
            />
          ) : (
            /* Fallback preview image */
            <div className="w-full h-full flex flex-col items-center justify-center p-6 bg-gradient-to-br from-[#0B0A10] via-[#030304] to-[#160F2C]">
              <div className="w-12 h-12 rounded-full border border-[#7C3AED]/40 flex items-center justify-center text-[#7C3AED] font-mono text-sm mb-3">
                {displayedProject.id}
              </div>
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#F6F2FF] font-semibold">
                {displayedProject.title}
              </span>
              <span className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-[#C9C5D0] mt-1">
                {displayedProject.status} SYSTEM ARCHIVE
              </span>
            </div>
          )}

          {/* Hover overlay button to GitHub */}
          <a
            href={displayedProject.github}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute inset-0 bg-[#030304]/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-[2px] z-10"
          >
            <span className="font-mono text-[0.68rem] uppercase tracking-[0.2em] text-[#F6F2FF] bg-[#7C3AED]/90 border border-[#A855F7] px-4 py-2 rounded-full shadow-[0_0_20px_rgba(124,58,237,0.4)] flex items-center gap-1.5 transition-transform duration-300 group-hover:scale-105">
              <span>VIEW REPOSITORY</span>
              <span className="font-bold">↗</span>
            </span>
          </a>
        </div>

        {/* Technical Description */}
        <p className="text-sm leading-relaxed text-[#C9C5D0] font-sans">
          {displayedProject.description}
        </p>

        {/* Technology Stack Pills */}
        <div>
          <span className="block font-mono text-[0.58rem] uppercase tracking-[0.18em] text-[#C9C5D0]/70 mb-2">
            TECHNOLOGY STACK
          </span>
          <div className="flex flex-wrap gap-2">
            {displayedProject.technologies.map((tech) => (
              <span
                key={tech}
                className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-[#C9C5D0] bg-white/[0.04] border border-white/10 px-3 py-1 rounded-md transition-all duration-200 hover:border-[#7C3AED]/50 hover:text-white hover:bg-[#7C3AED]/10"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Action Buttons & System Metadata */}
        <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3 flex-wrap">
            {/* Primary Action Button */}
            {displayedProject.primaryAction.href ? (
              <a
                href={displayedProject.primaryAction.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-mono text-[0.62rem] uppercase tracking-[0.18em] text-[#F6F2FF] bg-[#7C3AED] hover:bg-[#6D28D9] border border-[#A855F7]/50 px-4 py-2.5 rounded-md shadow-[0_0_15px_rgba(124,58,237,0.3)] transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] min-h-[42px] hover:-translate-y-0.5"
              >
                <span>{displayedProject.primaryAction.label}</span>
                <span className="font-bold">↗</span>
              </a>
            ) : (
              <div className="inline-flex items-center gap-2 font-mono text-[0.62rem] uppercase tracking-[0.18em] text-[#C9C5D0] bg-white/[0.04] border border-white/10 px-4 py-2.5 rounded-md min-h-[42px]">
                <span>{displayedProject.primaryAction.label}</span>
                {displayedProject.primaryAction.note && (
                  <span className="text-[0.55rem] text-[#7C3AED] border-l border-white/10 pl-2">
                    {displayedProject.primaryAction.note}
                  </span>
                )}
              </div>
            )}

            {/* Secondary Action: GitHub */}
            <a
              href={displayedProject.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-mono text-[0.62rem] uppercase tracking-[0.18em] text-[#C9C5D0] hover:text-[#F6F2FF] bg-white/[0.03] hover:bg-white/[0.08] border border-white/10 hover:border-white/30 px-4 py-2.5 rounded-md transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] min-h-[42px] hover:-translate-y-0.5 group"
            >
              <span>GITHUB</span>
              <span className="text-[#7C3AED] font-bold transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
            </a>
          </div>

          <div className="font-mono text-[0.58rem] uppercase tracking-[0.16em] text-[#C9C5D0]/60">
            [ STATUS: ONLINE ]
          </div>
        </div>
      </div>
    </div>
  );
}
