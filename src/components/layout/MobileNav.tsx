"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { CalendarCheck, ChevronDown, Menu, Phone, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import { telHref } from "@/lib/contact";
import {
  ariaCurrent,
  isActive,
  mainNav,
  type NavGroup,
  type NavLink,
} from "@/lib/nav";
import { Logo } from "./Logo";

type MobileNavProps = { phone: string };
type WithPathname = { pathname: string | null };

/** usePathname suspends on unknown [slug] routes, so wrap this in Suspense. */
export function ActiveMobileNav(props: MobileNavProps) {
  return <MobileNav {...props} pathname={usePathname()} />;
}

/**
 * Menu button plus a drawer. The native modal dialog gives us the focus trap,
 * Escape to close and focus return.
 */
export function MobileNav({ phone, pathname }: MobileNavProps & WithPathname) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const id = useId();

  const close = () => dialog.current?.close();

  useEffect(() => {
    // A modal hidden by CSS would still block the page, so close it at lg.
    const desktop = window.matchMedia("(width >= 64rem)");
    const onChange = () => desktop.matches && dialog.current?.close();
    desktop.addEventListener("change", onChange);
    return () => desktop.removeEventListener("change", onChange);
  }, []);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-label="Open menu"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => {
          dialog.current?.showModal();
          setOpen(true);
        }}
        className="grid size-12 cursor-pointer place-items-center rounded-button border border-line text-navy-900"
      >
        <Menu aria-hidden className="size-6" />
      </button>

      <dialog
        ref={dialog}
        id={id}
        aria-label="Menu"
        onClose={() => setOpen(false)}
        onClick={(event) => {
          // Clicks on the backdrop target the dialog itself; links close it too.
          const target = event.target as HTMLElement;
          if (target === event.currentTarget || target.closest("a")) close();
        }}
        className="ml-auto h-dvh max-h-none w-[calc(100%-2.5rem)] max-w-[380px] translate-x-full overflow-hidden bg-white transition-[translate,display,overlay] transition-discrete duration-300 backdrop:bg-navy-900/50 open:translate-x-0 motion-reduce:transition-none starting:open:translate-x-full"
      >
        <div className="flex h-full flex-col">
          <div className="flex h-16 shrink-0 items-center justify-between border-b border-line pr-2 pl-5">
            <Logo />
            <button
              type="button"
              aria-label="Close menu"
              onClick={close}
              className="grid size-12 cursor-pointer place-items-center rounded-button text-navy-900"
            >
              <X aria-hidden className="size-6" />
            </button>
          </div>
          <nav
            aria-label="Mobile"
            className="flex-1 overflow-y-auto overscroll-contain px-5 py-2"
          >
            <ul className="divide-y divide-line">
              {mainNav.map((item) => (
                <li key={item.label}>
                  {"links" in item ? (
                    <Group group={item} pathname={pathname} />
                  ) : (
                    <Item link={item} pathname={pathname} />
                  )}
                </li>
              ))}
            </ul>
          </nav>
          <div className="grid shrink-0 gap-2.5 border-t border-line px-5 pt-4 pb-[calc(1rem+env(safe-area-inset-bottom))]">
            <Button href="/book-appointment" icon={CalendarCheck}>
              Book Appointment
            </Button>
            <Button href={telHref(phone)} variant="outline" icon={Phone}>
              {phone}
            </Button>
          </div>
        </div>
      </dialog>
    </div>
  );
}

function Item({
  link,
  pathname,
  nested = false,
}: WithPathname & { link: NavLink; nested?: boolean }) {
  return (
    <Link
      href={link.href}
      aria-current={ariaCurrent(link.href, pathname)}
      className={cn(
        "flex items-center",
        nested ? "min-h-12 pl-4" : "min-h-14 font-heading font-semibold",
        isActive(link.href, pathname) ? "text-blue-600" : "text-navy-900",
      )}
    >
      {link.label}
    </Link>
  );
}

function Group({ group, pathname }: WithPathname & { group: NavGroup }) {
  // Open the section the visitor is already in.
  const [open, setOpen] = useState(
    group.links.some(({ href }) => isActive(href, pathname)),
  );
  const id = useId();
  return (
    <>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen(!open)}
        className="flex min-h-14 w-full cursor-pointer items-center justify-between font-heading font-semibold text-navy-900"
      >
        {group.label}
        <ChevronDown
          aria-hidden
          className={cn(
            "size-5 text-muted transition-transform motion-reduce:transition-none",
            open && "rotate-180",
          )}
        />
      </button>
      <ul id={id} hidden={!open} className="pb-3">
        {group.links.map((link) => (
          <li key={link.href}>
            <Item link={link} pathname={pathname} nested />
          </li>
        ))}
      </ul>
    </>
  );
}
