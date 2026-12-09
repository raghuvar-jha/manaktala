import { cn } from "@/lib/cn";
import { toBlocks } from "@/lib/blocks";

/** Renders service copy (see lib/blocks.ts) as paragraphs and lists. */
export function Prose({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  return (
    <div className={cn("grid max-w-[68ch] gap-4", className)}>
      {toBlocks(text).map((block, index) =>
        block.type === "p" ? (
          <p key={index}>{block.text}</p>
        ) : (
          <ul key={index} className="grid list-disc gap-1.5 pl-5">
            {block.items.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        ),
      )}
    </div>
  );
}
