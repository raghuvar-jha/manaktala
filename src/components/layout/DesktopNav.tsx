"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/cn";
import { ariaCurrent, isActive, mainNav, type NavGroup } from "@/lib/nav";

type NavProps = { pathname: string | null };

/** usePathname suspends on unknown [slug] routes, so wrap this in Suspense. */
export function ActiveDesktopNav() {
  return <DesktopNav pathname={usePathname()} />;
}

const itemStyles =
  "flex h-12 items-center gap-1.5 text-[15px] font-medium whitespace-nowrap transition-colors hover:text-blue-500";

export function DesktopNav({ pathname }: NavProps) {
  return (
    <nav aria-label="Main" className="hidden lg:block">
      <ul className="flex items-center gap-5 xl:gap-[26px]">
        {mainNav.map((item) => (
          <li key={item.label}>
            {"links" in item ? (
              <Dropdown group={item} pathname={pathname} />
            ) : (
              <Link
                href={item.href}
                aria-current={ariaCurrent(item.href, pathname)}
                className={cn(
                  itemStyles,
                  isActive(item.href, pathname)
                    ? "text-blue-500"
                    : "text-navy-900",
                )}
              >
                {item.label}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}

function Dropdown({ group, pathname }: NavProps & { group: NavGroup }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    function closeIfOutside(event: Event) {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    }
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    }
    document.addEventListener("pointerdown", closeIfOutside);
    document.addEventListener("focusin", closeIfOutside);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeIfOutside);
      document.removeEventListener("focusin", closeIfOutside);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);

  const active = group.links.some(({ href }) => isActive(href, pathname));

  return (
    <div ref={root} className="relative">
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen(!open)}
        className={cn(
          itemStyles,
          "cursor-pointer",
          active || open ? "text-blue-500" : "text-navy-900",
        )}
      >
        {group.label}
        <ChevronDown
          aria-hidden
          className={cn(
            "size-[18px] text-muted transition-transform motion-reduce:transition-none",
            open && "rotate-180",
          )}
        />
      </button>
      <ul
        id={id}
        hidden={!open}
        className="absolute top-full -left-4 min-w-52 rounded-card border border-line bg-white p-2 shadow-float"
      >
        {group.links.map(({ label, href }) => (
          <li key={href}>
            <Link
              href={href}
              onClick={() => setOpen(false)}
              aria-current={ariaCurrent(href, pathname)}
              className={cn(
                "flex min-h-11 items-center rounded-input px-3 text-[15px] font-medium transition-colors hover:bg-blue-50 hover:text-blue-600",
                isActive(href, pathname) ? "text-blue-600" : "text-navy-900",
              )}
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
