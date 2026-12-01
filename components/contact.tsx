"use client";

import React from "react";
import ScrollReveal from "./scroll-reveal";

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="relative w-full bg-[#030304] text-[#F6F2FF] pt-20 sm:pt-28 pb-12 px-4 sm:px-8 md:px-12 border-t border-white/10 overflow-hidden scroll-mt-6 select-none"
    >
      {/* Background Subtle Grid & Ambient Radial Violet Glow */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff04_1px,transparent_1px),linear-gradient(to_bottom,#ffffff04_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />
      <div className="absolute bottom-12 right-1/4 w-[550px] h-[350px] bg-[#7C3AED]/10 blur-[160px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto relative z-10 space-y-16 sm:space-y-20">
        {/* 1. SECTION HEADER */}
        <ScrollReveal delay={0}>
          <header className="pb-6 border-b border-white/10">
            <div className="inline-flex items-center gap-2 font-mono text-[0.64rem] uppercase tracking-[0.18em] text-[#7C3AED] bg-[#7C3AED]/10 border border-[#7C3AED]/30 px-3 py-1 rounded-full mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#7C3AED] animate-ping" />
              <span>[ CONNECTION // 005 ]</span>
            </div>
          </header>
        </ScrollReveal>

        {/* 2. TWO-COLUMN DESKTOP / STACKED MOBILE TERMINAL COMPOSITION */}
        <div className="grid lg:grid-cols-12 gap-10 sm:gap-16 items-start">
          {/* LEFT SIDE: Headline, Supporting Text & Terminal Visual */}
          <div className="lg:col-span-6 space-y-6 sm:space-y-8">
            <ScrollReveal delay={100} distance={20}>
              <h2 className="font-mono text-4xl sm:text-6xl font-bold uppercase tracking-[0.06em] text-[#F6F2FF] leading-[1.05]">
                LET'S
                <br />
                <span className="text-[#7C3AED]">CONNECT.</span>
              </h2>
            </ScrollReveal>

            <ScrollReveal delay={180} distance={16}>
              <p className="text-sm sm:text-base text-[#C9C5D0] leading-relaxed max-w-lg font-sans">
                Open to opportunities in IT Support, System Administration, Networking, and IT Operations.
              </p>
            </ScrollReveal>

            {/* Decorative Terminal Visual */}
            <ScrollReveal delay={240} distance={16}>
              <div className="pt-2">
                <div className="font-mono text-xs sm:text-sm text-[#7C3AED] bg-white/[0.02] border border-white/10 px-4 py-2.5 rounded-lg inline-flex items-center gap-2">
                  <span className="text-[#C9C5D0]/60">&gt;</span>
                  <span>./connect --email</span>
                  <span className="w-2 h-4 bg-[#7C3AED] animate-pulse inline-block ml-0.5" />
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* RIGHT SIDE: Single Email Contact Panel */}
          <div className="lg:col-span-6">
            <ScrollReveal delay={200} distance={24}>
              <div className="bg-[#0B0A10]/90 border border-white/10 rounded-xl overflow-hidden shadow-2xl transition-all duration-300">
                {/* Panel Header */}
                <div className="bg-white/[0.03] border-b border-white/10 px-5 py-3.5 flex items-center justify-between font-mono text-[0.62rem] uppercase tracking-[0.18em]">
                  <div className="flex items-center gap-2 text-[#7C3AED]">
                    <span className="w-2 h-2 rounded-full bg-[#7C3AED] animate-ping" />
                    <span className="font-bold">PRIMARY DIRECT CONTACT</span>
                  </div>
                  <span className="text-[#C9C5D0]/60">STATUS: ACTIVE</span>
                </div>

                <div className="p-6 sm:p-8 space-y-4">
                  {/* Single Clickable Email Contact CTA with Refined Hover */}
                  <a
                    href="mailto:naqqashabbaxi@gmail.com"
                    className="group flex items-center justify-between p-5 sm:p-6 rounded-xl border border-white/10 bg-[#030304]/80 hover:bg-[#7C3AED]/15 hover:border-[#7C3AED]/60 hover:shadow-[0_0_25px_rgba(124,58,237,0.25)] transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED]"
                  >
                    <div className="space-y-1.5">
                      <div className="font-mono text-[0.64rem] uppercase tracking-[0.18em] text-[#7C3AED] font-semibold">
                        EMAIL
                      </div>
                      <div className="font-mono text-base sm:text-lg font-bold tracking-[0.08em] text-[#F6F2FF] group-hover:text-[#A855F7] transition-colors break-all">
                        naqqashabbaxi@gmail.com
                      </div>
                    </div>

                    <div className="w-10 h-10 rounded-full bg-white/[0.04] border border-white/10 flex items-center justify-center text-[#C9C5D0] group-hover:text-[#F6F2FF] group-hover:border-[#7C3AED] group-hover:bg-[#7C3AED] transition-all duration-300 shrink-0 ml-4">
                      <svg
                        className="w-4 h-4 transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M7 17L17 7M17 7H7M17 7V17"
                        />
                      </svg>
                    </div>
                  </a>

                  {/* WhatsApp Contact Link */}
                  <a
                    href="https://wa.me/923045820965"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between p-5 sm:p-6 rounded-xl border border-white/10 bg-[#030304]/80 hover:bg-[#7C3AED]/15 hover:border-[#7C3AED]/60 hover:shadow-[0_0_25px_rgba(124,58,237,0.25)] transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED]"
                  >
                    <div className="space-y-1.5">
                      <div className="font-mono text-[0.64rem] uppercase tracking-[0.18em] text-[#7C3AED] font-semibold">
                        WHATSAPP
                      </div>
                      <div className="font-mono text-sm sm:text-base font-bold tracking-[0.08em] text-[#F6F2FF] group-hover:text-[#A855F7] transition-colors break-all">
                        +92 304 5820965
                      </div>
                    </div>

                    <div className="w-10 h-10 rounded-full bg-white/[0.04] border border-white/10 flex items-center justify-center text-[#C9C5D0] group-hover:text-[#F6F2FF] group-hover:border-[#7C3AED] group-hover:bg-[#7C3AED] transition-all duration-300 shrink-0 ml-4">
                      <svg
                        className="w-4 h-4 transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M7 17L17 7M17 7H7M17 7V17"
                        />
                      </svg>
                    </div>
                  </a>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>

        {/* 3. MINIMAL FOOTER */}
        <ScrollReveal delay={300}>
          <footer className="pt-10 border-t border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-6 font-mono text-[0.64rem] uppercase tracking-[0.16em] text-[#C9C5D0]">
            <div className="space-y-1">
              <div className="text-[#F6F2FF] font-bold tracking-[0.18em]">NAQQASH ABBASI</div>
              <div className="text-[#C9C5D0]/60 text-[0.58rem]">
                IT SUPPORT | SYSTEM ADMINISTRATION | NETWORKING
              </div>
            </div>

            <div className="text-[#C9C5D0]/60 text-[0.58rem]">
              © {new Date().getFullYear()} NAQQASH ABBASI
            </div>
          </footer>
        </ScrollReveal>
      </div>
    </section>
  );
}
