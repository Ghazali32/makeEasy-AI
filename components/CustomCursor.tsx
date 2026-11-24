"use client";

import React, { useEffect, useRef, useState } from "react";

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<"default" | "pointer" | "cta">("default");

  useEffect(() => {
    if (typeof window === "undefined") return;
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;

    let mouseX = -100;
    let mouseY = -100;
    let curX = -100;
    let curY = -100;
    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      setVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return;
      if (target.closest('[data-cursor="cta"]')) {
        setMode("cta");
      } else if (
        target.closest("a, button, summary, input, textarea, select, [role='tab']")
      ) {
        setMode("pointer");
      } else {
        setMode("default");
      }
    };

    const onLeave = () => setVisible(false);

    const tick = () => {
      curX += (mouseX - curX) * 0.2;
      curY += (mouseY - curY) * 0.2;
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${curX}px, ${curY}px, 0)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className={`pointer-events-none fixed top-0 left-0 z-[100] -translate-x-1/2 -translate-y-1/2 transition-opacity duration-200 hidden lg:block ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      <div
        className={`rounded-full transition-all duration-200 ease-out flex items-center justify-center ${
          mode === "cta"
            ? "w-11 h-11 border border-[#ff6320] bg-[#ff6320]/15 scale-110"
            : mode === "pointer"
            ? "w-8 h-8 border border-[#ff6320]/80 bg-[#ff6320]/10"
            : "w-4 h-4 border border-[#111111]/40 bg-[#ff6320]/70"
        }`}
      >
        {mode === "cta" && (
          <span className="w-1.5 h-1.5 rounded-full bg-[#ff6320]" />
        )}
      </div>
    </div>
  );
}
