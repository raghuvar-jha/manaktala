// Analytics events (docs/SPEC.md §9). Never send personal data: no names,
// phone numbers or messages, only the department and where the event happened.

type Events = {
  appointment_submit: { department: string; source: string };
  call_click: { location: string };
  whatsapp_click: { location: string };
  directions_click: { location: string };
};

type Gtag = (...args: unknown[]) => void;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: Gtag;
  }
}

/**
 * Sends a GA4 event. Until the Google tag loads, events wait in dataLayer
 * (the standard gtag stub), so none are lost.
 */
export function track<E extends keyof Events>(event: E, params: Events[E]) {
  if (typeof window === "undefined") return;
  window.dataLayer ??= [];
  window.gtag ??= function gtag() {
    // gtag.js expects the arguments object itself, not an array.
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  };
  window.gtag("event", event, params);
}

/** The event for a contact link, if it is one. */
export function linkEvent(href: string) {
  if (href.startsWith("tel:")) return "call_click";
  if (/^https:\/\/(wa\.me|api\.whatsapp\.com)\//.test(href)) {
    return "whatsapp_click";
  }
  // Directions links, and the short links the Maps share button makes
  if (
    /^https:\/\/((www\.)?google\.[a-z.]+\/maps|maps\.app\.goo\.gl\/)/.test(href)
  ) {
    return "directions_click";
  }
  return undefined;
}

const UTM_KEY = "utm";

/** Keeps the landing page's utm_* tags for this visit. */
export function rememberUtm() {
  const params = new URLSearchParams(window.location.search);
  const utm = {
    source: params.get("utm_source")?.slice(0, 100),
    medium: params.get("utm_medium")?.slice(0, 100),
    campaign: params.get("utm_campaign")?.slice(0, 100),
  };
  if (!utm.source && !utm.medium && !utm.campaign) return;
  try {
    sessionStorage.setItem(UTM_KEY, JSON.stringify(utm));
  } catch {
    // Storage can be blocked; attribution is optional.
  }
}

export function getUtm(): Record<string, string> | undefined {
  try {
    const saved = sessionStorage.getItem(UTM_KEY);
    return saved ? JSON.parse(saved) : undefined;
  } catch {
    return undefined;
  }
}
