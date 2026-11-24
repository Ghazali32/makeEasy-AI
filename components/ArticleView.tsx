import React from "react";
import Link from "next/link";
import { articles } from "@/lib/content";
import { CoverArt } from "./CoverArt";
import { Eyebrow, SectionHeading } from "./GridMarkers";
import { NewsCard } from "./NewsCard";

export function ArticleView({ slug }: { slug: string }) {
  const index = articles.findIndex((a) => a.slug === slug);
  const article = articles[index];

  if (!article) return null;

  const related = articles
    .map((a, i) => ({ a, i }))
    .filter(({ i }) => i !== index)
    .slice(0, 3);

  return (
    <>
      <section className="surface-stone border-b border-black/10 pt-8 pb-20 md:pb-28">
        <div className="max-w-4xl mx-auto px-5 sm:px-8">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.14em] text-[#555555] mb-10"
          >
            <Link
              href="/updates"
              className="text-[#111111] underline underline-offset-4 hover:text-[#ff6320]"
            >
              AI Updates
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-[#ff6320]">{article.category}</span>
          </nav>

          <article>
            <Eyebrow className="mb-5">
              {article.category} /{" "}
              {article.sourceUrl ? "RELEASE UPDATE" : "PRACTICAL GUIDE"}
            </Eyebrow>

            <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.035em] leading-[1.06] text-[#111111] mb-6">
              {article.title}
            </h1>

            <p className="text-base sm:text-xl text-[#454545] leading-relaxed mb-6">
              {article.intro}
            </p>

            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-black/15 pb-5 mb-8 font-mono text-[11px] uppercase tracking-[0.14em] text-[#666666]">
              <span>Makeasy AI editorial</span>
              {article.addedOn && <span>{article.addedOn}</span>}
            </div>

            <div className="mb-10">
              <CoverArt article={article} index={index} tall />
            </div>

            <div className="space-y-8">
              {article.body.map((section, idx) => (
                <section key={idx} className="space-y-3">
                  {section.heading && (
                    <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-[#111111]">
                      {section.heading}
                    </h2>
                  )}
                  <p className="text-base text-[#2d2d2d] leading-[1.8]">
                    {section.text}
                  </p>
                </section>
              ))}
            </div>

            {article.sourceUrl && (
              <p className="mt-8 pt-6 border-t border-black/15">
                <a
                  href={article.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[#ff6320] underline underline-offset-4 hover:text-[#111111]"
                >
                  Read the official release notes ↗
                </a>
              </p>
            )}

            <div className="mt-10 pt-8 border-t border-black/15">
              <Link
                href="/updates"
                className="inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.14em] text-[#111111] hover:text-[#ff6320] transition-colors"
              >
                ← Back to all articles
              </Link>
            </div>
          </article>
        </div>
      </section>

      {/* Keep Exploring — Dark Carbon */}
      <section className="surface-carbon py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <SectionHeading
            dark
            label="KEEP EXPLORING"
            title="Another useful"
            accent="perspective."
          />

          <div
            data-stagger-group
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {related.map(({ a, i }) => (
              <NewsCard key={a.slug} article={a} index={i} dark />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
