import { cn } from "@/lib/cn";
import { accents, type Department } from "@/lib/department";

/** "Dr. Ruchita Manaktala Bhatia" → "RB" */
function initials(name: string) {
  const words = name.replace(/^Dr\.?\s+/, "").split(" ");
  return [words[0], words.length > 1 ? words[words.length - 1] : ""]
    .map((word) => word.charAt(0))
    .join("");
}

type AvatarProps = { name: string; department: Department; className?: string };

/** Decorative: always shown next to the person's name. */
export function Avatar({ name, department, className }: AvatarProps) {
  return (
    <span
      aria-hidden
      className={cn(
        "grid size-10 shrink-0 place-items-center rounded-full text-[13px] font-semibold",
        accents[department].tileSolid,
        className,
      )}
    >
      {initials(name)}
    </span>
  );
}
