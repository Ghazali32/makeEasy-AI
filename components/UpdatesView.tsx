"use client";

import React, { useState } from "react";
import { articles } from "@/lib/content";
import { PageIntro, SectionHeading } from "./GridMarkers";
import { NewsCard } from "./NewsCard";
import { MagneticButton } from "./MagneticButton";

export function UpdatesView() {
  const [category, setCategory] = useState("ALL");
  const [query, setQuery] = useState("");

  const list = articles
    .map((a, i) => ({ a, i }))
    .sort((x, y) => (y.a.addedOn ?? "").localeCompare(x.a.addedOn ?? ""))
    .filter(
      ({ a }) =>
        (category === "ALL" || a.category === category) &&
        (a.title + " " + a.intro).toLowerCase().includes(query.toLowerCase())
    );

  return (
    <>
      <PageIntro
        label="AI UPDATES / THE READING ROOM"
        title="What’s changing."
        accent="What could be useful."
        description="A space for AI news, trends and practical explanations. Open an article to read the full piece here on Makeasy."
      />

      {/* Reading Room Catalogue — Dark Carbon */}
      <section className="surface-carbon py-16 md:py-24 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex items-start gap-3.5 rounded-xl bg-[#181818] border border-white/12 p-5 mb-9">
            <span className="mt-1.5 w-2 h-2 rounded-full bg-[#ff6320] shrink-0" />
            <p className="text-xs sm:text-sm text-[#c4c4c4] leading-relaxed">
              <strong className="text-[#f2f2f2] font-semibold">
                Daily AI updates.
              </strong>{" "}
              Read release notes and practical guides from the past week,
              alongside our starter guides.
            </p>
          </div>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 mb-10">
            <div
              role="group"
              aria-label="Article categories"
              className="flex flex-wrap gap-2"
            >
              {(
                [
                  ["ALL", "All articles"],
                  ["AI NEWS", "AI news"],
                  ["AI TRENDS", "Trends"],
                  ["PRACTICAL GUIDE", "Guides"],
                ] as const
              ).map(([cat, label]) => (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={category === cat}
                  onClick={() => setCategory(cat)}
                  className={`px-4 py-2 rounded-full font-mono text-[11px] uppercase tracking-[0.12em] border transition-colors cursor-pointer ${
                    category === cat
                      ? "bg-[#ff6320] text-[#111111] border-[#ff6320] font-semibold"
                      : "bg-white/[0.03] text-[#bdbdbd] border-white/15 hover:border-white/35"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <label className="relative block min-w-[260px]">
              <span className="sr-only">Search articles</span>
              <input
                type="search"
                placeholder="Search articles…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full rounded-full bg-[#191919] border border-white/15 pl-5 pr-11 py-2.5 text-sm text-[#f2f2f2] placeholder:text-[#737373] focus:border-[#ff6320]"
              />
              <span
                aria-hidden="true"
                className="absolute right-4 top-1/2 -translate-y-1/2 text-lg text-[#ff6320]"
              >
                ⌕
              </span>
            </label>
          </div>

          <div
            data-stagger-group
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {list.map(({ a, i }) => (
              <NewsCard key={a.slug} article={a} index={i} dark />
            ))}
          </div>

          {!list.length && (
            <div className="mt-6 rounded-2xl border border-dashed border-white/25 bg-[#171717] p-12 text-center space-y-4">
              <h3 className="font-display text-2xl font-semibold text-[#f2f2f2]">
                No articles match this selection.
              </h3>
              <MagneticButton
                variant="outline-dark"
                showArrow={false}
                onClick={() => {
                  setCategory("ALL");
                  setQuery("");
                }}
              >
                Show all articles
              </MagneticButton>
            </div>
          )}
        </div>
      </section>

      {/* Editorial Direction — Light Stone */}
      <section className="surface-stone py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <SectionHeading
            label="OUR EDITORIAL DIRECTION"
            title="Understand the announcement."
            accent="Consider the application."
          />

          <div
            data-stagger-group
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {[
              [
                "News",
                "Explain what was announced, when it happened and why it may matter. Source verification comes before publication.",
              ],
              [
                "Perspectives",
                "Explore a development in context. Separate demonstrated capabilities from speculation and marketing claims.",
              ],
              [
                "Practical guides",
                "Offer clear questions and examples that help a business evaluate its next step.",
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
                <p className="text-sm text-[#4d4d4d] leading-relaxed">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
