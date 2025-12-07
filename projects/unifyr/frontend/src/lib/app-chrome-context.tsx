"use client";

import { createContext, useContext } from "react";
import type { EventPreview } from "@/components/shared/event-card";

export interface AppChromeContextValue {
  openEventPreview: (event: EventPreview) => void;
}

export const AppChromeContext = createContext<AppChromeContextValue | null>(null);

export function useAppChrome() {
  const ctx = useContext(AppChromeContext);
  if (!ctx) {
    throw new Error("useAppChrome must be used within AppShell");
  }
  return ctx;
}
