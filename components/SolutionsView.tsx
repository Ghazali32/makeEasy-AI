"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ShieldCheck, Lock, Ban, UserCheck, Trash2 } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { solutionsContent, trustSecurityItems } from "@/lib/content";
import {
  CornerBrackets,
  Eyebrow,
  PageIntro,
  SectionHeading,
} from "./GridMarkers";
import { CTASection } from "./CTASection";

const trustIcons = {
  access: ShieldCheck,
  encryption: Lock,
  "no-sale": Ban,
  "human-control": UserCheck,
  deletion: Trash2,
};

export function SolutionsView() {
  const [tab, setTab] = useState(0);
  const activeUseCase = solutionsContent.useCases[tab];

  return (
    <>
      <PageIntro
        label={solutionsContent.intro.label}
        title={solutionsContent.intro.title}
        accent={solutionsContent.intro.accent}
        description={solutionsContent.intro.description}
      />

      {/* Interactive Use-Case Tabs — Dark Carbon */}
      <section className="surface-carbon py-20 md:py-28 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <SectionHeading
            dark
            label="START WITH THE TASK"
            title="Different challenges."
            accent="A considered approach."
          />

          <div
            role="tablist"
            aria-label="Custom AI use cases"
            className="flex flex-wrap gap-2.5 mb-8"
          >
            {solutionsContent.useCases.map((item, i) => {
              const selected = tab === i;
              return (
                <button
                  key={item.label}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  aria-controls="use-case-panel"
                  id={`use-case-${i}`}
                  onClick={() => setTab(i)}
                  className={`relative px-5 py-2.5 rounded-full font-mono text-[11px] uppercase tracking-[0.12em] transition-colors cursor-pointer border ${
                    selected
                      ? "text-[#111111] border-[#ff6320]"
                      : "text-[#b8b8b8] border-white/15 bg-white/[0.03] hover:border-white/35"
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="solutions-tab-pill"
                      transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-full bg-[#ff6320]"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={tab}
              role="tabpanel"
              id="use-case-panel"
              aria-labelledby={`use-case-${tab}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
              className="relative rounded-2xl bg-[#171717] border border-white/12 p-7 sm:p-11 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12"
            >
              <CornerBrackets dark />
              <div className="lg:col-span-5">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#ff6320] block mb-4">
                  THE CHALLENGE
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.025em] leading-snug text-[#f2f2f2]">
                  {activeUseCase.problem}
                </h3>
              </div>

              <div className="lg:col-span-7 space-y-6">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#ff6320] block mb-3">
                    AN APPROACH TO EXPLORE
                  </span>
                  <p className="text-sm sm:text-base text-[#b8b8b8] leading-relaxed">
                    {activeUseCase.approach}
                  </p>
                </div>

                <div className="rounded-xl bg-[#111111] border border-white/10 p-5">
                  <b className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#f2f2f2] block mb-2">
                    What we would need
                  </b>
                  <p className="text-xs sm:text-sm text-[#999999] leading-relaxed">
                    {activeUseCase.needs}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <p className="mt-5 font-mono text-[11px] text-[#7e7e7e]">
            Examples for discovery, not a fixed service catalogue. Your
            requirement may be different.
          </p>
        </div>
      </section>

      {/* Integration Architecture Map — Light Stone */}
      <section className="surface-stone py-20 md:py-28 border-b border-black/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <SectionHeading
            label="CONNECTED, WITH A PURPOSE"
            title="Keep the useful tools."
            accent="Improve the flow."
            description="Integration depends on what each platform supports and the permissions available. We check those dependencies during discovery."
          />

          <div
            data-reveal
            className="rounded-2xl bg-[#efefef] border border-black/15 p-7 sm:p-12 flex flex-col lg:flex-row items-center justify-around gap-8"
          >
            <div className="w-full lg:w-56 flex flex-col gap-3">
              <b className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#5c5c5c] mb-1">
                YOUR INPUTS
              </b>
              {["Documents", "Business knowledge", "Customer requests"].map(
                (item) => (
                  <span
                    key={item}
                    className="px-4 py-3 rounded-lg bg-white border border-black/10 text-sm font-medium text-[#111111] shadow-xs"
                  >
                    {item}
                  </span>
                )
              )}
            </div>

            <span
              aria-hidden="true"
              className="text-3xl text-[#ff6320] rotate-90 lg:rotate-0 font-mono"
            >
              →
            </span>

            <div className="w-full sm:w-64 h-44 rounded-2xl bg-[#111111] text-[#f2f2f2] flex flex-col items-center justify-center p-6 shadow-[10px_12px_0_#ff6320] border border-black/20">
              <div className="font-display text-2xl tracking-[-0.03em]">
                makeasy<strong className="text-[#ff6320]">AI</strong>
              </div>
              <small className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#a0a0a0] mt-3">
                Your scoped workflow
              </small>
            </div>

            <span
              aria-hidden="true"
              className="text-3xl text-[#ff6320] rotate-90 lg:rotate-0 font-mono"
            >
              →
            </span>

            <div className="w-full lg:w-56 flex flex-col gap-3">
              <b className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#5c5c5c] mb-1">
                YOUR NEXT STEPS
              </b>
              {[
                "Approved responses",
                "Structured records",
                "Human decisions",
              ].map((item) => (
                <span
                  key={item}
                  className="px-4 py-3 rounded-lg bg-white border border-black/10 text-sm font-medium text-[#111111] shadow-xs"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Boundaries & Trust Standards — Dark Carbon */}
      <section
        id="boundaries"
        className="surface-carbon py-20 md:py-28 border-b border-white/10"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <SectionHeading
            dark
            label="DESIGNED INTO THE SCOPE"
            title="Trust is a set"
            accent="of working decisions."
          />

          <div
            data-stagger-group
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
          >
            {solutionsContent.standards.map((std, idx) => (
              <article
                key={std.title}
                data-stagger-item
                className="relative rounded-xl bg-[#171717] border border-white/12 p-7 hover:border-[#ff6320]/60 transition-colors"
              >
                <span className="font-mono text-xs text-[#ff6320] block mb-4">
                  0{idx + 1}
                </span>
                <h3 className="font-display text-2xl font-semibold tracking-[-0.02em] text-[#f2f2f2] mb-3">
                  {std.title}
                </h3>
                <p className="text-sm text-[#9e9e9e] leading-relaxed">
                  {std.text}
                </p>
              </article>
            ))}
          </div>

          {/* Trust and Security 5-Item Block */}
          <div
            data-reveal
            className="mt-10 rounded-2xl bg-[#171717] border border-white/12 p-7 sm:p-9"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-5 border-b border-white/10">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#ff6320] mb-1.5">
                  TRUST &amp; SECURITY
                </div>
                <h3 className="font-display text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-[#f2f2f2]">
                  How client data and system access are handled.
                </h3>
              </div>
              <Link
                href="/privacy"
                className="font-mono text-xs uppercase tracking-[0.14em] text-[#ff6320] underline underline-offset-4 hover:text-white shrink-0"
              >
                Read our Privacy Policy →
              </Link>
            </div>

            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {trustSecurityItems.map((item) => {
                const Icon = trustIcons[item.key];
                return (
                  <li
                    key={item.key}
                    className="rounded-xl bg-[#111111] border border-white/10 p-4 flex flex-col gap-3"
                  >
                    <span className="w-9 h-9 rounded-lg bg-[#ff6320]/15 border border-[#ff6320]/30 flex items-center justify-center text-[#ff6320]">
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <span className="text-xs sm:text-sm font-medium text-[#e5e5e5] leading-snug">
                      {item.label}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      {/* Scope Grid — Light Stone */}
      <section className="surface-stone py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <SectionHeading
            label="WHAT HAPPENS NEXT"
            title="From a brief"
            accent="to an agreed build."
          />

          <div
            data-stagger-group
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {solutionsContent.scope.map((card, idx) => (
              <article
                key={card.title}
                data-stagger-item
                className="rounded-2xl bg-[#efefef] border border-black/15 p-8 sm:p-10"
              >
                <Eyebrow className="mb-4">0{idx + 1} / SCOPE</Eyebrow>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-[#111111] mb-6">
                  {card.title}
                </h3>
                <ul className="space-y-3 text-sm text-[#424242]">
                  {card.items.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="text-[#ff6320] font-bold mt-0.5">→</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="What would you like to make easier?"
        text="Describe the challenge. We’ll start with the questions that matter."
      />
    </>
  );
}
