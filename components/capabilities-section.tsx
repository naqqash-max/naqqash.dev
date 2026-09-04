"use client";

import React from "react";
import ScrollReveal from "./scroll-reveal";

// ============================================================================
// OFFICIAL & CRISP VECTOR SVG LOGO COMPONENTS
// ============================================================================

const ReactLogo = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="-11.5 -10.23174 23 20.46348" fill="currentColor" {...props}>
    <circle cx="0" cy="0" r="2.05" fill="currentColor" />
    <g stroke="currentColor" strokeWidth="1" fill="none">
      <ellipse rx="11" ry="4.2" />
      <ellipse rx="11" ry="4.2" transform="rotate(60)" />
      <ellipse rx="11" ry="4.2" transform="rotate(120)" />
    </g>
  </svg>
);

const NextjsLogo = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 180 180" fill="currentColor" {...props}>
    <circle cx="90" cy="90" r="86" fill="currentColor" />
    <path
      d="M149.508 157.52L69.142 54H54v72h14.8V76.538l70.732 91.246a85.836 85.836 0 009.976-10.264z"
      fill="#030304"
    />
    <rect x="115" y="54" width="15" height="72" fill="#030304" />
  </svg>
);

const TypeScriptLogo = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 128 128" fill="currentColor" {...props}>
    <path d="M1.5 1.5h125v125H1.5z" fill="none" stroke="currentColor" strokeWidth="7" />
    <path d="M42 50h36v12H60v52H44V62H42V50z" />
    <path d="M80 102c4 4.5 9 7 15 7 6.5 0 10.5-3.5 10.5-8.5 0-5.5-4-7.5-12-10.5-11.5-4.5-16.5-9.5-16.5-19.5 0-11 9-18.5 22.5-18.5 9 0 16 3 20.5 9.5l-9.5 8c-3-4-7-5.5-11-5.5-5 0-8 3-8 6.5 0 4.5 3 6.5 11 9.5 12.5 5 17.5 10.5 17.5 20.5 0 11.5-9 19-24 19-10.5 0-18.5-4-23.5-11.5l11-8z" />
  </svg>
);

const JavaScriptLogo = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 128 128" fill="currentColor" {...props}>
    <path d="M1.5 1.5h125v125H1.5z" fill="none" stroke="currentColor" strokeWidth="7" />
    <path d="M46 102c3 4 8 6.5 13.5 6.5 7 0 11.5-3.5 11.5-11.5V50H87v47.5C87 112 76 118 60 118c-14.5 0-22.5-7.5-26.5-15.5l12.5-7.5z" />
    <path d="M80 102c4 4.5 9 7 15 7 6.5 0 10.5-3.5 10.5-8.5 0-5.5-4-7.5-12-10.5-11.5-4.5-16.5-9.5-16.5-19.5 0-11 9-18.5 22.5-18.5 9 0 16 3 20.5 9.5l-9.5 8c-3-4-7-5.5-11-5.5-5 0-8 3-8 6.5 0 4.5 3 6.5 11 9.5 12.5 5 17.5 10.5 17.5 20.5 0 11.5-9 19-24 19-10.5 0-18.5-4-23.5-11.5l11-8z" />
  </svg>
);

const TailwindLogo = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.337 6.182 14.976 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C7.666 17.818 9.027 19.2 12.001 19.2c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.337 13.382 8.976 12 6.001 12z" />
  </svg>
);

const NodeLogo = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M12 1.608l10.392 6v12L12 25.608l-10.392-6v-12L12 1.608zm0 2.308L3.208 8.916v9.168L12 23.084l8.792-5V8.916L12 3.916z" />
    <path d="M12 6.5l6.062 3.5v7L12 20.5l-6.062-3.5v-7L12 6.5z" fill="none" stroke="currentColor" strokeWidth="1.5" />
    <circle cx="12" cy="13.5" r="2.5" />
  </svg>
);

const FastApiLogo = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="1.8" />
    <path d="M13 3L6 13h5l-1 8 7-10h-5l1-8z" />
  </svg>
);

const FirebaseLogo = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M3.89 15.672L6.5 2.506a.715.715 0 011.312-.136l2.84 5.378-10.762 7.924zm15.82 1.488l-2.73-14.16a.71.71 0 00-1.282-.266L3.434 17.51l7.85 4.398a1.442 1.442 0 001.386 0l7.04-3.748zM11.954 9.17l-2.07-3.957-6.9 11.967 8.97-8.01z" />
  </svg>
);

const PostgresLogo = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M12 3.5C7.3 3.5 3.5 7.3 3.5 12S7.3 20.5 12 20.5 20.5 16.7 20.5 12 16.7 3.5 12 3.5zm-1 4.5h2v5.5h-2V8zm0 7h2v2h-2v-2z" />
  </svg>
);

const FirestoreLogo = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 15l-4-4h3V8h2v6h3l-4 4z" />
  </svg>
);

const RestApiLogo = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M4 6h16v3H4V6zm0 5h16v3H4v-3zm0 5h16v3H4v-3z" fill="none" stroke="currentColor" strokeWidth="1.5" />
    <circle cx="7" cy="7.5" r="1" />
    <circle cx="7" cy="12.5" r="1" />
    <circle cx="7" cy="17.5" r="1" />
  </svg>
);

