"use client";

import { useRef, type ReactNode } from "react";
import { gsap, isBelowFold, MOTION_OK, SCROLL_START, useGSAP } from "./gsap";

type RevealProps = {
  children: ReactNode;
  /** Seconds */
  delay?: number;
  /** Fade up the [data-reveal] descendants one after another instead. */
  stagger?: boolean;
  className?: string;
};

/** Fades its content up once, when scrolled into view. */
export function Reveal({
  children,
  delay = 0,
  stagger = false,
  className,
}: RevealProps) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        const element = root.current;
        if (!element || !isBelowFold(element)) return;
        // Opacity only, not visibility: links inside must stay focusable.
        gsap.from(stagger ? "[data-reveal]" : element, {
          stagger: stagger ? 0.05 : 0,
          y: 24,
          opacity: 0,
          duration: 0.8,
          delay,
          ease: "power3.out",
          clearProps: "transform,translate,rotate,scale,opacity",
          scrollTrigger: { trigger: element, start: SCROLL_START, once: true },
        });
      });
    },
    { scope: root, dependencies: [delay, stagger], revertOnUpdate: true },
  );

  return (
    <div ref={root} className={className}>
      {children}
    </div>
  );
}
