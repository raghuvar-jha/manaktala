"use client";

import { useRef, type ReactNode } from "react";
import { gsap, MOTION_OK, useGSAP } from "@/components/motion/gsap";

/**
 * Plays the hero intro over its [data-hero] descendants: "text", "panel",
 * "bar" and "card". globals.css hides those before the first paint, so nothing flashes.
 */
export function HeroIntro({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        const select = gsap.utils.selector(root);
        // Already showing: the JS came late and the CSS fallback kicked in.
        const first = select("[data-hero]")[0];
        if (!first || getComputedStyle(first).opacity !== "0") return;

        const clearProps = "transform,translate,rotate,scale";
        gsap
          .timeline({ defaults: { duration: 0.8, ease: "power3.out" } })
          .fromTo(
            select("[data-hero=text]"),
            { y: 24, opacity: 0 },
            { y: 0, opacity: 1, stagger: 0.1, clearProps },
          )
          .fromTo(
            select("[data-hero=panel]"),
            { scale: 1.04, opacity: 0 },
            { scale: 1, opacity: 1, duration: 1.2, clearProps },
            0.15,
          )
          // The booking bar rises 0.2s after the photo.
          .fromTo(
            select("[data-hero=bar]"),
            { y: 24, opacity: 0 },
            { y: 0, opacity: 1, clearProps },
            0.35,
          )
          .fromTo(
            select("[data-hero=card]"),
            { y: 16, opacity: 0 },
            { y: 0, opacity: 1, stagger: 0.15, clearProps },
            0.55,
          );
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className={className}>
      {children}
    </div>
  );
}
