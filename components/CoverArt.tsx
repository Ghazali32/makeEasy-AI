import React from "react";
import Image from "next/image";
import { Article } from "@/lib/content";

export function CoverArt({
  article,
  index,
  tall = false,
}: {
  article: Article;
  index: number;
  tall?: boolean;
}) {
  if (article.image) {
    return (
      <div
        className={`relative w-full overflow-hidden bg-[#181818] ${
          tall ? "h-[260px] sm:h-[340px] rounded-2xl" : "aspect-[16/9]"
        }`}
      >
        <Image
          src={article.image}
          alt={article.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover grayscale contrast-110 transition-all duration-500 group-hover:grayscale-0 group-hover:scale-105"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent"
        />
        <span className="absolute bottom-3 left-4 font-mono text-[10px] tracking-[0.16em] uppercase px-2.5 py-1 rounded bg-[#111111]/85 text-[#f2f2f2] border border-white/15">
          {article.category}
        </span>
      </div>
    );
  }

  // Bespoke Architectural Vector Art for articles without photos
  const slug = article.slug;
  const title = article.title.toLowerCase();
  const kind = slug.startsWith("ollama")
    ? 0
    : slug.startsWith("transformers")
    ? 1
    : slug === "evaluating-an-ai-release"
    ? 2
    : slug === "connected-workflows"
    ? 3
    : slug === "your-first-ai-project"
    ? 4
    : title.includes("approval")
    ? 5
    : title.includes("sources")
    ? 6
    : title.includes("customer data")
    ? 7
    : 8;

  const label = article.sourceUrl
    ? kind === 0
      ? "OLLAMA RELEASE"
      : "TRANSFORMERS RELEASE"
    : article.dailyGuide
    ? "PRACTICAL AI GUIDE"
    : ["RELEASE CHECKLIST", "WORKFLOW DESIGN", "FIRST AI PROJECT"][kind - 2] ??
      "PRACTICAL GUIDE";

  const isLight = index % 2 === 1;
  const bg = isLight ? "#e2e2e2" : "#181818";
  const fg = isLight ? "#111111" : "#f2f2f2";
  const accent = "#ff6320";

  return (
    <div
      className={`relative w-full overflow-hidden border-b border-white/10 ${
        tall ? "h-[260px] sm:h-[340px] rounded-2xl border" : "aspect-[16/9]"
      }`}
      style={{ backgroundColor: bg }}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 640 360"
        preserveAspectRatio="xMidYMid slice"
        className="w-full h-full"
      >
        <defs>
          <pattern
            id={`grid-${slug}`}
            width="32"
            height="32"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 32 0 L 0 0 0 32"
              fill="none"
              stroke={fg}
              strokeOpacity="0.08"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="640" height="360" fill={`url(#grid-${slug})`} />
        <circle cx="320" cy="168" r="112" fill={accent} opacity="0.14" />
        <g
          fill="none"
          stroke={fg}
          strokeWidth="5"
          strokeLinecap="square"
          strokeLinejoin="miter"
        >
          {kind === 0 && (
            <>
              <rect x="207" y="93" width="226" height="139" rx="10" fill={bg} />
              <path d="M185 245h270l-20 20H205z" fill={bg} />
              <path d="m251 142 23 19-23 19m42 0h37" stroke={accent} />
              <rect x="349" y="134" width="49" height="51" rx="4" />
            </>
          )}
          {kind === 2 && (
            <>
              <rect x="223" y="83" width="172" height="181" rx="8" fill={bg} />
              <path d="M272 82v-13h73v13" />
              <path d="m262 135 10 11 19-23m19 14h51" stroke={accent} />
              <path d="m262 184 10 11 19-23m19 14h35" />
              <circle cx="393" cy="213" r="34" fill={bg} />
              <path d="m419 239 26 26" stroke={accent} />
            </>
          )}
          {kind === 3 && (
            <>
              <rect x="165" y="139" width="99" height="70" rx="8" fill={bg} />
              <rect x="375" y="82" width="100" height="67" rx="8" fill={bg} />
              <rect x="375" y="208" width="100" height="67" rx="8" fill={bg} />
              <path
                d="M264 174h56m0 0v-58h55m-55 58v68h55"
                stroke={accent}
              />
            </>
          )}
          {kind === 4 && (
            <>
              <circle cx="315" cy="168" r="88" fill={bg} />
              <circle cx="315" cy="168" r="54" />
              <circle cx="315" cy="168" r="20" fill={accent} stroke={accent} />
              <path d="m315 168 97-89m-31 4 32-7-5 32" stroke={accent} />
            </>
          )}
          {kind !== 0 && kind !== 2 && kind !== 3 && kind !== 4 && (
            <>
              <rect x="190" y="92" width="260" height="160" rx="10" fill={bg} />
              <path d="M225 140h110m-110 34h78" />
              <circle cx="400" cy="195" r="36" fill={accent} stroke={accent} />
            </>
          )}
        </g>
        <text
          x="320"
          y="314"
          textAnchor="middle"
          fill={fg}
          fontFamily="monospace"
          fontSize="14"
          fontWeight="700"
          letterSpacing="3"
        >
          {label}
        </text>
      </svg>
    </div>
  );
}
