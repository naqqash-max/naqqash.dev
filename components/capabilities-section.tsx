"use client";

import React from "react";
import ScrollReveal from "./scroll-reveal";

// ============================================================================
// CRISP VECTOR SVG LOGO COMPONENTS FOR INFRASTRUCTURE, NETWORKING & IT OPS
// ============================================================================

const WindowsServerLogo = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M3 5.5L10.5 4.4V11.3H3V5.5ZM11.5 4.2L21 2.8V11.3H11.5V4.2ZM3 12.3H10.5V19.3L3 18.2V12.3ZM11.5 12.3H21V20.8L11.5 19.4V12.3Z" />
  </svg>
);

const ActiveDirectoryLogo = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" {...props}>
    <rect x="9" y="3" width="6" height="4" rx="1" />
    <rect x="3" y="16" width="6" height="4" rx="1" />
    <rect x="15" y="16" width="6" height="4" rx="1" />
    <path d="M12 7v4M6 16v-3a2 2 0 012-2h8a2 2 0 012 2v3" strokeLinecap="round" />
  </svg>
);

const GroupPolicyLogo = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" {...props}>
    <path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6l7-3z" strokeLinejoin="round" />
    <path d="M9.5 12l1.8 1.8L15 10" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const DnsLogo = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" {...props}>
    <circle cx="12" cy="12" r="9" />
    <ellipse cx="12" cy="12" rx="4" ry="9" />
    <path d="M3.5 9h17M3.5 15h17" />
  </svg>
);

const DhcpLogo = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" {...props}>
    <rect x="4" y="4" width="16" height="5" rx="1.2" />
    <rect x="4" y="15" width="7" height="5" rx="1.2" />
    <rect x="13" y="15" width="7" height="5" rx="1.2" />
    <path d="M12 9v3M7.5 15v-3h9v3" strokeLinecap="round" />
  </svg>
);

const CiscoCcnaLogo = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M4 14v4M7 11v7M10 8v10M13 5v13M16 8v10M19 11v7M22 14v4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const TcpIpLogo = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" {...props}>
    <circle cx="6" cy="6" r="3" />
    <circle cx="18" cy="6" r="3" />
    <circle cx="12" cy="18" r="3" />
    <path d="M8.5 7.5h7M7.5 8.5l3.5 7M16.5 8.5l-3.5 7" />
  </svg>
);

const RoutingSwitchingLogo = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" {...props}>
    <rect x="3" y="6" width="18" height="12" rx="2" />
    <path d="M7 10h4m2 0h4M7 14h4m2 0h4" strokeLinecap="round" />
  </svg>
);

const LinuxLogo = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M12 2c-3.3 0-6 2.7-6 6 0 2.2 1.2 4.1 3 5.2V16c0 1.1.9 2 2 2h2c1.1 0 2-.9 2-2v-2.8c1.8-1.1 3-3 3-5.2 0-3.3-2.7-6-6-6zm-2 18c-1.1 0-2 .9-2 2h8c0-1.1-.9-2-2-2h-4z" />
  </svg>
);

const VirtualizationLogo = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" {...props}>
    <rect x="3" y="4" width="11" height="9" rx="1.5" />
    <rect x="10" y="11" width="11" height="9" rx="1.5" />
  </svg>
);

const PowerShellLogo = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
    <rect x="3" y="4" width="18" height="16" rx="2" />
    <path d="M7 9l4 3-4 3M13 15h4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const ItsmLogo = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" {...props}>
    <rect x="4" y="4" width="16" height="16" rx="2" />
    <path d="M8 9h8M8 13h5M8 17h3" strokeLinecap="round" />
  </svg>
);

const HardwareSupportLogo = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" {...props}>
    <rect x="7" y="7" width="10" height="10" rx="1.5" />
    <path d="M9 3v4M15 3v4M9 17v4M15 17v4M3 9h4M3 15h4M17 9h4M17 15h4" strokeLinecap="round" />
  </svg>
);

const GitLogo = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M21.707 11.293l-9-9a.999.999 0 00-1.414 0l-9 9a.999.999 0 000 1.414l9 9c.195.195.451.293.707.293s.512-.098.707-.293l9-9a.999.999 0 000-1.414zM12 19.586L4.414 12 12 4.414 19.586 12 12 19.586z" />
    <circle cx="12" cy="12" r="2" />
  </svg>
);

const GithubLogo = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M12 2A10 10 0 002 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.1-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0012 2z" />
  </svg>
);

// ============================================================================
// UNIFIED SYSTEMS & NETWORKING STACK + ORGANIZED CAPABILITIES MATRIX
// ============================================================================

export interface TechItem {
  id: string;
  name: string;
  svg: (props: React.SVGProps<SVGSVGElement>) => React.JSX.Element;
}

export interface CapabilityCategory {
  code: string;
  title: string;
  skills: string[];
}

