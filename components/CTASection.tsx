import React from "react";
import { CornerBrackets } from "./GridMarkers";
import { MagneticButton } from "./MagneticButton";

export function CTASection({
  label = "A GOOD NEXT STEP",
  title = "Let’s make your idea useful.",
  text = "Tell us about your goals. We’ll help define the right starting point.",
}: {
  label?: string;
  title?: string;
  text?: string;
}) {
  return (
    <section className="surface-stone-clean relative py-20 md:py-28 border-t border-black/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div
          data-reveal
          className="relative px-6 py-16 sm:px-12 sm:py-20 md:py-24 flex flex-col items-center text-center"
        >
          <CornerBrackets size="lg" />

          {/* Oversized faint watermark diamond emblem matching reference CTA */}
          <div
            aria-hidden="true"
            data-parallax
            className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-[0.06]"
          >
            <svg viewBox="0 0 200 200" className="w-64 h-64 sm:w-80 sm:h-80">
              <path
                d="M100 12L188 100L144 144L100 100L144 56"
                stroke="#ff6320"
                strokeWidth="24"
                fill="none"
              />
              <path
                d="M100 188L12 100L56 56L100 100L56 144"
                stroke="#111111"
                strokeWidth="24"
                fill="none"
              />
            </svg>
          </div>

          <div className="relative z-10 max-w-2xl mx-auto">
            <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#4e4e4e] mb-4">
              {label}
            </div>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-[-0.04em] leading-[1.02] text-[#111111] mb-5">
              {title}
            </h2>
            <p className="text-sm sm:text-base text-[#4d4d4d] max-w-md mx-auto leading-relaxed mb-9">
              {text}
            </p>
            <MagneticButton href="/contact" variant="orange" size="lg">
              Start a conversation
            </MagneticButton>
          </div>
        </div>
      </div>
    </section>
  );
}
