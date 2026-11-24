"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "./BrandMark";

type MagneticButtonProps = {
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  variant?: "orange" | "dark" | "outline" | "outline-dark";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
  className?: string;
  showArrow?: boolean;
  ariaLabel?: string;
};

export function MagneticButton({
  href,
  onClick,
  type = "button",
  disabled = false,
  variant = "orange",
  size = "md",
  children,
  className = "",
  showArrow = true,
  ariaLabel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (disabled || !ref.current) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - (rect.left + rect.width / 2)) * 0.22;
    const y = (e.clientY - (rect.top + rect.height / 2)) * 0.22;
    setOffset({ x, y });
  };

  const handleMouseLeave = () => setOffset({ x: 0, y: 0 });

  const baseStyles =
    "group relative inline-flex items-center justify-between gap-4 rounded-full font-medium tracking-[-0.01em] transition-all duration-300 ease-out select-none disabled:opacity-50 disabled:cursor-not-allowed";

  const sizeStyles = {
    sm: "pl-4 pr-2 py-1.5 text-xs",
    md: "pl-5 pr-2 py-2 text-[13px]",
    lg: "pl-6 pr-2.5 py-2.5 text-sm",
  }[size];

  const variantStyles = {
    orange:
      "bg-[#ff6320] text-[#111111] hover:bg-[#ff7438] shadow-[0_10px_28px_-10px_rgba(255,99,32,0.55)]",
    dark: "bg-[#111111] text-[#f2f2f2] hover:bg-[#222222] border border-white/10",
    outline:
      "bg-transparent text-[#111111] border border-[#111111]/25 hover:border-[#111111] hover:bg-[#111111]/5",
    "outline-dark":
      "bg-transparent text-[#f2f2f2] border border-white/25 hover:border-[#ff6320] hover:bg-white/5",
  }[variant];

  const badgeStyles = {
    orange: "bg-[#111111] text-[#ff6320]",
    dark: "bg-[#ff6320] text-[#111111]",
    outline: "bg-[#111111] text-[#f2f2f2]",
    "outline-dark": "bg-[#ff6320] text-[#111111]",
  }[variant];

  const badgeSize = {
    sm: "w-7 h-7",
    md: "w-8 h-8",
    lg: "w-9 h-9",
  }[size];

  const inner = (
    <>
      <span className="relative z-10 whitespace-nowrap">{children}</span>
      {showArrow && (
        <span
          className={`relative z-10 flex items-center justify-center rounded-full transition-transform duration-300 group-hover:scale-105 group-hover:rotate-12 ${badgeSize} ${badgeStyles}`}
        >
          <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-[1px] group-hover:-translate-y-[1px]" />
        </span>
      )}
    </>
  );

  const style: React.CSSProperties = {
    transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
  };

  if (href) {
    return (
      <Link
        ref={ref as React.Ref<HTMLAnchorElement>}
        href={href}
        aria-label={ariaLabel}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={style}
        data-cursor="cta"
        className={`${baseStyles} ${sizeStyles} ${variantStyles} ${className}`}
      >
        {inner}
      </Link>
    );
  }

  return (
    <button
      ref={ref as React.Ref<HTMLButtonElement>}
      type={type}
      disabled={disabled}
      onClick={onClick}
      aria-label={ariaLabel}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={style}
      data-cursor="cta"
      className={`${baseStyles} ${sizeStyles} ${variantStyles} ${className}`}
    >
      {inner}
    </button>
  );
}
