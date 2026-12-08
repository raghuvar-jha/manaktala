"use client";

import { useId, useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/cn";

type FooterSectionProps = {
  title: string;
  defaultOpen?: boolean;
  children: ReactNode;
};

/** An accordion below md, a plain column from md up. */
export function FooterSection({
  title,
  defaultOpen = false,
  children,
}: FooterSectionProps) {
  const [open, setOpen] = useState(defaultOpen);
  const id = useId();
  return (
    <div className="border-b border-white/10 md:border-0">
      <h2 className="text-base font-bold tracking-normal text-white">
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen(!open)}
          className="flex min-h-14 w-full cursor-pointer items-center justify-between md:hidden"
        >
          {title}
          <ChevronDown
            aria-hidden
            className={cn(
              "size-5 text-white/70 transition-transform motion-reduce:transition-none",
              open && "rotate-180",
            )}
          />
        </button>
        <span className="hidden md:inline">{title}</span>
      </h2>
      <div
        id={id}
        className={cn("pb-4 md:mt-3 md:block md:pb-0", !open && "hidden")}
      >
        {children}
      </div>
    </div>
  );
}
