import React from "react";
import { aboutContent } from "@/lib/content";
import { CornerBrackets, Eyebrow, PageIntro, SectionHeading } from "./GridMarkers";
import { CTASection } from "./CTASection";

export function AboutView() {
  return (
    <>
      <PageIntro
        label={aboutContent.intro.label}
        title={aboutContent.intro.title}
        accent={aboutContent.intro.accent}
        description={aboutContent.intro.description}
      />

      {/* Story Section — Dark Carbon */}
      <section className="surface-carbon py-20 md:py-28 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div data-reveal className="lg:col-span-5">
            <div className="relative max-w-xs mx-auto lg:mx-0 h-80 rounded-[36px] bg-[#1a1a1a] border border-white/15 shadow-[14px_16px_0_#ff6320] flex flex-col items-center justify-center">
              <svg
                viewBox="0 0 48 48"
                fill="none"
                aria-hidden="true"
                className="w-36 h-36"
              >
                <path
                  d="M11 34V15h7l6 9 6-9h7v19h-7v-9l-6 8-6-8v9Z"
                  fill="#f2f2f2"
                />
                <circle cx="37" cy="9.5" r="3.5" fill="#ff6320" />
              </svg>
              <small className="font-mono text-[11px] tracking-[0.28em] text-[#a0a0a0] mt-3">
                MAKEASY AI
              </small>
            </div>
          </div>

          <div data-reveal className="lg:col-span-7 space-y-5">
            <Eyebrow dark>{aboutContent.story.label}</Eyebrow>
            <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-[-0.035em] leading-[1.08] text-[#f2f2f2]">
              {aboutContent.story.title}
              <br />
              <span className="inline-block mt-1.5 bg-[#ff6320] text-[#111111] px-2.5 py-0.5 rounded-[4px]">
                {aboutContent.story.accent}
              </span>
            </h2>
            <div className="space-y-4 pt-2">
              {aboutContent.story.paragraphs.map((p) => (
                <p
                  key={p}
                  className="text-sm sm:text-base text-[#b0b0b0] leading-relaxed"
                >
                  {p}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How We Want To Work — Light Stone */}
      <section className="surface-stone py-20 md:py-28 border-b border-black/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <SectionHeading
            label="HOW WE WANT TO WORK"
            title="Clear thinking."
            accent="Visible decisions."
          />

          <div
            data-stagger-group
            className="border-t border-black/15 divide-y divide-black/15 border-b"
          >
            {aboutContent.values.map((v) => (
              <article
                key={v.title}
                data-stagger-item
                className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 py-7 sm:py-9 items-start"
              >
                <span className="md:col-span-1 font-mono text-xs text-[#ff6320] pt-1">
                  {v.num}
                </span>
                <h3 className="md:col-span-5 font-display text-2xl font-semibold tracking-[-0.02em] text-[#111111]">
                  {v.title}
                </h3>
                <p className="md:col-span-6 text-sm sm:text-base text-[#494949] leading-relaxed">
                  {v.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* After The First Conversation — Dark Carbon */}
      <section className="surface-carbon py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <SectionHeading
            dark
            label="AFTER THE FIRST CONVERSATION"
            title="A working relationship,"
            accent="with clear expectations."
          />

          <div
            data-stagger-group
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {aboutContent.afterConversation.map((card, idx) => (
              <article
                key={card.title}
                data-stagger-item
                className="relative rounded-2xl bg-[#171717] border border-white/12 p-8 sm:p-10"
              >
                <CornerBrackets dark />
                <span className="font-mono text-xs text-[#ff6320] block mb-4">
                  0{idx + 1}
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-[#f2f2f2] mb-4">
                  {card.title}
                </h3>
                <p className="text-sm sm:text-base text-[#a4a4a4] leading-relaxed">
                  {card.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CTASection title="Let’s get to know your business." />
    </>
  );
}
