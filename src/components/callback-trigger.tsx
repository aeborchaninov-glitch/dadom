"use client";

import type { ReactNode } from "react";
import { trackAnalyticsEvent } from "@/lib/analytics";

type CallbackTriggerProps = { children: ReactNode; className?: string; source?: "technology_cta" | "footer_callback" };

export function CallbackTrigger({ children, className, source = "technology_cta" }: CallbackTriggerProps) {
  return <button type="button" className={className} onClick={() => {
    trackAnalyticsEvent(source === "technology_cta" ? "technology_cta_click" : "callback_open");
    window.dispatchEvent(new CustomEvent("dadom:open-callback", { detail: { source } }));
  }}>{children}</button>;
}