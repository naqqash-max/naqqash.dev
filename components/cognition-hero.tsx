"use client";

import React, { useRef, useEffect, useState } from "react";

const ALIGN = {
  desktop: { scale: 1, x: 1 / 1672, y: 7 / 941 },
  mobile: { scale: 1.02, x: 12 / 853, y: 50 / 1844 },
};

export default function CognitionHero() {
  const heroRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [activeSection, setActiveSection] = useState<string>("");

  // 20-node liquid chain
  const nodesRef = useRef<Array<{ x: number; y: number }>>(
    Array.from({ length: 20 }, () => ({ x: 0, y: 0 }))
  );

  const targetPosRef = useRef({ x: 0, y: 0 });
  const engagementRef = useRef(0);
  const engagementTargetRef = useRef(0);
  const hasPointerEnteredRef = useRef(false);
  const pointerTypeRef = useRef<string>("mouse");
  const isTouchActiveRef = useRef(false);

  const fieldCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const imagesRef = useRef<{
    revealDesktop: HTMLImageElement | null;
    revealMobile: HTMLImageElement | null;
  }>({
    revealDesktop: null,
    revealMobile: null,
  });

  // Track active section for navigation highlight
  useEffect(() => {
    const sections = ["work", "about", "capabilities", "journey", "contact"];
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200;
      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            return;
          }
        }
      }
      if (window.scrollY < 300) {
        setActiveSection("");
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    // Preload reveal images
    const revDesk = new Image();
    revDesk.src = "/images/Reveal_image_desktop.png";

    const revMob = new Image();
    revMob.src = "/images/Reveal_image_mobile.png";

    imagesRef.current.revealDesktop = revDesk;
    imagesRef.current.revealMobile = revMob;

    // Create offscreen field canvas (kept at 0.8x main canvas resolution for performance)
    const fieldCanvas = document.createElement("canvas");
    fieldCanvasRef.current = fieldCanvas;

    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    let animId: number;

    const animate = (timestamp: number) => {
      animId = requestAnimationFrame(animate);

      const hero = heroRef.current;
      const mainCanvas = canvasRef.current;
      const fieldCanvas = fieldCanvasRef.current;
      if (!hero || !mainCanvas || !fieldCanvas) return;

      const mainCtx = mainCanvas.getContext("2d");
      const fieldCtx = fieldCanvas.getContext("2d");
      if (!mainCtx || !fieldCtx) return;

      const rect = hero.getBoundingClientRect();
      const width = rect.width;
      const height = rect.height;

      if (width <= 0 || height <= 0) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      // Resize main canvas
      const mainWidthPx = Math.round(width * dpr);
      const mainHeightPx = Math.round(height * dpr);
      if (mainCanvas.width !== mainWidthPx || mainCanvas.height !== mainHeightPx) {
        mainCanvas.width = mainWidthPx;
        mainCanvas.height = mainHeightPx;
      }

      // Resize offscreen field canvas (0.8x main canvas resolution)
      const fieldWidthPx = Math.max(1, Math.round(width * dpr * 0.8));
      const fieldHeightPx = Math.max(1, Math.round(height * dpr * 0.8));
      if (fieldCanvas.width !== fieldWidthPx || fieldCanvas.height !== fieldHeightPx) {
        fieldCanvas.width = fieldWidthPx;
        fieldCanvas.height = fieldHeightPx;
      }

      const isReducedMotion = reducedMotionQuery.matches;

      // Advance physics chain and engagement
      const factor0 = isReducedMotion ? 1 : 0.36;
      const factorChain = isReducedMotion ? 1 : 0.36;
      const factorEngage = isReducedMotion ? 1 : 0.14;

      const target = targetPosRef.current;
      const nodes = nodesRef.current;

      nodes[0].x += (target.x - nodes[0].x) * factor0;
      nodes[0].y += (target.y - nodes[0].y) * factor0;

      for (let i = 1; i < 20; i++) {
        nodes[i].x += (nodes[i - 1].x - nodes[i].x) * factorChain;
        nodes[i].y += (nodes[i - 1].y - nodes[i].y) * factorChain;
      }

      engagementRef.current += (engagementTargetRef.current - engagementRef.current) * factorEngage;
      const engagement = engagementRef.current;

      // Write CSS variable --p to hero element
      hero.style.setProperty("--p", engagement.toFixed(4));

      // Clear main canvas
      mainCtx.clearRect(0, 0, mainCanvas.width, mainCanvas.height);

      // If engagement is 0 or near zero, skip painting reveal
      if (engagement < 0.001) return;

      // Determine viewport orientation for image and align selection
      const isMobile = window.matchMedia("(max-width: 767px) and (orientation: portrait)").matches;
      const revealImg = isMobile ? imagesRef.current.revealMobile : imagesRef.current.revealDesktop;

      if (!revealImg || !revealImg.complete || revealImg.naturalWidth === 0) {
        return;
      }

      // Clear field canvas and set globalCompositeOperation = "lighter"
      fieldCtx.clearRect(0, 0, fieldCanvas.width, fieldCanvas.height);
      fieldCtx.globalCompositeOperation = "lighter";

      const fieldScaleX = fieldCanvas.width / width;
      const fieldScaleY = fieldCanvas.height / height;

      fieldCtx.save();
      fieldCtx.scale(fieldScaleX, fieldScaleY);

      const headRadius = pointerTypeRef.current === "touch" ? 100 : 240;
      const clock = timestamp / 1000;
      const n = 20;

      // Draw liquid nodes on field canvas
      for (let i = 0; i < n; i++) {
        const t = i / (n - 1);
        const baseRadius = headRadius * (1 - t * 0.58);
        const wobble = isReducedMotion ? 0 : Math.sin(clock * 1.6 + i * 0.9) * headRadius * 0.05;
        const r = Math.max(0, (baseRadius + wobble) * engagement);

        if (r <= 0) continue;

        const alpha = 0.72 - t * 0.22;
        const node = nodes[i];

        const grad = fieldCtx.createRadialGradient(node.x, node.y, 0, node.x, node.y, r);
        grad.addColorStop(0, `rgba(255, 255, 255, ${alpha.toFixed(3)})`);
        grad.addColorStop(0.55, `rgba(255, 255, 255, ${(alpha * 0.78).toFixed(3)})`);
        grad.addColorStop(1, "rgba(255, 255, 255, 0)");

        fieldCtx.fillStyle = grad;
        fieldCtx.beginPath();
        fieldCtx.arc(node.x, node.y, r, 0, Math.PI * 2);
        fieldCtx.fill();
      }

      fieldCtx.restore();

      // Main canvas blur render
      mainCtx.filter = `blur(${10 * dpr}px)`;
      mainCtx.drawImage(fieldCanvas, 0, 0, mainCanvas.width, mainCanvas.height);
      mainCtx.drawImage(fieldCanvas, 0, 0, mainCanvas.width, mainCanvas.height);
      mainCtx.filter = "none";

      mainCtx.globalCompositeOperation = "source-in";

      const align = isMobile ? ALIGN.mobile : ALIGN.desktop;
      const imgW = revealImg.naturalWidth;
      const imgH = revealImg.naturalHeight;

      const baseScale = Math.max(width / imgW, height / imgH);
      const minScaleFactor = Math.max(
        align.scale,
        1 + 2 * Math.abs(align.x),
        1 + 2 * Math.abs(align.y)
      );
      const drawnScale = baseScale * minScaleFactor;
      const drawnW = imgW * drawnScale;
      const drawnH = imgH * drawnScale;

      const drawX = (width - drawnW) / 2 + align.x * drawnW;
      const drawY = (height - drawnH) / 2 + align.y * drawnH;

      mainCtx.drawImage(
        revealImg,
        drawX * dpr,
        drawY * dpr,
        drawnW * dpr,
        drawnH * dpr
      );

      mainCtx.globalCompositeOperation = "source-over";
    };

    animId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animId);
    };
  }, []);

  // Global pointer move listener to ensure smooth mouse tracking across all hero overlay elements
  useEffect(() => {
    const handleGlobalPointerMove = (e: PointerEvent) => {
      const hero = heroRef.current;
      if (!hero) return;
      const rect = hero.getBoundingClientRect();
      const isInside =
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom;

      if (isInside) {
        pointerTypeRef.current = e.pointerType;
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        targetPosRef.current = { x, y };

        if (!hasPointerEnteredRef.current) {
          hasPointerEnteredRef.current = true;
          nodesRef.current.forEach((node) => {
            node.x = x;
            node.y = y;
          });
        }
        engagementTargetRef.current = 1;
      } else if (e.pointerType === "mouse") {
        engagementTargetRef.current = 0;
      }
    };

    window.addEventListener("pointermove", handleGlobalPointerMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", handleGlobalPointerMove);
    };
  }, []);

  const updateTargetPosition = (clientX: number, clientY: number) => {
    if (!heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    targetPosRef.current = { x, y };

    if (!hasPointerEnteredRef.current) {
      hasPointerEnteredRef.current = true;
      nodesRef.current.forEach((node) => {
        node.x = x;
        node.y = y;
      });
    }
  };

  const handlePointerEnter = (e: React.PointerEvent) => {
    pointerTypeRef.current = e.pointerType;
    updateTargetPosition(e.clientX, e.clientY);
    engagementTargetRef.current = 1;
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    pointerTypeRef.current = e.pointerType;
    updateTargetPosition(e.clientX, e.clientY);
    engagementTargetRef.current = 1;
  };

  const handlePointerLeave = (e: React.PointerEvent) => {
    if (e.pointerType === "mouse" || !isTouchActiveRef.current) {
      const hero = heroRef.current;
      if (!hero) return;
      const rect = hero.getBoundingClientRect();
      const isInside =
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom;
      if (!isInside) {
        engagementTargetRef.current = 0;
      }
    }
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    pointerTypeRef.current = e.pointerType;
    updateTargetPosition(e.clientX, e.clientY);

    if (e.pointerType !== "mouse") {
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {
        // fallback if setPointerCapture fails
      }
      isTouchActiveRef.current = true;
    }

    engagementTargetRef.current = 1;
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") {
      isTouchActiveRef.current = false;
      engagementTargetRef.current = 0;
    }
  };

  const handlePointerCancel = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") {
      isTouchActiveRef.current = false;
      engagementTargetRef.current = 0;
    }
  };

  return (
    <main className="w-full h-full">
      {/* Visually hidden H1 for accessibility */}
      <h1 className="sr-only">
        Naqqash Abbasi — CS Graduate, Web Developer, Networking Enthusiast Personal Portfolio Hero
      </h1>

      {/* Hero container */}
      <section
        ref={heroRef}
        className="hero-container relative isolate overflow-hidden w-full h-[100svh] min-h-[34rem] min-w-[320px] bg-[#030304] select-none touch-none"
        onPointerEnter={handlePointerEnter}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerCancel}
      >
        {/* Layer 1: Base portrait (Step 1: Background image entrance) */}
        <div
          className="base-portrait absolute inset-0 bg-cover bg-center animate-portrait-entrance pointer-events-none"
          aria-hidden="true"
        />

        {/* Layer 2: Reveal Canvas (Step 2: Portrait reveal) */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full pointer-events-none"
          aria-hidden="true"
        />

        {/* Layer 3: Interface Chrome */}
        <div className="absolute inset-0 flex flex-col justify-between px-8 sm:px-12 md:px-14 lg:px-16 py-8 sm:py-10 pointer-events-none z-10">
          {/* Top Bar */}
          <header className="w-full flex items-center justify-between pointer-events-none">
            {/* Step 3: Top-Left Monogram + Full Name "NAQQASH ABBASI" */}
            <div className="flex items-center gap-3 pointer-events-auto animate-hero-step-1">
              <svg
                width="28"
                height="28"
                viewBox="0 0 32 32"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-7 h-7 text-[#F6F2FF]"
                aria-hidden="true"
              >
                <path
                  d="M7 24V8L19 24V8"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M22 22L25 10"
                  stroke="#7C3AED"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
                <path
                  d="M26 22L29 10"
                  stroke="#A855F7"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
              <span className="font-mono text-[12px] uppercase tracking-[0.16em] text-[#C9C5D0] font-medium">
                NAQQASH ABBASI
              </span>
            </div>

            {/* Step 5: Top-Centre Navigation */}
            <nav
              aria-label="Main Navigation"
              className="hidden min-[768px]:flex items-center gap-7 lg:gap-8 pointer-events-auto animate-hero-step-3"
            >
              {[
                { id: "work", label: "WORK INDEX" },
                { id: "about", label: "ABOUT" },
                { id: "capabilities", label: "CAPABILITIES" },
                { id: "journey", label: "JOURNEY" },
                { id: "contact", label: "CONTACT" },
              ].map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`nav-link-wipe font-mono text-[11px] lg:text-[12px] uppercase tracking-[0.14em] text-[#C9C5D0] hover:text-[#F6F2FF] transition-all min-h-[44px] inline-flex items-center px-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] ${
                    activeSection === item.id ? "active text-[#F6F2FF]" : ""
                  }`}
                >
                  {item.label}
                </a>
              ))}
            </nav>

            {/* Step 6: Top-Right Github Link */}
            <div className="pointer-events-auto animate-hero-step-4">
              <a
                href="https://github.com/naqqash-max"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-[11px] lg:text-[12px] uppercase tracking-[0.14em] text-[#C9C5D0] hover:text-[#F6F2FF] transition-all min-h-[44px] min-w-[44px] px-2 py-2 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] group"
              >
                <span>GITHUB</span>
                <span className="text-[#7C3AED] font-bold transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
              </a>
            </div>
          </header>

          {/* Bottom Bar */}
          <footer className="w-full flex items-end justify-between pointer-events-none">
            {/* Step 4: Bottom-Left Field Caption & Role */}
            <div className="hidden min-[768px]:block font-mono leading-relaxed pointer-events-auto animate-hero-step-2">
              <div className="text-[10px] uppercase tracking-[0.16em] text-[#7C3AED]">
                [SYS.MODE // COGNITION_FIELD_V2.0]
              </div>
              <div className="text-[12px] lg:text-[13px] font-medium uppercase tracking-[0.12em] text-[#F6F2FF] mt-0.5">
                GRADUATE / WEB DEVELOPER / NETWORKING ENTHUSIAST
              </div>
            </div>

            {/* Step 6: Bottom-Centre Interaction Cue */}
            <div className="flex flex-col items-center gap-2 mx-auto min-[768px]:mx-0 pointer-events-none animate-hero-step-5">
              <div
                className="w-2 h-2 rounded-full bg-[#7C3AED] transition-shadow duration-75"
                style={{
                  boxShadow: `0 0 calc(var(--p, 0) * 16px + 4px) rgba(124, 58, 237, calc(0.4 + var(--p, 0) * 0.6))`,
                }}
                aria-hidden="true"
              />
              <div className="grid grid-cols-1 grid-rows-1 place-items-center h-4">
                <span
                  className="col-start-1 row-start-1 font-mono text-[11px] uppercase tracking-[0.14em] text-[#C9C5D0] whitespace-nowrap transition-opacity duration-75"
                  style={{ opacity: "clamp(0, calc((0.5 - var(--p, 0)) * 2.5), 1)" }}
                >
                  MOVE INTO THE FIELD
                </span>
                <span
                  className="col-start-1 row-start-1 font-mono text-[11px] uppercase tracking-[0.14em] text-[#A855F7] whitespace-nowrap transition-opacity duration-75"
                  style={{ opacity: "clamp(0, calc((var(--p, 0) - 0.5) * 2.5), 1)" }}
                >
                  FORM ACQUIRED
                </span>
              </div>
            </div>

            {/* Step 6: Bottom-Right Section Index Rail */}
            <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.14em] text-[#C9C5D0] pointer-events-auto animate-hero-step-5">
              <span>01</span>
              <div className="w-16 h-[1px] bg-white/20 relative overflow-visible rounded-full">
                <div
                  className="w-1/4 h-full bg-[#7C3AED] absolute left-0 top-0 transition-shadow duration-75"
                  style={{
                    boxShadow: `0 0 calc(var(--p, 0) * 12px + 2px) rgba(168, 85, 247, calc(0.3 + var(--p, 0) * 0.7))`,
                  }}
                />
              </div>
              <span>05</span>
            </div>
          </footer>
        </div>
      </section>
    </main>
  );
}