const unifiedTechStack: TechItem[] = [
  { id: "winserver", name: "WINDOWS SERVER", svg: WindowsServerLogo },
  { id: "ad", name: "ACTIVE DIRECTORY", svg: ActiveDirectoryLogo },
  { id: "gpo", name: "GROUP POLICY", svg: GroupPolicyLogo },
  { id: "dns", name: "DNS", svg: DnsLogo },
  { id: "dhcp", name: "DHCP", svg: DhcpLogo },
  { id: "ccna", name: "CCNA", svg: CiscoCcnaLogo },
  { id: "tcpip", name: "TCP / IP", svg: TcpIpLogo },
  { id: "routing", name: "ROUTING & SWITCHING", svg: RoutingSwitchingLogo },
  { id: "archlinux", name: "ARCH LINUX", svg: LinuxLogo },
  { id: "virtmanager", name: "VIRT-MANAGER", svg: VirtualizationLogo },
  { id: "powershell", name: "POWERSHELL", svg: PowerShellLogo },
  { id: "jira", name: "JIRA SERVICE MGMT", svg: ItsmLogo },
  { id: "hardware", name: "HARDWARE SUPPORT", svg: HardwareSupportLogo },
  { id: "git", name: "GIT", svg: GitLogo },
  { id: "github", name: "GITHUB", svg: GithubLogo },
];

const capabilityCategories: CapabilityCategory[] = [
  {
    code: "SYS.01",
    title: "System Administration",
    skills: [
      "Windows Server 2016 / 2019",
      "Active Directory",
      "Group Policy Management",
      "DNS",
      "DHCP",
      "User and Computer Management",
      "Windows Administration",
    ],
  },
  {
    code: "NET.02",
    title: "Networking",
    skills: [
      "CCNA Networking Fundamentals",
      "TCP/IP",
      "IPv4 Addressing and Subnetting",
      "LAN and WAN",
      "VLAN Fundamentals",
      "Routing and Switching",
      "DNS Troubleshooting",
    ],
  },
  {
    code: "SUP.03",
    title: "IT Support",
    skills: [
      "Hardware Troubleshooting",
      "Windows OS Troubleshooting",
      "Software Installation and Configuration",
      "IT Inventory Management",
      "User Account Management",
      "Technical Support",
    ],
  },
  {
    code: "LNX.04",
    title: "Linux and Virtualization",
    skills: [
      "Arch Linux",
      "Linux Fundamentals",
      "Virtual Machines",
      "virt-manager",
    ],
  },
  {
    code: "ITSM.05",
    title: "IT Service Management",
    skills: [
      "Jira Service Management",
      "Incident Management Fundamentals",
      "Service Requests",
      "Ticket Management",
    ],
  },
];

