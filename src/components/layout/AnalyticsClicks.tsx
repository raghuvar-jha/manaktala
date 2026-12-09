"use client";

import { useEffect } from "react";
import { linkEvent, rememberUtm, track } from "@/lib/analytics";

/**
 * Sends call_click, whatsapp_click and directions_click for every matching
 * link on the site, and keeps the visit's UTM tags for the booking form.
 * `location` is the nearest data-track-location, or the page path.
 */
export function AnalyticsClicks() {
  useEffect(() => {
    rememberUtm();

    function onClick(event: MouseEvent) {
      const link = (event.target as Element | null)?.closest?.("a[href]");
      if (!(link instanceof HTMLAnchorElement)) return;
      const name = linkEvent(link.href);
      if (!name) return;
      const location =
        link.closest<HTMLElement>("[data-track-location]")?.dataset
          .trackLocation ?? window.location.pathname;
      track(name, { location });
    }

    document.addEventListener("click", onClick, { capture: true });
    return () =>
      document.removeEventListener("click", onClick, { capture: true });
  }, []);

  return null;
}
