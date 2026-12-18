"use client";

import { useId, useState, type ReactNode } from "react";
import { Button } from "@/components/ui/Button";

/** Sets data-expanded for its content; the button exists only below md. */
export function MobileExpand({
  total,
  children,
}: {
  total: number;
  children: ReactNode;
}) {
  const [expanded, setExpanded] = useState(false);
  const id = useId();
  return (
    <div data-expanded={expanded || undefined} className="group">
      <div id={id}>{children}</div>
      <Button
        variant="outline"
        aria-expanded={expanded}
        aria-controls={id}
        onClick={() => setExpanded(!expanded)}
        className="mt-5 w-full md:hidden"
      >
        {expanded ? "Show fewer" : `View all ${total}`}
      </Button>
    </div>
  );
}