export default function CapabilitiesSection() {
  // Duplicate array twice to ensure seamless infinite marquee looping
  const marqueeItems = [...unifiedTechStack, ...unifiedTechStack];

  return (
    <section
      id="capabilities"
      className="relative w-full bg-[#030304] text-[#F6F2FF] py-16 sm:py-24 border-t border-white/10 overflow-hidden scroll-mt-6 select-none"
    >
      {/* Background Subtle Grid & Ambient Violet Glow */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff04_1px,transparent_1px),linear-gradient(to_bottom,#ffffff04_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[320px] bg-[#7C3AED]/10 blur-[150px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 md:px-12 relative z-10 space-y-8 sm:space-y-10">
        {/* 1. SECTION HEADER */}
        <ScrollReveal delay={0}>
          <header className="pb-6 border-b border-white/10 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-[0.64rem] uppercase tracking-[0.18em] text-[#7C3AED] bg-[#7C3AED]/10 border border-[#7C3AED]/30 px-3 py-1 rounded-full mb-3">
                <span className="w-1.5 h-1.5 rounded-full bg-[#7C3AED] animate-ping" />
                <span>[ TECHNICAL PROFILE // 003 ]</span>
              </div>

              <h2 className="font-mono text-3xl sm:text-5xl font-bold uppercase tracking-[0.08em] text-[#F6F2FF] mb-2">
                CAPABILITIES
              </h2>

              <p className="font-mono text-xs sm:text-sm tracking-[0.14em] text-[#C9C5D0] uppercase">
                INFRASTRUCTURE / NETWORKING / IT OPERATIONS
              </p>
            </div>

            <div className="font-mono text-xs uppercase tracking-[0.16em] text-[#C9C5D0] bg-white/[0.03] border border-white/10 px-4 py-2 rounded-lg flex items-center gap-2 self-start md:self-end">
              <span className="text-[#7C3AED] font-bold">CORE DOMAINS //</span>
              <span className="text-white font-bold">05 CATEGORIES</span>
            </div>
          </header>
        </ScrollReveal>

        {/* 2. SHORT SUPPORTING TEXT */}
        <ScrollReveal delay={120}>
          <div className="border-l-2 border-[#7C3AED] pl-4 sm:pl-6 py-1">
            <h3 className="font-mono text-lg sm:text-2xl font-bold uppercase tracking-[0.06em] text-[#F6F2FF]">
              SYSTEMS, NETWORKS, AND TOOLS I USE TO SUPPORT AND MAINTAIN IT INFRASTRUCTURE.
            </h3>
          </div>
        </ScrollReveal>
      </div>

      {/* 3. ONE SINGLE CONTINUOUS HORIZONTAL TECH STACK MARQUEE CENTERPIECE */}
      <ScrollReveal delay={200}>
        <div className="single-marquee-group relative mt-8 sm:mt-12 w-full border-t border-b border-white/10 py-6 sm:py-8 overflow-hidden bg-[#0B0A10]/40">
          {/* Left & Right Viewport Edge Gradient Fade Overlays */}
          <div className="absolute top-0 bottom-0 left-0 w-20 sm:w-44 bg-gradient-to-r from-[#030304] via-[#030304]/90 to-transparent z-20 pointer-events-none" />
          <div className="absolute top-0 bottom-0 right-0 w-20 sm:w-44 bg-gradient-to-l from-[#030304] via-[#030304]/90 to-transparent z-20 pointer-events-none" />

          <div className="overflow-hidden w-full whitespace-nowrap">
            <div className="animate-marquee-left-single flex items-center">
              {marqueeItems.map((item, idx) => {
                const IconComponent = item.svg;
                return (
                  <React.Fragment key={`single-marquee-${item.id}-${idx}`}>
                    <div className="group flex items-center gap-2.5 sm:gap-3.5 px-3 sm:px-5 py-2 rounded-lg hover:bg-white/[0.04] hover:scale-[1.04] transition-all duration-200 cursor-default shrink-0">
                      <IconComponent className="w-6 h-6 sm:w-8 sm:h-8 text-[#C9C5D0]/80 group-hover:text-[#A855F7] group-hover:drop-shadow-[0_0_10px_rgba(168,85,247,0.8)] transition-all duration-200" />
                      <span className="font-mono text-xs sm:text-sm lg:text-base font-semibold tracking-[0.14em] uppercase text-[#C9C5D0] group-hover:text-[#F6F2FF] transition-colors duration-200">
                        {item.name}
                      </span>
                    </div>

                    {/* Subtle Separator Dot */}
                    <span className="text-[#7C3AED]/50 font-mono text-xs sm:text-sm select-none shrink-0 px-2 sm:px-4">
                      ·
                    </span>
                  </React.Fragment>
                );
              })}
            </div>
          </div>
        </div>
      </ScrollReveal>

      {/* 4. ORGANIZED CAPABILITIES MATRIX */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 md:px-12 relative z-10 pt-10 sm:pt-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {capabilityCategories.map((category, idx) => (
            <ScrollReveal key={category.code} delay={120 + idx * 70} distance={18}>
              <div className="h-full bg-[#0B0A10]/60 rounded-xl border border-white/10 p-5 sm:p-6 backdrop-blur-md hover:border-[#7C3AED]/40 transition-colors duration-300 flex flex-col justify-between gap-4">
                <div>
                  <div className="flex items-center justify-between gap-2 pb-3 mb-4 border-b border-white/10">
                    <span className="font-mono text-[0.6rem] uppercase tracking-[0.18em] text-[#7C3AED] font-bold">
                      [ {category.code} ]
                    </span>
                    <span className="font-mono text-[0.58rem] uppercase tracking-[0.14em] text-[#C9C5D0]/60">
                      {String(category.skills.length).padStart(2, "0")} ITEMS
                    </span>
                  </div>

                  <h4 className="font-mono text-sm sm:text-base font-bold uppercase tracking-[0.1em] text-[#F6F2FF] mb-4">
                    {category.title}
                  </h4>

                  <ul className="space-y-2">
                    {category.skills.map((skill) => (
                      <li
                        key={skill}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-[#C9C5D0] font-sans"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#7C3AED] mt-1.5 shrink-0" />
                        <span>{skill}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>

      {/* 5. COMPACT SECTION FOOTER */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 md:px-12 relative z-10 pt-8 sm:pt-10">
        <ScrollReveal delay={280}>
          <footer className="border-t border-white/10 pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 font-mono text-[0.62rem] uppercase tracking-[0.16em]">
            <div className="flex items-center gap-2 text-[#C9C5D0]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#7C3AED]" />
              <span className="text-[#C9C5D0]/70">CURRENT DIRECTION:</span>
              <span className="text-[#F6F2FF] font-semibold">
                IT SUPPORT | SYSTEM ADMINISTRATION | NETWORKING
              </span>
            </div>

            <div className="flex items-center gap-2">
              {["SUPPORTING", "ADMINISTERING", "NETWORKING"].map((tag) => (
                <span
                  key={tag}
                  className="text-[0.58rem] text-[#C9C5D0]/80 bg-white/[0.03] border border-white/10 px-2.5 py-0.5 rounded"
                >
                  [ {tag} ]
                </span>
              ))}
            </div>
          </footer>
        </ScrollReveal>
      </div>
    </section>
  );
}
