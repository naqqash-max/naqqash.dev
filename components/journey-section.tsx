"use client";

import React, { useEffect, useRef, useState } from "react";
import ScrollReveal from "./scroll-reveal";

export interface JourneyMilestone {
  year: string;
  title: string;
  description: string;
  isCurrent?: boolean;
  statusLabel?: string;
}

const milestones: JourneyMilestone[] = [
  {
    year: "2022",
    title: "BS COMPUTER SCIENCE",
    description:
      "Started my BS Computer Science degree at the University of the Punjab, building a foundation in operating systems, networking, and computing fundamentals.",
  },
  {
    year: "2024",
    title: "SYSTEMS & PROJECTS",
    description:
      "Built technical tools including NetVision while gaining hands-on experience with Linux, virtual machines, and network diagnostics.",
  },
  {
    year: "2026",
    title: "CS GRADUATE",
    description:
      "Completed my BS Computer Science degree from the University of the Punjab and focused my career on IT infrastructure and operations.",
  },
  {
    year: "IT SUPPORT",
    title: "IT SUPPORT INTERNSHIP",
    description:
      "Practical IT Support internship experience in Windows OS troubleshooting, basic hardware and software support, IT inventory management, Windows Server exposure, and connectivity troubleshooting.",
    statusLabel: "INTERNSHIP",
  },
  {
    year: "CERTIFIED",
    title: "CCNA & NAVTTC",
    description:
      "Earned Cisco CCNA certification from CORVIT Institute along with NAVTTC certifications in Digital Forensics and Cybersecurity.",
    isCurrent: true,
    statusLabel: "COMPLETED",
  },
];

