import React from "react";
import Link from "next/link";

export function BrandIcon({
  className = "w-8 h-8",
  light = false,
}: {
  className?: string;
  light?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Architectural rotated diamond frame inspired by reference brand mark */}
      <path
        d="M24 4L44 24L34 34L24 24L34 14"
        stroke="#ff6320"
        strokeWidth="5.5"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      <path
        d="M24 44L4 24L14 14L24 24L14 34"
        stroke={light ? "#f2f2f2" : "#111111"}
        strokeWidth="5.5"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      <circle cx="24" cy="24" r="3" fill="#ff6320" />
    </svg>
  );
}

export function BrandLogo({
  light = false,
  large = false,
  className = "",
}: {
  light?: boolean;
  large?: boolean;
  className?: string;
}) {
  return (
    <Link
      href="/"
      aria-label="makeasyAI home"
      className={`inline-flex items-center gap-3 whitespace-nowrap select-none group ${className}`}
    >
      <BrandIcon
        light={light}
        className={`${
          large ? "w-11 h-11 md:w-14 md:h-14" : "w-8 h-8"
        } transition-transform duration-500 ease-out group-hover:rotate-45`}
      />
      <span
        className={`font-display tracking-[-0.04em] leading-none ${
          large ? "text-4xl sm:text-5xl md:text-6xl" : "text-xl md:text-[22px]"
        } ${light ? "text-[#f2f2f2]" : "text-[#111111]"}`}
      >
        <span className="font-medium">makeasy</span>
        <strong className="font-bold text-[#ff6320]">AI</strong>
      </span>
    </Link>
  );
}

export function ArrowUpRight({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M4 12L12 4M12 4H5.5M12 4V10.5"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
    </svg>
  );
}