const CiscoCcnaLogo = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M4 14v4M7 11v7M10 8v10M13 5v13M16 8v10M19 11v7M22 14v4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const TcpIpLogo = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <circle cx="6" cy="6" r="3" stroke="currentColor" strokeWidth="1.5" fill="none" />
    <circle cx="18" cy="6" r="3" stroke="currentColor" strokeWidth="1.5" fill="none" />
    <circle cx="12" cy="18" r="3" stroke="currentColor" strokeWidth="1.5" fill="none" />
    <path d="M8.5 7.5l7 0M7.5 8.5l3.5 7M16.5 8.5l-3.5 7" stroke="currentColor" strokeWidth="1.5" />
  </svg>
);

const IcmpLogo = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M2 12h4l3-7 4 14 3-9 2 4h4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const NetworkMonitoringLogo = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <rect x="2" y="3" width="20" height="14" rx="2" fill="none" stroke="currentColor" strokeWidth="1.8" />
    <path d="M8 21h8M12 17v4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    <path d="M6 10l3-3 3 3 6-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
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

const LinuxLogo = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M12 2c-3.3 0-6 2.7-6 6 0 2.2 1.2 4.1 3 5.2V16c0 1.1.9 2 2 2h2c1.1 0 2-.9 2-2v-2.8c1.8-1.1 3-3 3-5.2 0-3.3-2.7-6-6-6zm-2 18c-1.1 0-2 .9-2 2h8c0-1.1-.9-2-2-2h-4z" />
  </svg>
);

const VsCodeLogo = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M23.15 2.587L18.21.21a1.494 1.494 0 00-1.705.291L7.52 9.296 3.197 6.016a.748.748 0 00-1.01.127L.18 8.7a.75.75 0 00.126 1.054L4.85 13.25.306 16.745a.748.748 0 00-.126 1.054l2.007 2.558a.748.748 0 001.01.127l4.323-3.28 8.985 8.795a1.494 1.494 0 001.705.291l4.94-2.377A1.5 1.5 0 0024 22.865V3.977a1.5 1.5 0 00-.85-1.39zM18 17.55l-6.85-5.55L18 6.45v11.1z" />
  </svg>
);

// ============================================================================
// UNIFIED TECH STACK SEQUENCE (ALL TECHNOLOGIES IN ONE LINE)
// ============================================================================

export interface TechItem {
  id: string;
  name: string;
  svg: (props: React.SVGProps<SVGSVGElement>) => React.JSX.Element;
}

const unifiedTechStack: TechItem[] = [
  { id: "react", name: "REACT", svg: ReactLogo },
  { id: "nextjs", name: "NEXT.JS", svg: NextjsLogo },
  { id: "typescript", name: "TYPESCRIPT", svg: TypeScriptLogo },
  { id: "javascript", name: "JAVASCRIPT", svg: JavaScriptLogo },
  { id: "tailwind", name: "TAILWIND CSS", svg: TailwindLogo },
  { id: "nodejs", name: "NODE.JS", svg: NodeLogo },
  { id: "fastapi", name: "FASTAPI", svg: FastApiLogo },
  { id: "firebase", name: "FIREBASE", svg: FirebaseLogo },
  { id: "postgresql", name: "POSTGRESQL", svg: PostgresLogo },
  { id: "firestore", name: "FIRESTORE", svg: FirestoreLogo },
  { id: "restapi", name: "REST APIS", svg: RestApiLogo },
  { id: "ccna", name: "CCNA CONCEPTS", svg: CiscoCcnaLogo },
  { id: "tcpip", name: "TCP / IP", svg: TcpIpLogo },
  { id: "icmp", name: "ICMP TELEMETRY", svg: IcmpLogo },
  { id: "netmon", name: "NETWORK MONITORING", svg: NetworkMonitoringLogo },
  { id: "git", name: "GIT", svg: GitLogo },
  { id: "github", name: "GITHUB", svg: GithubLogo },
  { id: "linux", name: "LINUX", svg: LinuxLogo },
  { id: "vscode", name: "VS CODE", svg: VsCodeLogo },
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
                TECH STACK / SYSTEMS / TOOLS
              </p>
            </div>

            <div className="font-mono text-xs uppercase tracking-[0.16em] text-[#C9C5D0] bg-white/[0.03] border border-white/10 px-4 py-2 rounded-lg flex items-center gap-2 self-start md:self-end">
              <span className="text-[#7C3AED] font-bold">UNIFIED STACK //</span>
              <span className="text-white font-bold">{String(unifiedTechStack.length).padStart(2, "0")} TECHNOLOGIES</span>
            </div>
          </header>
        </ScrollReveal>

        {/* 2. SHORT SUPPORTING TEXT */}
        <ScrollReveal delay={120}>
          <div className="border-l-2 border-[#7C3AED] pl-4 sm:pl-6 py-1">
            <h3 className="font-mono text-lg sm:text-2xl font-bold uppercase tracking-[0.06em] text-[#F6F2FF]">
              TECHNOLOGIES I USE TO BUILD, CONNECT AND EXPLORE.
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

      {/* 4. COMPACT SECTION FOOTER */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 md:px-12 relative z-10 pt-8 sm:pt-10">
        <ScrollReveal delay={280}>
          <footer className="border-t border-white/10 pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 font-mono text-[0.62rem] uppercase tracking-[0.16em]">
            <div className="flex items-center gap-2 text-[#C9C5D0]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#7C3AED]" />
              <span className="text-[#C9C5D0]/70">CURRENT DIRECTION:</span>
              <span className="text-[#F6F2FF] font-semibold">WEB DEVELOPMENT + NETWORKING</span>
            </div>

            <div className="flex items-center gap-2">
              {["BUILDING", "LEARNING", "EXPLORING"].map((tag) => (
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
