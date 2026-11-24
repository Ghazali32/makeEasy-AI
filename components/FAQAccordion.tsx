"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export function FAQAccordion({
  items,
  dark = true,
}: {
  items: { q: string; a: string }[];
  dark?: boolean;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div
      className={`border-t ${
        dark ? "border-white/15 divide-white/15" : "border-black/15 divide-black/15"
      } divide-y border-b`}
    >
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.q}>
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className={`w-full flex items-center justify-between gap-6 py-6 text-left transition-colors cursor-pointer ${
                dark
                  ? "text-[#f2f2f2] hover:text-[#ff6320]"
                  : "text-[#111111] hover:text-[#ff6320]"
              }`}
            >
              <span className="flex items-baseline gap-4">
                <span className="font-mono text-[11px] text-[#ff6320]">
                  0{idx + 1}
                </span>
                <span className="font-display text-base sm:text-lg font-medium tracking-[-0.01em]">
                  {item.q}
                </span>
              </span>
              <span
                aria-hidden="true"
                className={`w-8 h-8 shrink-0 rounded-full border flex items-center justify-center text-lg transition-transform duration-300 ${
                  dark ? "border-white/20" : "border-black/20"
                } ${isOpen ? "rotate-45 bg-[#ff6320] text-[#111111] border-[#ff6320]" : ""}`}
              >
                +
              </span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p
                    className={`pb-6 pl-8 pr-10 text-sm leading-relaxed ${
                      dark ? "text-[#a4a4a4]" : "text-[#4e4e4e]"
                    }`}
                  >
                    {item.a}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
