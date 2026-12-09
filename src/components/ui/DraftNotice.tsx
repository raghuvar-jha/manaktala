import type { ReactNode } from "react";
import { FilePenLine } from "lucide-react";
import { cn } from "@/lib/cn";

type DraftProps = {
  /** True when the copy still needs a doctor's review */
  draft: boolean;
  children: ReactNode;
  className?: string;
};

/**
 * Wraps copy that may be a draft. A draft is framed and labelled in
 * development and never rendered in production, even if the data slips through.
 */
export function Draft({ draft, children, className }: DraftProps) {
  if (!draft) return <div className={className}>{children}</div>;
  if (process.env.NODE_ENV !== "development") return null;
  return (
    <div
      className={cn(
        "rounded-card border-2 border-dashed border-award p-4",
        className,
      )}
    >
      <DevNote>DRAFT, needs doctor review. Hidden on the live site.</DevNote>
      <div className="mt-3">{children}</div>
    </div>
  );
}

/** A note for the team, shown only in development. */
export function DevNote({ children }: { children: ReactNode }) {
  if (process.env.NODE_ENV !== "development") return null;
  return (
    <p className="inline-flex items-center gap-2 rounded-full bg-award-bg px-3 py-1 text-[13px] font-semibold text-navy-900">
      <FilePenLine aria-hidden className="size-4 text-award" />
      {children}
    </p>
  );
}
