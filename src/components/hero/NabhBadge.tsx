import { BadgeCheck } from "lucide-react";
import { Tag } from "@/components/ui/Tag";
import { cn } from "@/lib/cn";

/** Text only: the NABH logo needs permission first (CONTENT.md §1). */
export function NabhBadge({ className }: { className?: string }) {
  return (
    <Tag icon={BadgeCheck} className={cn("bg-nabh-bg text-nabh", className)}>
      NABH Accredited Centre
    </Tag>
  );
}
