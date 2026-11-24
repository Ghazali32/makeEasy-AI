"use client";

import React from "react";
import Link from "next/link";
import { navItems } from "@/lib/content";
import { BrandLogo } from "./BrandMark";
import { useSiteModal } from "./ModalProvider";

export function SiteFooter() {
  const { openInfo } = useSiteModal();

  return (
    <footer className="surface-carbon relative border-t border-white/10 pt-16 md:pt-24 pb-10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 pb-16">
          {/* Left Column: Oversized Brand & Tagline (Reference Inspired) */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-8">
            <div>
              <BrandLogo light large />
              <p className="mt-7 font-display text-lg sm:text-xl uppercase tracking-[-0.01em] text-[#e5e5e5] max-w-md leading-snug">
                Useful AI. Built around you.
              </p>
              <p className="mt-3 text-xs sm:text-sm text-[#8a8a8a] max-w-sm leading-relaxed">
                Ready-built AI agents. Custom solutions. One team to bring your
                next idea to life.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/updates"
                className="inline-flex items-center gap-3 px-4 py-2.5 rounded-md bg-white/5 border border-white/15 text-xs font-mono uppercase tracking-[0.14em] text-[#f2f2f2] hover:border-[#ff6320] hover:text-[#ff6320] transition-colors"
              >
                <span>AI News &amp; Updates</span>
                <span aria-hidden="true">↗</span>
              </Link>
              <a
                href="mailto:makeasyai@gmail.com"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-white/5 border border-white/15 text-xs font-mono text-[#b8b8b8] hover:border-white/40 hover:text-white transition-colors"
              >
                makeasyai@gmail.com
              </a>
            </div>
          </div>

          {/* Right Column: Hairline Directory Table matching reference footer */}
          <div className="lg:col-span-6 lg:pl-12">
            <div className="border-t border-white/12 divide-y divide-white/12 border-b">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group flex items-center justify-between py-4 text-xs font-mono uppercase tracking-[0.18em] text-[#b4b4b4] hover:text-[#f2f2f2] transition-colors"
                >
                  <span className="group-hover:translate-x-1.5 transition-transform duration-200">
                    {item.label}
                  </span>
                  <span
                    aria-hidden="true"
                    className="text-sm text-[#777777] group-hover:text-[#ff6320] group-hover:translate-x-1 transition-all duration-200"
                  >
                    →
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Crosshair Rule & Metadata */}
        <div className="relative border-t border-white/15 pt-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-mono text-[11px] text-[#7a7a7a]">
          <span
            aria-hidden="true"
            className="hidden sm:block absolute -top-[9px] left-0 text-white/30 text-xs select-none"
          >
            +
          </span>
          <span
            aria-hidden="true"
            className="hidden sm:block absolute -top-[9px] right-0 text-white/30 text-xs select-none"
          >
            +
          </span>

          <span>© 2026 Makeasy AI</span>

          <div className="flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={() => openInfo("privacy")}
              className="hover:text-[#ff6320] transition-colors cursor-pointer underline-offset-4 hover:underline"
            >
              Preview privacy
            </button>
            <button
              type="button"
              onClick={() => openInfo("terms")}
              className="hover:text-[#ff6320] transition-colors cursor-pointer underline-offset-4 hover:underline"
            >
              Website information
            </button>
            <span className="text-[#5e5e5e]">
              Multi-page design preview / makeasyAI.io
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
