"use client";

import { useEffect, useId, useRef, useState } from "react";
import { X } from "lucide-react";
import {
  parsePrefill,
  sourceFor,
  type BookingOptions,
  type Prefill,
} from "@/lib/prefill";
import { AppointmentForm, type BookingContact } from "./AppointmentForm";

const BOOK_PATH = "/book-appointment";
// Below md, where the MobileCtaBar shows (48rem = md).
const MOBILE = "(width < 48rem)";

type BookingSheetProps = { options: BookingOptions; contact: BookingContact };

/**
 * On phones, any link to /book-appointment opens the form in a bottom sheet
 * instead, pre-filled from the link's ?department=, ?doctor= and ?service=.
 * Larger screens, new-tab clicks and no-JS visits follow the link as usual.
 */
export function BookingSheet({ options, contact }: BookingSheetProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  // A new key on every open gives a fresh form with the new link's prefill.
  const [opened, setOpened] = useState<{
    key: number;
    prefill: Prefill;
  } | null>(null);

  useEffect(() => {
    const mobile = window.matchMedia(MOBILE);

    function onClick(event: MouseEvent) {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey ||
        !mobile.matches ||
        window.location.pathname === BOOK_PATH
      ) {
        return;
      }
      const link = (event.target as Element | null)?.closest?.("a[href]");
      if (!(link instanceof HTMLAnchorElement) || link.target === "_blank")
        return;
      const url = new URL(link.href);
      if (url.origin !== window.location.origin || url.pathname !== BOOK_PATH)
        return;

      // Runs in the capture phase, before next/link, which then skips the navigation.
      event.preventDefault();
      // Close the menu drawer or anything else that is open.
      document.querySelectorAll("dialog[open]").forEach((open) => {
        if (open !== dialog.current) (open as HTMLDialogElement).close();
      });
      setOpened((last) => ({
        key: (last?.key ?? 0) + 1,
        prefill: parsePrefill(url.searchParams, options),
      }));
      dialog.current?.showModal();
    }

    // A modal hidden by CSS would still block the page, so close it at md.
    const onResize = () => !mobile.matches && dialog.current?.close();

    document.addEventListener("click", onClick, { capture: true });
    mobile.addEventListener("change", onResize);
    return () => {
      document.removeEventListener("click", onClick, { capture: true });
      mobile.removeEventListener("change", onResize);
    };
  }, [options]);

  const close = () => dialog.current?.close();

  return (
    <dialog
      ref={dialog}
      aria-labelledby={titleId}
      onClick={(event) => {
        // Clicks on the backdrop target the dialog itself.
        if (event.target === event.currentTarget) close();
      }}
      className="mt-auto mb-0 max-h-[92dvh] w-full max-w-none translate-y-full overflow-hidden rounded-t-panel bg-white transition-[translate,display,overlay] transition-discrete duration-300 backdrop:bg-navy-900/50 open:translate-y-0 motion-reduce:transition-none md:hidden starting:open:translate-y-full"
    >
      <div className="flex max-h-[92dvh] flex-col">
        <div className="flex shrink-0 items-center justify-between border-b border-line py-2 pr-2 pl-5">
          <h2 id={titleId} className="text-card-title">
            Book an appointment
          </h2>
          <button
            type="button"
            aria-label="Close"
            onClick={close}
            className="grid size-12 cursor-pointer place-items-center rounded-button text-navy-900"
          >
            <X aria-hidden className="size-6" />
          </button>
        </div>
        <div className="overflow-y-auto overscroll-contain px-5 pt-5 pb-[calc(1.5rem+env(safe-area-inset-bottom))]">
          {opened && (
            <AppointmentForm
              key={opened.key}
              variant="sheet"
              options={options}
              contact={contact}
              prefill={opened.prefill}
              source={sourceFor(opened.prefill, "book-page")}
              onClose={close}
            />
          )}
        </div>
      </div>
    </dialog>
  );
}
