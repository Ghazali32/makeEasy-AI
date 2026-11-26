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
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect
        width="48"
        height="48"
        rx="13"
        fill={light ? "#ff6320" : "#111111"}
      />
      <path
        d="M11 34V15h7l6 9 6-9h7v19h-7v-9l-6 8-6-8v9Z"
        fill={light ? "#111111" : "#f2f2f2"}
      />
      <circle
        cx="37"
        cy="9.5"
        r="3.5"
        fill={light ? "#f2f2f2" : "#ff6320"}
      />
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
          large ? "w-11 h-11 md:w-14 md:h-14" : "w-8 h-8 md:w-9 md:h-9"
        } transition-transform duration-300 ease-out group-hover:scale-105`}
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
