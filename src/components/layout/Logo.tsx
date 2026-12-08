import Link from "next/link";
import { Plus } from "lucide-react";
import { cn } from "@/lib/cn";

type LogoProps = { onDark?: boolean; className?: string };

export function Logo({ onDark = false, className }: LogoProps) {
  return (
    <Link
      href="/"
      className={cn("flex min-h-12 shrink-0 items-center gap-3", className)}
    >
      <span
        aria-hidden
        className="grid size-10 place-items-center rounded-button bg-linear-to-br from-blue-500 to-navy-700 text-white lg:size-12 lg:rounded-tile"
      >
        <Plus className="size-6" />
      </span>
      <span>
        <span
          className={cn(
            "block font-heading text-lg leading-tight font-extrabold tracking-tight lg:text-[22px]",
            onDark ? "text-white" : "text-navy-900",
          )}
        >
          Manaktala
        </span>
        <span
          className={cn(
            "block text-xs leading-tight whitespace-nowrap lg:mt-0.5",
            onDark ? "text-white/70" : "text-muted",
          )}
        >
          Eye & Maternity Home
        </span>
      </span>
    </Link>
  );
}
