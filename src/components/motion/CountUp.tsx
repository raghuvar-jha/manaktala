"use client";

import { useRef } from "react";
import { cn } from "@/lib/cn";
import { gsap, isBelowFold, MOTION_OK, SCROLL_START, useGSAP } from "./gsap";

type CountUpProps = {
  value: number;
  /** Starting number, e.g. 1980 for the year 2000 */
  from?: number;
  /** Seconds */
  duration?: number;
  className?: string;
};

/**
 * Counts up to `value` once, when scrolled into view. The real number always
 * stays in the DOM: it holds the width and is what screen readers read. The
 * moving digits are a decorative layer on top.
 */
export function CountUp({
  value,
  from = 0,
  duration = 1.6,
  className,
}: CountUpProps) {
  const root = useRef<HTMLSpanElement>(null);
  const real = useRef<HTMLSpanElement>(null);
  const counter = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        const trigger = root.current;
        const realEl = real.current;
        const counterEl = counter.current;
        if (!trigger || !realEl || !counterEl || !isBelowFold(trigger)) return;

        const showReal = () => {
          counterEl.textContent = "";
          realEl.style.opacity = "";
        };
        realEl.style.opacity = "0";
        counterEl.textContent = String(from);

        const state = { number: from };
        gsap.to(state, {
          number: value,
          duration,
          ease: "power2.out",
          onUpdate: () => {
            counterEl.textContent = String(Math.round(state.number));
          },
          onComplete: showReal,
          scrollTrigger: { trigger, start: SCROLL_START, once: true },
        });
        return showReal;
      });
    },
    {
      scope: root,
      dependencies: [value, from, duration],
      revertOnUpdate: true,
    },
  );

  return (
    <span ref={root} className={cn("relative inline-block", className)}>
      <span ref={real}>{value}</span>
      <span
        ref={counter}
        aria-hidden
        className="absolute inset-y-0 right-0 whitespace-nowrap"
      />
    </span>
  );
}
