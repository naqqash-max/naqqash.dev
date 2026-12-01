"use client";

import React from "react";
import ScrollReveal from "./scroll-reveal";

export default function AboutSection() {
  const profileMetadata = [
    { label: "ROLE", value: "IT SUPPORT / SYSADMIN" },
    { label: "PRIMARY FOCUS", value: "INFRASTRUCTURE & NETWORKING" },
    { label: "STATUS", value: "OPEN TO OPPORTUNITIES" },
    { label: "LOCATION", value: "PAKISTAN" },
  ];

  return (
    <section
      id="about"
      className="relative w-full bg-[#030304] text-[#F6F2FF] py-24 sm:py-32 px-4 sm:px-8 md:px-12 border-t border-white/10 overflow-hidden scroll-mt-6 select-none"
    >
      {/* Background Subtle Grid & Ambient Violet Glow */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff04_1px,transparent_1px),linear-gradient(to_bottom,#ffffff04_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[500px] h-[350px] bg-[#7C3AED]/10 blur-[140px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto relative z-10 space-y-16">
        {/* 1. SECTION HEADER */}
        <ScrollReveal delay={0}>
          <header className="pb-6 border-b border-white/10">
            <div className="inline-flex items-center gap-2 font-mono text-[0.64rem] uppercase tracking-[0.18em] text-[#7C3AED] bg-[#7C3AED]/10 border border-[#7C3AED]/30 px-3 py-1 rounded-full mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#7C3AED] animate-ping" />
              <span>[ SYSTEM PROFILE // 002 ]</span>
            </div>

            <h2 className="font-mono text-3xl sm:text-5xl font-bold uppercase tracking-[0.08em] text-[#F6F2FF] mb-2">
              ABOUT
            </h2>

            <p className="font-mono text-xs sm:text-sm tracking-[0.14em] text-[#C9C5D0] uppercase">
              IT SUPPORT / SYSTEM ADMINISTRATION / NETWORKING
            </p>
          </header>
        </ScrollReveal>

        {/* 2. MAIN EDITORIAL INTRODUCTION (Two Columns on Desktop) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Large Hero Statement with Staggered Reveal */}
          <div className="lg:col-span-5 border-l-2 border-[#7C3AED] pl-6 py-2">
            <ScrollReveal delay={100}>
              <h3 className="font-mono text-2xl sm:text-4xl font-bold uppercase tracking-[0.06em] text-[#F6F2FF] leading-tight">
                RELIABLE SYSTEMS.
                <br />
                <span className="text-[#7C3AED]">RESILIENT NETWORKS.</span>
              </h3>
            </ScrollReveal>
            <ScrollReveal delay={200}>
              <span className="block font-mono text-[0.62rem] uppercase tracking-[0.16em] text-[#C9C5D0]/70 mt-4">
                [ PROFILE_SUMMARY // OVERVIEW ]
              </span>
            </ScrollReveal>
          </div>

          {/* Right Column: Refined Concise Biography */}
          <div className="lg:col-span-7 bg-[#0B0A10]/60 rounded-xl border border-white/10 p-6 sm:p-8 backdrop-blur-md space-y-4">
            <ScrollReveal delay={150}>
              <p className="text-base sm:text-lg leading-relaxed text-[#F6F2FF] font-sans">
                I&apos;m a BS Computer Science graduate from the University of the Punjab focused on IT infrastructure, system administration, and networking. I&apos;m interested in building, managing, and maintaining reliable IT environments through practical experience with Windows Server, Active Directory, networking, and IT operations.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={250}>
              <p className="text-sm sm:text-base leading-relaxed text-[#C9C5D0] font-sans">
                I hold a CCNA certification from CORVIT Institute along with NAVTTC certifications in Digital Forensics and Cybersecurity. My practical experience covers Windows Server 2016 and 2019, Active Directory, DNS, DHCP, and Group Policy, as well as IT inventory management, Windows troubleshooting, and computer hardware.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={350}>
              <p className="text-sm sm:text-base leading-relaxed text-[#C9C5D0] font-sans">
                I&apos;m familiar with Jira Service Management and ITSM concepts for structured incident and service request handling. Outside of Windows environments, I use Arch Linux and work with virtual machines in virt-manager for hands-on infrastructure learning.
              </p>
            </ScrollReveal>
          </div>
        </div>

        {/* 3. SYSTEM PROFILE METADATA GRID */}
        <ScrollReveal delay={300}>
          <div className="bg-[#0B0A10]/70 rounded-xl border border-white/10 p-6 sm:p-8 backdrop-blur-md">
            <div className="flex items-center gap-2 font-mono text-[0.62rem] uppercase tracking-[0.18em] text-[#C9C5D0] mb-6 pb-3 border-b border-white/10">
              <span className="w-2 h-2 rounded-full bg-[#7C3AED]" />
              <span>[ SYSTEM PROFILE METADATA ]</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {profileMetadata.map((meta, idx) => (
                <ScrollReveal key={meta.label} delay={350 + idx * 80} distance={16}>
                  <div className="space-y-1">
                    <span className="block font-mono text-[0.58rem] uppercase tracking-[0.18em] text-[#C9C5D0]/70">
                      {meta.label}
                    </span>
                    <span className="font-mono text-xs sm:text-sm font-semibold uppercase tracking-[0.12em] text-[#F6F2FF]">
                      {meta.value}
                    </span>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
