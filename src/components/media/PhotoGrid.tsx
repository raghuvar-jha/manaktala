import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/cn";
import type { PhotoItem } from "@/lib/photos";
import { MobileExpand } from "./MobileExpand";
import { PhotoCard } from "./PhotoCard";

/** Cards shown on phones before "View all" */
const MOBILE_LIMIT = 6;

type PhotoGridProps = {
  items: PhotoItem[];
  /** On phones, start with six cards and a "View all" button. */
  collapseOnMobile?: boolean;
  /** For a few cards: centre them instead of leaving empty columns. */
  centered?: boolean;
  className?: string;
};

/** Two columns, four from lg up. */
export function PhotoGrid({
  items,
  collapseOnMobile = false,
  centered = false,
  className,
}: PhotoGridProps) {
  const collapsed = collapseOnMobile && items.length > MOBILE_LIMIT;
  const grid = (
    <ul
      className={cn(
        "grid grid-cols-2 gap-3 md:gap-5",
        centered ? "lg:flex lg:flex-wrap lg:justify-center" : "lg:grid-cols-4",
      )}
    >
      {items.map((item, index) => (
        <li
          key={item.photo.file}
          data-reveal
          className={cn(
            // A quarter of the row, less its share of the three gaps
            centered && "lg:w-[calc((100%-3.75rem)/4)]",
            collapsed &&
              index >= MOBILE_LIMIT &&
              "max-md:hidden max-md:group-data-expanded:block",
          )}
        >
          <PhotoCard {...item} />
        </li>
      ))}
    </ul>
  );
  return (
    <Reveal stagger className={className}>
      {collapsed ? (
        <MobileExpand total={items.length}>{grid}</MobileExpand>
      ) : (
        grid
      )}
    </Reveal>
  );
}
