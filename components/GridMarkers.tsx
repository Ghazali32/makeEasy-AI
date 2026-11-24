import React from "react";

export function CornerBrackets({
  dark = false,
  size = "sm",
  className = "",
}: {
  dark?: boolean;
  size?: "sm" | "lg";
  className?: string;
}) {
  const color = dark ? "border-white/30" : "border-[#111111]/25";
  const dim = size === "lg" ? "w-6 h-6" : "w-3 h-3";

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 ${className}`}
    >
      <span className={`absolute top-0 left-0 ${dim} border-t border-l ${color}`} />
      <span className={`absolute top-0 right-0 ${dim} border-t border-r ${color}`} />
      <span className={`absolute bottom-0 left-0 ${dim} border-b border-l ${color}`} />
      <span className={`absolute bottom-0 right-0 ${dim} border-b border-r ${color}`} />
    </div>
  );
}

export function Eyebrow({
  children,
  dark = false,
  className = "",
}: {
  children: React.ReactNode;
  dark?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.18em] ${
        dark ? "text-[#a6a6a6]" : "text-[#4a4a4a]"
      } ${className}`}
    >
      <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#ff6320]" />
      <span>{children}</span>
    </div>
  );
}

export function SectionHeading({
  label,
  title,
  accent,
  description,
  dark = false,
  highlightAccent = true,
}: {
  label: string;
  title: string;
  accent: string;
  description?: string;
  dark?: boolean;
  highlightAccent?: boolean;
}) {
  return (
    <div
      data-reveal
      className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end mb-12 md:mb-16"
    >
      <div className="lg:col-span-8">
        <Eyebrow dark={dark} className="mb-5">
          {label}
        </Eyebrow>
        <h2
          className={`font-display text-3xl sm:text-4xl lg:text-[52px] font-semibold tracking-[-0.035em] leading-[1.06] ${
            dark ? "text-[#f2f2f2]" : "text-[#111111]"
          }`}
        >
          {title}{" "}
          <span className="block sm:inline-block mt-1 sm:mt-0">
            {highlightAccent ? (
              <span className="inline-block bg-[#ff6320] text-[#111111] px-2.5 py-0.5 rounded-[4px] font-semibold">
                {accent}
              </span>
            ) : (
              <span className="text-[#ff6320]">{accent}</span>
            )}
          </span>
        </h2>
      </div>
      {description && (
        <div className="lg:col-span-4">
          <p
            className={`text-sm md:text-[15px] leading-relaxed ${
              dark ? "text-[#a0a0a0]" : "text-[#4e4e4e]"
            }`}
          >
            {description}
          </p>
        </div>
      )}
    </div>
  );
}

export function PageIntro({
  label,
  title,
  accent,
  description,
  children,
}: {
  label: string;
  title: string;
  accent: string;
  description: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="surface-stone relative border-b border-black/10 pt-16 pb-16 md:pt-24 md:pb-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        <div className="max-w-4xl">
          <Eyebrow className="mb-6">{label}</Eyebrow>
          <h1 className="font-display text-4xl sm:text-6xl lg:text-[72px] font-semibold tracking-[-0.04em] leading-[1.02] text-[#111111] mb-7">
            {title}
            <br />
            <span className="inline-block mt-2 bg-[#ff6320] text-[#111111] px-3 py-1 rounded-[5px]">
              {accent}
            </span>
          </h1>
          <p className="text-base sm:text-lg text-[#454545] max-w-2xl leading-relaxed">
            {description}
          </p>
          {children}
        </div>
      </div>
    </section>
  );
}
