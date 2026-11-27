"use client";

import React from "react";
import { useCookieConsent } from "@/components/CookieConsentProvider";
import { MagneticButton } from "@/components/MagneticButton";

export function CookiesPageClient() {
  const { preferences, reopenBanner } = useCookieConsent();

  return (
    <div className="rounded-2xl bg-white border border-black/10 p-6 sm:p-7 space-y-4">
      <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#555555]">
        CURRENT CONSENT STATUS
      </div>
      <p className="text-sm text-[#2e2e2e]">
        Necessary storage: <strong>Always on</strong> · Analytics cookies:{" "}
        <strong>{preferences?.analytics ? "Accepted" : "Off (default)"}</strong>
      </p>
      <MagneticButton onClick={reopenBanner} variant="dark" size="md">
        Open cookie settings
      </MagneticButton>
    </div>
  );
}
