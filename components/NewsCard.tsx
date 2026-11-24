import React from "react";
import Link from "next/link";
import { Article } from "@/lib/content";
import { CoverArt } from "./CoverArt";
import { ArrowUpRight } from "./BrandMark";

export function NewsCard({
  article,
  index,
  dark = true,
}: {
  article: Article;
  index: number;
  dark?: boolean;
}) {
  return (
    <article
      data-stagger-item
      className={`group flex flex-col rounded-2xl overflow-hidden border transition-all duration-300 hover:-translate-y-1.5 ${
        dark
          ? "bg-[#171717] border-white/12 hover:border-[#ff6320]/60"
          : "bg-[#efefef] border-black/12 hover:border-[#ff6320]"
      }`}
    >
      <Link
        href={`/updates/${article.slug}`}
        aria-label={`Read: ${article.title}`}
        className="block overflow-hidden"
      >
        <CoverArt article={article} index={index} />
      </Link>

      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.14em] mb-4">
          <span className="text-[#ff6320] font-semibold">
            {article.category}
          </span>
          {article.addedOn && (
            <span className={dark ? "text-[#7a7a7a]" : "text-[#6b6b6b]"}>
              {article.addedOn}
            </span>
          )}
        </div>

        <h3
          className={`font-display text-xl font-semibold tracking-[-0.02em] leading-snug mb-3 ${
            dark ? "text-[#f2f2f2]" : "text-[#111111]"
          }`}
        >
          <Link
            href={`/updates/${article.slug}`}
            className="hover:text-[#ff6320] transition-colors"
          >
            {article.title}
          </Link>
        </h3>

        <p
          className={`text-xs sm:text-[13px] leading-relaxed line-clamp-3 mb-6 ${
            dark ? "text-[#9d9d9d]" : "text-[#555555]"
          }`}
        >
          {article.intro}
        </p>

        <Link
          href={`/updates/${article.slug}`}
          className={`mt-auto inline-flex items-center justify-between pt-4 border-t font-mono text-[11px] uppercase tracking-[0.14em] transition-colors ${
            dark
              ? "border-white/10 text-[#d8d8d8] group-hover:text-[#ff6320]"
              : "border-black/10 text-[#111111] group-hover:text-[#ff6320]"
          }`}
        >
          <span>Read article</span>
          <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </div>
    </article>
  );
}
