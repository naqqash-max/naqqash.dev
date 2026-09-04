"use client";

import React, { useEffect, useRef, useState } from "react";

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  const stateRef = useRef<"default" | "hover-nav" | "hover-interactive">("default");
  const isMouseDownRef = useRef(false);

  const posRef = useRef({ x: -200, y: -200 });
  const ringPosRef = useRef({ x: -200, y: -200 });
  const glowPosRef = useRef({ x: -200, y: -200 });

  const [isSupported, setIsSupported] = useState(false);

  useEffect(() => {
    // Enable only for desktop fine pointer and when reduced motion is disabled
    const pointerFine = window.matchMedia("(pointer: fine)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!pointerFine || reducedMotion) return;

    setIsSupported(true);
    document.body.classList.add("custom-cursor-active");

    let animId: number;

    const onMouseMove = (e: MouseEvent) => {
      posRef.current = { x: e.clientX, y: e.clientY };

      const target = e.target as HTMLElement | null;
      if (target) {
        const isNavOrInteractive = !!target.closest(
          "a, button, [role='button'], input, textarea, .nav-link-wipe"
        );

        if (isNavOrInteractive) {
          stateRef.current = "hover-interactive";
        } else {
          stateRef.current = "default";
        }
      }
    };

    const onMouseDown = () => {
      isMouseDownRef.current = true;
    };

    const onMouseUp = () => {
      isMouseDownRef.current = false;
    };

    const onMouseLeave = () => {
      posRef.current = { x: -200, y: -200 };
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("mousedown", onMouseDown, { passive: true });
    window.addEventListener("mouseup", onMouseUp, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave, { passive: true });

    // Smooth lerp function for 60fps movement
    const lerp = (a: number, b: number, n: number) => a + (b - a) * n;

    const render = () => {
      animId = requestAnimationFrame(render);

      const targetX = posRef.current.x;
      const targetY = posRef.current.y;

      // Central immediate dot
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;
      }

      // Faint violet ambient glow following pointer with smooth lag
      glowPosRef.current.x = lerp(glowPosRef.current.x, targetX, 0.08);
      glowPosRef.current.y = lerp(glowPosRef.current.y, targetY, 0.08);
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${glowPosRef.current.x}px, ${glowPosRef.current.y}px, 0)`;
      }

      // Outer ring with subtle smooth lag
      ringPosRef.current.x = lerp(ringPosRef.current.x, targetX, 0.2);
      ringPosRef.current.y = lerp(ringPosRef.current.y, targetY, 0.2);

      if (ringRef.current) {
        const state = stateRef.current;
        const isDown = isMouseDownRef.current;

        let scale = 1;
        let borderColor = "rgba(255, 255, 255, 0.2)";
        let glow = "0 0 10px rgba(124, 58, 237, 0.25)";

        if (state === "hover-interactive") {
          scale = 1.35;
          borderColor = "rgba(168, 85, 247, 0.85)";
          glow = "0 0 16px rgba(168, 85, 247, 0.5)";
        }

        if (isDown) {
          scale *= 0.82;
        }

        ringRef.current.style.transform = `translate3d(${ringPosRef.current.x}px, ${ringPosRef.current.y}px, 0) scale(${scale.toFixed(
          3
        )})`;
        ringRef.current.style.borderColor = borderColor;
        ringRef.current.style.boxShadow = glow;
      }
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
      document.removeEventListener("mouseleave", onMouseLeave);
      document.body.classList.remove("custom-cursor-active");
    };
  }, []);

  if (!isSupported) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-50 overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* Faint Violet Pointer Radial Glow (Extremely subtle, low opacity) */}
      <div
        ref={glowRef}
        className="fixed top-0 left-0 w-80 h-80 -ml-40 -mt-40 rounded-full bg-[#7C3AED]/[0.05] blur-[60px] pointer-events-none transition-opacity duration-300"
      />

      {/* Outer Ring with technical crosshair tick marks */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 w-7 h-7 -ml-3.5 -mt-3.5 rounded-full border transition-colors duration-200 ease-out flex items-center justify-center pointer-events-none"
        style={{
          borderColor: "rgba(255, 255, 255, 0.2)",
          boxShadow: "0 0 10px rgba(124, 58, 237, 0.25)",
        }}
      >
        {/* Technical crosshair ticks */}
        <div className="absolute -top-1 w-0.5 h-0.5 bg-[#7C3AED]/80" />
        <div className="absolute -bottom-1 w-0.5 h-0.5 bg-[#7C3AED]/80" />
        <div className="absolute -left-1 h-0.5 w-0.5 bg-[#7C3AED]/80" />
        <div className="absolute -right-1 h-0.5 w-0.5 bg-[#7C3AED]/80" />
      </div>

      {/* Central Immediate Dot */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-1.5 h-1.5 -ml-[3px] -mt-[3px] rounded-full bg-[#7C3AED] shadow-[0_0_8px_#7C3AED] pointer-events-none"
      />
    </div>
  );
}