export default function JourneySection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="journey"
      ref={sectionRef}
      className="relative w-full bg-[#030304] text-[#F6F2FF] py-20 sm:py-28 px-4 sm:px-8 md:px-12 border-t border-white/10 overflow-hidden scroll-mt-6 select-none"
    >
      {/* Background Subtle Grid & Ambient Violet Glow */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff04_1px,transparent_1px),linear-gradient(to_bottom,#ffffff04_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />
      <div className="absolute bottom-1/4 left-10 w-[500px] h-[350px] bg-[#7C3AED]/10 blur-[140px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto relative z-10 space-y-12 sm:space-y-16">
        {/* 1. SECTION HEADER */}
        <ScrollReveal delay={0}>
          <header className="pb-6 border-b border-white/10">
            <div className="inline-flex items-center gap-2 font-mono text-[0.64rem] uppercase tracking-[0.18em] text-[#7C3AED] bg-[#7C3AED]/10 border border-[#7C3AED]/30 px-3 py-1 rounded-full mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#7C3AED] animate-ping" />
              <span>[ CAREER &amp; EDUCATION // 004 ]</span>
            </div>

            <h2 className="font-mono text-3xl sm:text-5xl font-bold uppercase tracking-[0.08em] text-[#F6F2FF] mb-2">
              JOURNEY
            </h2>

            <p className="font-mono text-xs sm:text-sm tracking-[0.14em] text-[#C9C5D0] uppercase">
              EDUCATION, IT EXPERIENCE &amp; CERTIFICATIONS
            </p>
          </header>
        </ScrollReveal>

        {/* 2. DESKTOP TIMELINE PROGRESSION (Hidden on Mobile) */}
        <div className="hidden lg:block relative pt-4 pb-8">
          {/* Horizontal Connecting Line - Subtle drawing left to right */}
          <div className="absolute top-[3.75rem] left-6 right-6 h-[2px] bg-white/10 z-0">
            <div
              className={`h-full bg-gradient-to-r from-white/20 via-[#7C3AED]/70 to-[#A855F7] transition-all duration-1000 cubic-bezier(0.16, 1, 0.3, 1) ${
                isVisible ? "w-full" : "w-0"
              }`}
            />
          </div>

          {/* 5 Milestone Columns */}
          <div className="grid grid-cols-5 gap-6 relative z-10">
            {milestones.map((item, idx) => (
              <div
                key={item.year}
                className={`flex flex-col transition-all duration-700 cubic-bezier(0.16, 1, 0.3, 1) group ${
                  isVisible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-6"
                }`}
                style={{ transitionDelay: `${idx * 140}ms` }}
              >
                {/* Top Year / Status Header */}
                <div className="h-10 flex items-center justify-start gap-2 mb-2">
                  <span className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#F6F2FF] group-hover:text-[#A855F7] transition-colors">
                    {item.year}
                  </span>
                  {item.statusLabel && (
                    <span className="font-mono text-[0.58rem] uppercase tracking-[0.12em] text-[#7C3AED] bg-[#7C3AED]/15 border border-[#7C3AED]/30 px-2 py-0.5 rounded">
                      [ {item.statusLabel} ]
                    </span>
                  )}
                </div>

                {/* Central Node Indicator */}
                <div className="h-6 flex items-center my-1 relative">
                  <div
                    className={`w-5 h-5 rounded-full bg-[#030304] border flex items-center justify-center transition-all duration-300 group-hover:scale-125 ${
                      item.isCurrent
                        ? "border-[#7C3AED] shadow-[0_0_15px_rgba(124,58,237,0.8)]"
                        : "border-white/30 group-hover:border-[#7C3AED]"
                    }`}
                  >
                    <span
                      className={`w-2 h-2 rounded-full ${
                        item.isCurrent ? "bg-[#7C3AED] animate-pulse" : "bg-white/40 group-hover:bg-[#7C3AED]"
                      }`}
                    />
                  </div>

                  {item.isCurrent && (
                    <span className="absolute left-0.5 top-0.5 w-4 h-4 rounded-full border border-[#7C3AED] animate-ping opacity-60 pointer-events-none" />
                  )}
                </div>

                {/* Milestone Text Content */}
                <div className="mt-4 pt-4 border-t border-white/10 group-hover:border-[#7C3AED]/40 transition-colors space-y-2">
                  <h3 className="font-mono text-sm font-bold uppercase tracking-[0.14em] text-[#F6F2FF] group-hover:text-[#A855F7] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#C9C5D0] leading-relaxed font-sans">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 3. MOBILE & TABLET VERTICAL TIMELINE (Hidden on Desktop) */}
        <div className="lg:hidden relative pl-6 space-y-8">
          {/* Vertical Connecting Line - Subtle drawing top to bottom */}
          <div className="absolute left-2 top-2 bottom-2 w-[2px] bg-white/10">
            <div
              className={`w-full bg-gradient-to-b from-white/20 via-[#7C3AED]/70 to-[#A855F7] transition-all duration-1000 cubic-bezier(0.16, 1, 0.3, 1) ${
                isVisible ? "h-full" : "h-0"
              }`}
            />
          </div>

          {milestones.map((item, idx) => (
            <div
              key={`mobile-${item.year}`}
              className={`relative pl-6 transition-all duration-700 cubic-bezier(0.16, 1, 0.3, 1) ${
                isVisible
                  ? "opacity-100 translate-x-0"
                  : "opacity-0 -translate-x-4"
              }`}
              style={{ transitionDelay: `${idx * 140}ms` }}
            >
              {/* Vertical Node Indicator */}
              <div className="absolute left-[-1.05rem] top-1 flex items-center justify-center">
                <div
                  className={`w-5 h-5 rounded-full bg-[#030304] border flex items-center justify-center ${
                    item.isCurrent
                      ? "border-[#7C3AED] shadow-[0_0_12px_rgba(124,58,237,0.8)]"
                      : "border-white/30"
                  }`}
                >
                  <span
                    className={`w-2 h-2 rounded-full ${
                      item.isCurrent ? "bg-[#7C3AED] animate-pulse" : "bg-white/40"
                    }`}
                  />
                </div>
              </div>

              {/* Milestone Content Box */}
              <div className="bg-[#0B0A10]/60 rounded-lg border border-white/10 p-4 space-y-2 hover:border-[#7C3AED]/40 transition-colors">
                <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.16em]">
                  <span className="text-[#F6F2FF]">{item.year}</span>
                  {item.statusLabel && (
                    <span className="text-[0.58rem] text-[#7C3AED] bg-[#7C3AED]/15 border border-[#7C3AED]/30 px-2 py-0.5 rounded">
                      [ {item.statusLabel} ]
                    </span>
                  )}
                </div>

                <h3 className="font-mono text-sm font-bold uppercase tracking-[0.14em] text-[#F6F2FF]">
                  {item.title}
                </h3>

                <p className="text-xs sm:text-sm text-[#C9C5D0] leading-relaxed font-sans">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* 4. SECTION FOOTER */}
        <ScrollReveal delay={300}>
          <footer className="pt-4 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 font-mono text-[0.62rem] uppercase tracking-[0.16em]">
            <div className="flex items-center gap-2 text-[#C9C5D0]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#7C3AED]" />
              <span className="text-[#C9C5D0]/70">ACTIVE DIRECTION:</span>
              <span className="text-[#F6F2FF] font-semibold">
                IT SUPPORT | SYSTEM ADMINISTRATION | NETWORKING
              </span>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-[#C9C5D0]/70">STATUS //</span>
              <span className="text-[#7C3AED] bg-[#7C3AED]/10 border border-[#7C3AED]/30 px-2.5 py-0.5 rounded">
                CCNA CERTIFIED
              </span>
            </div>
          </footer>
        </ScrollReveal>
      </div>
    </section>
  );
}
