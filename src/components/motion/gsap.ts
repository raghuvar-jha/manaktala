import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Import GSAP from here, never from the package, so plugins are registered.
gsap.registerPlugin(useGSAP, ScrollTrigger);

/** Run animations inside gsap.matchMedia().add(MOTION_OK, …). */
export const MOTION_OK = "(prefers-reduced-motion: no-preference)";

/** Where scroll animations start. */
export const SCROLL_START = "top 85%";

/**
 * The server sends everything visible, so only elements the visitor hasn't
 * seen yet may be hidden. Hiding the rest would make them flash.
 */
export const isBelowFold = (element: Element) =>
  element.getBoundingClientRect().top >= window.innerHeight;

export { gsap, ScrollTrigger, useGSAP };
