import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/cn";
import type { Crumb } from "@/lib/jsonld";

/** The last crumb is the current page. Pair with breadcrumbJsonLd. */
export function Breadcrumbs({
  crumbs,
  className,
}: {
  crumbs: Crumb[];
  className?: string;
}) {
  return (
    <nav aria-label="Breadcrumb" className={cn("text-sm", className)}>
      <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-muted">
        {crumbs.map(({ label, href }, index) => {
          const current = index === crumbs.length - 1;
          return (
            <li key={href} className="flex items-center gap-1.5">
              {index > 0 && (
                <ChevronRight aria-hidden className="size-3.5 shrink-0" />
              )}
              {current ? (
                <span aria-current="page" className="font-medium text-navy-900">
                  {label}
                </span>
              ) : (
                <Link
                  href={href}
                  className="inline-flex min-h-8 items-center hover:text-navy-900 hover:underline"
                >
                  {label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
