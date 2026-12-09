"use client";

import { useSearchParams } from "next/navigation";
import { parsePrefill, sourceFor, type BookingOptions } from "@/lib/prefill";
import { AppointmentForm, type BookingContact } from "./AppointmentForm";

type BookingPageFormProps = {
  options: BookingOptions;
  contact: BookingContact;
};

/** The page form, pre-filled from ?department=, ?doctor= and ?service=. Wrap in Suspense. */
export function BookingPageForm({ options, contact }: BookingPageFormProps) {
  const params = useSearchParams();
  const prefill = parsePrefill(params, options);
  return (
    <AppointmentForm
      // A different link on the same page starts a fresh form.
      key={params.toString()}
      variant="page"
      options={options}
      contact={contact}
      prefill={prefill}
      source={sourceFor(prefill, "book-page")}
    />
  );
}
