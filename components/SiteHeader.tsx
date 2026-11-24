"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { navItems } from "@/lib/content";
import { ArrowUpRight, BrandLogo } from "./BrandMark";
import { MagneticButton } from "./MagneticButton";

export function SiteHeader() {
  const pathname = usePathname();
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const menuOpen = openForPath === pathname;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenForPath(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(href + "/");
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-[#dcdcdc]/90 backdrop-blur-md border-b border-black/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 h-20 flex items-center justify-between gap-6">
          <BrandLogo />

          {/* Desktop Architectural Navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden lg:flex items-center gap-7"
          >
            {navItems.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative py-2 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors ${
                    active
                      ? "text-[#111111] font-semibold"
                      : "text-[#555555] hover:text-[#111111]"
                  }`}
                >
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="nav-active-dot"
                      className="absolute -bottom-0.5 left-0 right-0 h-[2px] bg-[#ff6320]"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Controls */}
          <div className="flex items-center gap-3">
            <div className="hidden sm:block">
              <MagneticButton href="/contact" variant="dark" size="sm">
                Let’s talk
              </MagneticButton>
            </div>

            <button
              type="button"
              onClick={() =>
                setOpenForPath((prev) => (prev === pathname ? null : pathname))
              }
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="lg:hidden inline-flex items-center gap-2.5 px-3.5 py-2 rounded-full border border-black/20 bg-white/50 text-[#111111] font-mono text-[11px] uppercase tracking-[0.14em] hover:border-[#ff6320] transition-colors cursor-pointer"
            >
              <span>{menuOpen ? "Close" : "Menu"}</span>
              <span className="flex flex-col gap-1 w-4" aria-hidden="true">
                <span
                  className={`h-[1.5px] bg-current transition-transform duration-300 ${
                    menuOpen ? "rotate-45 translate-y-[2.5px]" : ""
                  }`}
                />
                <span
                  className={`h-[1.5px] bg-current transition-transform duration-300 ${
                    menuOpen ? "-rotate-45 -translate-y-[2.5px]" : ""
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Architectural Fullscreen Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 top-20 bottom-0 z-30 bg-[#111111] text-[#f2f2f2] overflow-y-auto lg:hidden border-t border-white/10"
          >
            <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col justify-between min-h-full gap-10">
              <nav
                aria-label="Mobile navigation"
                className="flex flex-col divide-y divide-white/10 border-y border-white/10"
              >
                {navItems.map((item, idx) => {
                  const active = isActive(item.href);
                  return (
                    <motion.div
                      key={item.href}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.04 }}
                    >
                      <Link
                        href={item.href}
                        onClick={() => setOpenForPath(null)}
                        aria-current={active ? "page" : undefined}
                        className={`flex items-center justify-between py-5 font-display text-2xl font-medium tracking-[-0.02em] ${
                          active ? "text-[#ff6320]" : "text-[#f2f2f2]"
                        }`}
                      >
                        <span className="flex items-center gap-4">
                          <span className="font-mono text-xs text-[#777777]">
                            0{idx + 1}
                          </span>
                          {item.label}
                        </span>
                        <ArrowUpRight className="w-5 h-5 text-[#ff6320]" />
                      </Link>
                    </motion.div>
                  );
                })}
              </nav>

              <div className="space-y-4 pb-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#888888]">
                  YOUR BUSINESS. AI-POWERED.
                </p>
                <MagneticButton
                  href="/contact"
                  variant="orange"
                  size="lg"
                  className="w-full"
                >
                  Start a conversation
                </MagneticButton>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
