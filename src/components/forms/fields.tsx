import type { BaseSyntheticEvent, ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { HONEYPOT_FIELD } from "@/lib/validators";

// Pieces shared by the appointment and feedback forms.

type FieldProps = {
  label: string;
  htmlFor: string;
  optional?: boolean;
  error?: ReactNode;
  hint?: ReactNode;
  className?: string;
  children: ReactNode;
};

/** Label above a control, then its error or hint. */
export function Field({
  label,
  htmlFor,
  optional,
  error,
  hint,
  className,
  children,
}: FieldProps) {
  return (
    <div className={className}>
      <label
        htmlFor={htmlFor}
        className="mb-1.5 block text-sm font-medium text-navy-900"
      >
        {label}
        {optional && (
          <span className="font-normal text-muted"> (optional)</span>
        )}
      </label>
      {children}
      {error || hint}
    </div>
  );
}

/** Adds the chevron to a native select. */
export function SelectWrap({ children }: { children: ReactNode }) {
  return (
    <span className="relative block">
      {children}
      <ChevronDown
        aria-hidden
        className="pointer-events-none absolute top-1/2 right-3.5 size-[18px] -translate-y-1/2 text-muted"
      />
    </span>
  );
}

/** For bots only: hidden from people and screen readers. */
export function Honeypot() {
  return (
    <div
      aria-hidden
      className="absolute -left-[9999px] size-px overflow-hidden"
    >
      <label>
        Website
        <input
          name={HONEYPOT_FIELD}
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </label>
    </div>
  );
}

/** The honeypot's value from a react-hook-form submit event. */
export function readHoneypot(event?: BaseSyntheticEvent) {
  const form = event?.target;
  const value =
    form instanceof HTMLFormElement
      ? new FormData(form).get(HONEYPOT_FIELD)
      : "";
  return typeof value === "string" ? value : "";
}
