"use client";

import { useSyncExternalStore, type ReactNode } from "react";
import { cn } from "@/lib/cn";

function subscribe(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
}

/** Sticky header that gains a shadow after 40px of scroll. */
export function HeaderShell({ children }: { children: ReactNode }) {
  const scrolled = useSyncExternalStore(
    subscribe,
    () => window.scrollY > 40,
    () => false,
  );
  return (
    <header
      className={cn(
        "sticky top-0 z-40 border-b border-line bg-white transition-shadow",
        scrolled && "shadow-card",
      )}
    >
      {children}
    </header>
  );
}
