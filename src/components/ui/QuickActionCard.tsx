import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/cn";
import type { Department } from "@/lib/department";
import { IconTile } from "./IconTile";

type QuickActionCardProps = {
  icon: LucideIcon;
  title: string;
  text: string;
  href: string;
  /** Icon accent. The helpline card uses rose. */
  department?: Department;
  /** Solid blue, for the first card. */
  solid?: boolean;
  className?: string;
};

export function QuickActionCard({
  icon,
  title,
  text,
  href,
  department = "eye",
  solid = false,
  className,
}: QuickActionCardProps) {
  const LinkTag = href.startsWith("/") ? Link : "a";
  return (
    <LinkTag
      href={href}
      className={cn(
        "flex flex-col gap-3 rounded-card border p-4 shadow-card transition hover:-translate-y-1 hover:shadow-float lg:flex-row lg:gap-4 lg:p-[26px]",
        solid ? "border-blue-500 bg-blue-500" : "border-line bg-white",
        className,
      )}
    >
      <IconTile icon={icon} tone={solid ? "glass" : department} />
      <span>
        <span
          className={cn(
            "block font-heading text-card-title",
            solid ? "text-white" : "text-navy-900",
          )}
        >
          {title}
        </span>
        <span
          className={cn(
            "mt-1 block text-[13.5px] leading-[1.55]",
            solid ? "text-white" : "text-muted",
          )}
        >
          {text}
        </span>
      </span>
    </LinkTag>
  );
}
