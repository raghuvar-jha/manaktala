"use client";

import {
  useId,
  useState,
  useSyncExternalStore,
  type ChangeEvent,
  type ReactNode,
  type SubmitEvent,
} from "react";
import {
  ArrowRight,
  Calendar,
  ChevronDown,
  Hospital,
  Phone,
  Stethoscope,
  type LucideIcon,
} from "lucide-react";
import {
  addDays,
  BOOKING_WINDOW_DAYS,
  isSunday,
  normalizePhone,
  PHONE_ERROR,
  PHONE_REGEX,
  todayInIndia,
} from "@/lib/booking";
import { cn } from "@/lib/cn";
import { telHref } from "@/lib/contact";
import type { Department } from "@/lib/department";
import { Button } from "./Button";

type BookingBarProps = {
  doctors: { slug: string; name: string; department: Department }[];
  defaultDepartment?: Department;
  /** Hospital number, e.g. "+91 94560 40399" */
  phone: string;
  className?: string;
};

const SUNDAY_ERROR = "We're closed on Sundays. Please pick Monday to Saturday.";

const noSubscription = () => () => {};

const control =
  "h-12 w-full min-w-0 appearance-none rounded-input bg-transparent font-heading text-base font-semibold text-navy-900 placeholder:font-medium placeholder:text-muted lg:h-8";

export function BookingBar({
  doctors,
  defaultDepartment = "eye",
  phone,
  className,
}: BookingBarProps) {
  const [department, setDepartment] = useState<Department>(defaultDepartment);

  const [sundayError, setSundayError] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const errorId = useId();

  // Pages are prerendered, so only the browser knows today's date.
  const today = useSyncExternalStore(
    noSubscription,
    todayInIndia,
    () => undefined,
  );

  // Native date pickers can't grey out single weekdays, so refuse Sundays.
  function checkDate({ target }: ChangeEvent<HTMLInputElement>) {
    const { value } = target;
    // Ignore half-typed years such as 0002.
    const closed = value >= todayInIndia() && isSunday(value);
    target.setCustomValidity(closed ? SUNDAY_ERROR : "");
    setSundayError(closed);
  }

  function checkPhone({ target }: ChangeEvent<HTMLInputElement>) {
    const valid = PHONE_REGEX.test(normalizePhone(target.value));
    target.setCustomValidity(valid || !target.value ? "" : PHONE_ERROR);
  }

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    // A native submit would put the phone number in the URL.
    event.preventDefault();
    // Static until Phase 4: nothing is sent, so never claim that it was.
    setSubmitted(true);
  }

  return (
    <form
      onSubmit={handleSubmit}
      aria-label="Request an appointment"
      className={cn(
        "grid grid-cols-2 rounded-booking border border-line bg-white p-3.5 shadow-float lg:grid-cols-[repeat(4,minmax(0,1fr))_auto] lg:items-center",
        className,
      )}
    >
      <Field label="Department" icon={Hospital} select>
        <select
          name="department"
          value={department}
          onChange={(event) => setDepartment(event.target.value as Department)}
          className={cn(control, "pr-5")}
        >
          <option value="eye">Eye Care</option>
          <option value="maternity">Maternity</option>
        </select>
      </Field>
      <Field label="Doctor" icon={Stethoscope} select>
        {/* The key resets the choice when the department changes. */}
        <select key={department} name="doctor" className={cn(control, "pr-5")}>
          <option value="">Any available</option>
          {doctors
            .filter((doctor) => doctor.department === department)
            .map((doctor) => (
              <option key={doctor.slug} value={doctor.slug}>
                {doctor.name}
              </option>
            ))}
        </select>
      </Field>
      <Field label="Date" icon={Calendar}>
        <input
          name="preferredDate"
          type="date"
          required
          min={today}
          max={today && addDays(today, BOOKING_WINDOW_DAYS)}
          onChange={checkDate}
          aria-invalid={sundayError || undefined}
          aria-describedby={sundayError ? errorId : undefined}
          className={cn(control, "font-sans font-medium tracking-tight")}
        />
      </Field>
      <Field label="Mobile" icon={Phone}>
        <input
          name="phone"
          type="tel"
          inputMode="numeric"
          autoComplete="tel-national"
          onChange={checkPhone}
          placeholder="Your number"
          required
          className={control}
        />
      </Field>
      <Button
        type="submit"
        iconEnd={ArrowRight}
        className="col-span-2 mt-3 lg:col-span-1 lg:mt-0 lg:h-[62px] lg:rounded-tile lg:px-[30px]"
      >
        Book Now
      </Button>
      <div className="col-span-full text-sm empty:hidden">
        {sundayError && (
          <p
            id={errorId}
            role="alert"
            className="px-2.5 pt-3 text-rose-600 lg:px-[22px]"
          >
            {SUNDAY_ERROR}
          </p>
        )}
        {submitted && (
          <p role="status" className="px-2.5 pt-3 lg:px-[22px]">
            Online booking isn&apos;t open yet. Please call{" "}
            <a
              href={telHref(phone)}
              className="font-semibold whitespace-nowrap text-blue-600 underline"
            >
              {phone}
            </a>{" "}
            to book.
          </p>
        )}
      </div>
    </form>
  );
}

type FieldProps = {
  label: string;
  icon: LucideIcon;
  select?: boolean;
  children: ReactNode;
};

function Field({ label, icon: Icon, select, children }: FieldProps) {
  return (
    <label className="block min-w-0 border-line px-2.5 py-2 even:border-l nth-[n+3]:border-t lg:border-t-0! lg:px-[22px] lg:not-first:border-l">
      <span className="flex items-center gap-1.5 text-label text-muted uppercase">
        <Icon aria-hidden className="size-[15px] shrink-0 text-blue-500" />
        {label}
      </span>
      <span className="relative block">
        {children}
        {select && (
          <ChevronDown
            aria-hidden
            className="pointer-events-none absolute top-1/2 right-0 size-4 -translate-y-1/2 text-muted"
          />
        )}
      </span>
    </label>
  );
}
