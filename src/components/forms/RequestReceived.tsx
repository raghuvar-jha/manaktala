"use client";

import { useEffect, useRef } from "react";
import { CircleCheck, MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { maskPhone } from "@/lib/booking";
import { cn } from "@/lib/cn";
import { formatHours, telHref, whatsappHref } from "@/lib/contact";
import type { BookingContact } from "./AppointmentForm";

type RequestReceivedProps = {
  /** The patient's number, shown masked */
  phone: string;
  contact: BookingContact;
  onClose?: () => void;
  className?: string;
};

/** Never says "confirmed": staff confirm by phone (docs/SPEC.md §5). */
export function RequestReceived({
  phone,
  contact,
  onClose,
  className,
}: RequestReceivedProps) {
  const heading = useRef<HTMLHeadingElement>(null);

  // The form that had focus is gone; move focus to the news.
  useEffect(() => heading.current?.focus(), []);

  return (
    <div
      role="status"
      data-track-location="booking-success"
      className={cn("text-center", className)}
    >
      <CircleCheck aria-hidden className="mx-auto size-12 text-green" />
      <h2 ref={heading} tabIndex={-1} className="mt-3 text-h3 outline-none">
        Request received
      </h2>
      <p className="mx-auto mt-2 max-w-[440px]">
        Our team will call you on{" "}
        <span className="font-semibold whitespace-nowrap text-navy-900">
          {maskPhone(phone)}
        </span>{" "}
        during OPD hours to confirm.
      </p>
      {contact.opdHours.length > 0 && (
        <p className="mt-2 text-sm text-muted">
          OPD hours: {contact.opdHours.map(formatHours).join(" · ")}
        </p>
      )}
      <div className="mt-5 flex flex-col justify-center gap-2.5 sm:flex-row">
        <Button href={telHref(contact.phone)} icon={Phone}>
          Call {contact.phone}
        </Button>
        {contact.whatsapp && (
          <Button
            href={whatsappHref(contact.whatsapp)}
            variant="outline"
            icon={MessageCircle}
          >
            WhatsApp
          </Button>
        )}
        {onClose && (
          <Button variant="outline" onClick={onClose}>
            Close
          </Button>
        )}
      </div>
    </div>
  );
}
