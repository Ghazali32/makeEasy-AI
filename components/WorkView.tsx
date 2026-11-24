"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { workDemoSets } from "@/lib/content";
import { CornerBrackets, PageIntro, SectionHeading } from "./GridMarkers";
import { CTASection } from "./CTASection";

export function WorkView() {
  const [demo, setDemo] = useState(0);
  const [scenario, setScenario] = useState(0);
  const activeDemo = workDemoSets[demo];

  const scenarioLabels = [
    "An everyday request",
    "An unclear situation",
    "A decision boundary",
  ];

  return (
    <>
      <PageIntro
        label="OUR WORK / CONCEPT LAB"
        title="See the thinking."
        accent="Try the next step."
        description="Explore interactive examples of how a scoped assistant could handle a request. These are scripted concepts, not live agents or completed client case studies."
      />

      {/* Interactive Concept Lab — Dark Carbon */}
      <section className="surface-carbon py-20 md:py-28 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-wrap gap-2.5 mb-8">
            {workDemoSets.map((item, i) => (
              <button
                key={item.name}
                type="button"
                aria-pressed={demo === i}
                onClick={() => {
                  setDemo(i);
                  setScenario(0);
                }}
                className={`px-5 py-2.5 rounded-full font-mono text-[11px] uppercase tracking-[0.12em] border transition-colors cursor-pointer ${
                  demo === i
                    ? "bg-[#ff6320] text-[#111111] border-[#ff6320] font-semibold"
                    : "bg-white/[0.03] text-[#c2c2c2] border-white/15 hover:border-white/35"
                }`}
              >
                {item.name}
              </button>
            ))}
          </div>

          <div className="rounded-2xl bg-[#161616] border border-white/12 overflow-hidden grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-5 p-7 sm:p-10 border-b lg:border-b-0 lg:border-r border-white/10">
              <span className="inline-block font-mono text-[10px] uppercase tracking-[0.16em] px-3 py-1 rounded-full border border-white/20 text-[#cccccc] mb-6">
                SCRIPTED, INTERACTIVE CONCEPT
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-[#f2f2f2] mb-3">
                {activeDemo.title}
              </h3>
              <p className="text-sm text-[#999999] leading-relaxed mb-7">
                Choose a scenario. Compare the next step with the information
                and permissions available.
              </p>

              <div className="space-y-2">
                {scenarioLabels.map((label, i) => {
                  const active = scenario === i;
                  return (
                    <button
                      key={label}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setScenario(i)}
                      className={`w-full flex items-center gap-4 px-4 py-3.5 rounded-xl border text-left text-xs sm:text-sm transition-all cursor-pointer ${
                        active
                          ? "bg-[#ff6320] text-[#111111] border-[#ff6320] font-semibold"
                          : "bg-white/[0.02] text-[#d4d4d4] border-white/10 hover:border-white/30"
                      }`}
                    >
                      <span
                        className={`font-mono text-[11px] ${
                          active ? "text-[#111111]" : "text-[#ff6320]"
                        }`}
                      >
                        0{i + 1}
                      </span>
                      <span className="flex-1">{label}</span>
                      <span aria-hidden="true">→</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-7 p-6 sm:p-10 flex items-center">
              <div
                aria-live="polite"
                className="w-full rounded-2xl bg-[#101010] border border-white/12 p-6 sm:p-8 shadow-2xl"
              >
                <div className="flex items-center gap-3 pb-5 border-b border-white/10">
                  <span className="w-9 h-9 rounded-lg bg-[#ff6320] text-[#111111] font-display font-bold text-lg flex items-center justify-center">
                    M
                  </span>
                  <div className="leading-tight">
                    <b className="block text-xs font-semibold text-[#f2f2f2]">
                      {activeDemo.name} concept
                    </b>
                    <small className="block font-mono text-[10px] text-[#7c7c7c]">
                      No live API or business account connected
                    </small>
                  </div>
                  <span className="ml-auto font-mono text-[10px] tracking-[0.14em] px-2.5 py-1 rounded bg-white/10 text-[#ff6320]">
                    DEMO
                  </span>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${demo}-${scenario}`}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-4 pt-6"
                  >
                    <div className="ml-6 sm:ml-12 rounded-2xl rounded-br-xs bg-[#222222] px-5 py-4 text-sm text-[#f2f2f2] leading-relaxed">
                      {activeDemo.questions[scenario]}
                    </div>

                    <div className="rounded-2xl rounded-bl-xs border border-white/15 bg-[#181818] p-5 text-sm text-[#cccccc] leading-relaxed">
                      <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#ff6320] mb-2">
                        A POSSIBLE NEXT STEP
                      </span>
                      {activeDemo.answers[scenario]}
                    </div>

                    <div className="flex items-center gap-2.5 pt-2 font-mono text-xs text-[#9ce8b6]">
                      <span>✓</span>
                      <span>{activeDemo.rules[scenario]}</span>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What We Look For In Testing — Light Stone */}
      <section className="surface-stone py-20 md:py-28 border-b border-black/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <SectionHeading
            label="WHAT WE LOOK FOR IN TESTING"
            title="The happy path"
            accent="is only the beginning."
          />

          <div
            data-stagger-group
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {[
              [
                "The answer is supported",
                "Does the system use the right source and identify gaps in its knowledge?",
              ],
              [
                "The boundary holds",
                "Does it ask for approval or hand over when a request exceeds the agreed scope?",
              ],
              [
                "The outcome is verified",
                "Does a reported action match what actually happened in the connected system?",
              ],
            ].map(([title, text], idx) => (
              <article
                key={title}
                data-stagger-item
                className="rounded-2xl bg-[#efefef] border border-black/15 p-8"
              >
                <span className="font-mono text-xs text-[#ff6320] block mb-4">
                  0{idx + 1}
                </span>
                <h3 className="font-display text-2xl font-semibold tracking-[-0.02em] text-[#111111] mb-3">
                  {title}
                </h3>
                <p className="text-sm text-[#4e4e4e] leading-relaxed">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Case-Study Standard — Dark Carbon */}
      <section className="surface-carbon py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <SectionHeading
            dark
            label="REAL WORK, WHEN READY TO SHARE"
            title="Evidence makes"
            accent="a better case study."
          />

          <div
            data-reveal
            className="relative rounded-2xl bg-[#171717] border border-white/12 p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
          >
            <CornerBrackets dark />
            <div className="lg:col-span-6">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#ff6320] block mb-4">
                OUR CASE-STUDY STANDARD
              </span>
              <h3 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.03em] leading-tight text-[#f2f2f2] mb-4">
                A clear problem.
                <br />A demonstrable result.
              </h3>
              <p className="text-sm text-[#9e9e9e] leading-relaxed">
                Verified client work will be added when delivery details and
                permission to share are confirmed. We won’t present these
                concepts as client results.
              </p>
            </div>

            <ol className="lg:col-span-6 space-y-4 font-sans text-sm text-[#d4d4d4]">
              {[
                "Business context and agreed scope",
                "The implemented workflow and human controls",
                "Acceptance scenarios and verified outcomes",
                "Client-approved screenshots, demo or feedback",
              ].map((step, i) => (
                <li
                  key={step}
                  className="flex items-center gap-4 pb-4 border-b border-white/10 last:border-b-0 last:pb-0"
                >
                  <span className="font-mono text-xs text-[#ff6320]">
                    0{i + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <CTASection
        title="Have a workflow worth exploring?"
        text="Tell us what should happen, and where the current process gets stuck."
      />
    </>
  );
}
