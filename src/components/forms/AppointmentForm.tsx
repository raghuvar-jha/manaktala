"use client";

import {
  useEffect,
  useId,
  useState,
  type BaseSyntheticEvent,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { useForm, useWatch, type Resolver } from "react-hook-form";
import {
  ArrowRight,
  Baby,
  Calendar,
  ChevronDown,
  Eye,
  Hospital,
  Phone,
  Stethoscope,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { controlStyles } from "@/components/ui/Input";
import { getUtm, track } from "@/lib/analytics";
import { addDays, BOOKING_WINDOW_DAYS, todayInIndia } from "@/lib/booking";
import { cn } from "@/lib/cn";
import { telHref } from "@/lib/contact";
import { accents, type Department } from "@/lib/department";
import { HONEYPOT_FIELD } from "@/lib/honeypot";
import type { BookingOptions, Prefill } from "@/lib/prefill";
import type { appointmentSources, SiteSettings } from "@/lib/validators";
import type { FormOutput } from "./appointment-resolver";
import { Field, Honeypot, readHoneypot, SelectWrap } from "./fields";
import { RequestReceived } from "./RequestReceived";

type FormValues = {
  department: Department | "";
  doctor: string;
  service: string;
  preferredDate: string;
  preferredSlot: "" | "morning" | "afternoon";
  name: string;
  phone: string;
  email: string;
  message: string;
  consent: boolean;
};
type FieldName = keyof FormValues;

type FormResolver = Resolver<FormValues, unknown, FormOutput>;

/** Loads Zod on first use, to keep it out of the home page's first load. */
const resolver: FormResolver = async (values, context, options) => {
  let validate: FormResolver;
  try {
    const { appointmentResolver } = await import("./appointment-resolver");
    // Empty strings for "not chosen" don't match the schema's input type.
    validate = appointmentResolver as unknown as FormResolver;
  } catch {
    // Couldn't load it (bad connection). The API checks every field again.
    return { values: values as unknown as FormOutput, errors: {} };
  }
  return validate(values, context, options);
};

/** The bar shows these first; the rest of the form opens below. */
const barFields: FieldName[] = [
  "department",
  "doctor",
  "preferredDate",
  "phone",
];

export type BookingContact = Pick<
  SiteSettings,
  "phone" | "whatsapp" | "opdHours"
>;

type AppointmentFormProps = {
  /** bar: home page strip · sheet: mobile bottom sheet · page: /book-appointment */
  variant: "bar" | "sheet" | "page";
  options: BookingOptions;
  contact: BookingContact;
  prefill?: Prefill;
  source: (typeof appointmentSources)[number];
  className?: string;
  /** Sheet only: shows a Close button after success. */
  onClose?: () => void;
};

const noSubscription = () => () => {};

export function AppointmentForm({
  variant,
  options,
  contact,
  prefill = {},
  source,
  className,
  onClose,
}: AppointmentFormProps) {
  const id = useId();
  // The bar opens in two steps; the other variants show everything.
  const [step, setStep] = useState(variant === "bar" ? 1 : 2);
  const [showExtras, setShowExtras] = useState(variant === "page");
  const [serverError, setServerError] = useState<string | null>(null);
  const [sentTo, setSentTo] = useState<string | null>(null);

  // Pages are prerendered, so only the browser knows today's date.
  const today = useSyncExternalStore(
    noSubscription,
    todayInIndia,
    () => undefined,
  );

  const {
    register,
    handleSubmit,
    setValue,
    setError,
    setFocus,
    trigger,
    control,
    formState: { errors, isSubmitting },
  } = useForm<FormValues, unknown, FormOutput>({
    resolver,
    mode: "onTouched",
    defaultValues: {
      // The bar has a select, which always shows a value.
      department: prefill.department ?? (variant === "bar" ? "eye" : ""),
      doctor: prefill.doctor ?? "",
      service: prefill.service ?? "",
      preferredDate: "",
      preferredSlot: "",
      name: "",
      phone: "",
      email: "",
      message: "",
      consent: false,
    },
  });

  const department = useWatch({ control, name: "department" });
  const accent = accents[department || "eye"];
  const doctors = options.doctors.filter((d) => d.department === department);
  const services = options.services.filter((s) => s.department === department);
  const extrasOpen = showExtras || Boolean(errors.email || errors.message);

  useEffect(() => {
    if (variant === "bar" && step === 2) setFocus("name");
  }, [variant, step, setFocus]);

  /** Props that tie a control to its label and error message. */
  const describe = (name: FieldName, hint?: boolean) => {
    const error = errors[name];
    const ids = [error && `${id}-${name}-error`, hint && `${id}-${name}-hint`]
      .filter(Boolean)
      .join(" ");
    return {
      id: `${id}-${name}`,
      "aria-invalid": error ? true : undefined,
      "aria-describedby": ids || undefined,
    };
  };

  const fields = {
    department: register("department", {
      // A doctor or service from the other department no longer applies.
      onChange: () => {
        setValue("doctor", "");
        setValue("service", "");
      },
    }),
    preferredDate: register("preferredDate", {
      // Say "closed on Sundays" as soon as one is picked.
      onChange: (event) => event.target.value && trigger("preferredDate"),
    }),
  };

  async function send(values: FormOutput, event?: BaseSyntheticEvent) {
    setServerError(null);
    try {
      const response = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          source,
          utm: getUtm(),
          [HONEYPOT_FIELD]: readHoneypot(event),
        }),
      });
      if (response.ok) {
        track("appointment_submit", { department: values.department, source });
        setSentTo(values.phone);
        return;
      }
      const data = (await response.json().catch(() => ({}))) as {
        error?: string;
        fieldErrors?: Partial<Record<FieldName, string[]>>;
      };
      for (const [name, messages] of Object.entries(data.fieldErrors ?? {})) {
        if (messages?.[0])
          setError(name as FieldName, { message: messages[0] });
      }
      if (
        data.fieldErrors &&
        barFields.some((name) => data.fieldErrors?.[name])
      ) {
        setStep(variant === "bar" ? 1 : 2);
      }
      setServerError(data.error ?? "Something went wrong on our side.");
    } catch {
      setServerError("We couldn't reach the server. Check your connection.");
    }
  }

  async function next() {
    if (await trigger(barFields, { shouldFocus: true })) setStep(2);
  }

  if (sentTo) {
    return (
      <RequestReceived
        phone={sentTo}
        contact={contact}
        onClose={onClose}
        className={cn(
          variant === "bar" &&
            "rounded-booking border border-line bg-white p-5 shadow-float md:p-8",
          className,
        )}
      />
    );
  }

  const errorText = (name: FieldName) =>
    errors[name]?.message && (
      <p id={`${id}-${name}-error`} className="mt-1.5 text-sm text-rose-600">
        {errors[name]?.message}
      </p>
    );

  /* ------------------------------ Shared fields ------------------------------ */

  const doctorOptions = (
    <>
      <option value="">Any available</option>
      {doctors.map((doctor) => (
        <option key={doctor.slug} value={doctor.slug}>
          {doctor.name}
        </option>
      ))}
    </>
  );

  const dateProps = {
    type: "date",
    min: today,
    max: today && addDays(today, BOOKING_WINDOW_DAYS),
    ...fields.preferredDate,
    ...describe("preferredDate"),
  } as const;

  const phoneProps = {
    type: "tel",
    inputMode: "numeric",
    autoComplete: "tel-national",
    maxLength: 16,
    ...register("phone"),
    ...describe("phone"),
  } as const;

  const details = (
    <>
      <Field label="Your name" htmlFor={`${id}-name`} error={errorText("name")}>
        <input
          autoComplete="name"
          {...register("name")}
          {...describe("name")}
          className={controlStyles}
        />
      </Field>
      {/* The bar asks for the mobile number in its first row. */}
      {variant !== "bar" && (
        <Field
          label="Mobile number"
          htmlFor={`${id}-phone`}
          error={errorText("phone")}
        >
          <input
            {...phoneProps}
            placeholder="10-digit mobile"
            className={controlStyles}
          />
        </Field>
      )}

      <Field
        label="Service"
        optional
        htmlFor={`${id}-service`}
        error={errorText("service")}
      >
        <SelectWrap>
          <select
            {...register("service")}
            {...describe("service")}
            disabled={!department}
            className={cn(controlStyles, "appearance-none pr-10")}
          >
            <option value="">
              {department
                ? "Not sure / general check-up"
                : "Choose a department first"}
            </option>
            {services.map((service) => (
              <option key={service.slug} value={service.slug}>
                {service.title}
              </option>
            ))}
          </select>
        </SelectWrap>
      </Field>

      <fieldset>
        <legend className="mb-1.5 text-sm font-medium text-navy-900">
          Preferred time{" "}
          <span className="font-normal text-muted">(optional)</span>
        </legend>
        <div className="grid grid-cols-3 gap-2">
          {(
            [
              ["", "Any time"],
              ["morning", "Morning"],
              ["afternoon", "Afternoon"],
            ] as const
          ).map(([value, label]) => (
            <label
              key={value}
              className={cn(
                "flex h-12 cursor-pointer items-center justify-center rounded-input border border-line text-[15px] font-medium text-navy-900 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-blue-500",
                accent.choice,
              )}
            >
              <input
                type="radio"
                value={value}
                {...register("preferredSlot")}
                className="sr-only"
              />
              {label}
            </label>
          ))}
        </div>
      </fieldset>

      {!extrasOpen && (
        <button
          type="button"
          onClick={() => setShowExtras(true)}
          aria-expanded={false}
          className="flex min-h-12 cursor-pointer items-center gap-1.5 justify-self-start text-[15px] font-semibold text-blue-600 md:col-span-full"
        >
          Add email or a message{" "}
          <span className="font-normal text-muted">(optional)</span>
          <ChevronDown aria-hidden className="size-4" />
        </button>
      )}
      {extrasOpen && (
        <>
          <Field
            label="Email"
            optional
            htmlFor={`${id}-email`}
            error={errorText("email")}
          >
            <input
              type="email"
              inputMode="email"
              autoComplete="email"
              {...register("email")}
              {...describe("email")}
              className={controlStyles}
            />
          </Field>
          <Field
            label="Message"
            optional
            htmlFor={`${id}-message`}
            error={errorText("message")}
            hint={
              <p
                id={`${id}-message-hint`}
                className="mt-1.5 text-sm text-muted"
              >
                Up to 500 characters. You can also tell us on the call.
              </p>
            }
            className="md:col-span-full"
          >
            <textarea
              rows={3}
              maxLength={500}
              {...register("message")}
              {...describe("message", true)}
              className={cn(controlStyles, "h-auto py-3")}
            />
          </Field>
        </>
      )}

      <div className="md:col-span-full">
        <label className="flex cursor-pointer items-start gap-3 py-1 text-[14.5px] leading-snug text-ink">
          <input
            type="checkbox"
            {...register("consent")}
            {...describe("consent")}
            className={cn(
              "mt-0.5 size-5 shrink-0 cursor-pointer",
              department === "maternity"
                ? "accent-rose-500"
                : "accent-blue-500",
            )}
          />
          <span>
            I agree that the hospital may store these details and call me about
            this request, as set out in the{" "}
            {/* New tab: keeps what's typed, and the sheet would cover the page. */}
            <Link
              href="/privacy-policy"
              target="_blank"
              className="font-semibold text-blue-600 underline"
            >
              privacy policy
              <span className="sr-only"> (opens in a new tab)</span>
            </Link>
            .
          </span>
        </label>
        {errorText("consent")}
      </div>

      <Honeypot />

      <div className="md:col-span-full">
        {serverError && (
          <p role="alert" className="mb-3 text-[14.5px] text-rose-600">
            {serverError} You can also call{" "}
            <a
              href={telHref(contact.phone)}
              className="font-semibold whitespace-nowrap underline"
            >
              {contact.phone}
            </a>
            .
          </p>
        )}
        <Button
          type="submit"
          variant={accent.button}
          disabled={isSubmitting}
          iconEnd={isSubmitting ? undefined : ArrowRight}
          className="w-full md:w-auto"
        >
          {isSubmitting ? "Sending…" : "Send request"}
        </Button>
        <p className="mt-2.5 text-sm text-muted">
          This is a request, not a booking. We&apos;ll call you to confirm a
          time.
        </p>
      </div>
    </>
  );

  /* ---------------------------------- Bar ---------------------------------- */

  if (variant === "bar") {
    const barErrors = barFields.filter((name) => errors[name]?.message);
    return (
      <form
        noValidate
        onSubmit={
          step === 1
            ? (event) => {
                event.preventDefault();
                void next();
              }
            : handleSubmit(send)
        }
        aria-label="Request an appointment"
        className={cn(
          "relative rounded-booking border border-line bg-white p-3.5 shadow-float",
          className,
        )}
      >
        <div className="grid grid-cols-2 lg:grid-cols-[repeat(4,minmax(0,1fr))_auto] lg:items-center">
          <BarField label="Department" icon={Hospital} select>
            <select
              {...fields.department}
              {...describe("department")}
              className={cn(barControl, "pr-5")}
            >
              <option value="eye">Eye Care</option>
              <option value="maternity">Maternity</option>
            </select>
          </BarField>
          <BarField label="Doctor" icon={Stethoscope} select>
            <select
              {...register("doctor")}
              {...describe("doctor")}
              className={cn(barControl, "pr-5")}
            >
              {doctorOptions}
            </select>
          </BarField>
          <BarField label="Date" icon={Calendar}>
            <input
              {...dateProps}
              className={cn(barControl, "font-sans font-medium tracking-tight")}
            />
          </BarField>
          <BarField label="Mobile" icon={Phone}>
            <input
              {...phoneProps}
              placeholder="Your number"
              className={barControl}
            />
          </BarField>
          {step === 1 && (
            <Button
              type="submit"
              variant={accent.button}
              iconEnd={ArrowRight}
              className="col-span-2 mt-3 lg:col-span-1 lg:mt-0 lg:h-[62px] lg:rounded-tile lg:px-[30px]"
            >
              Book Now
            </Button>
          )}
        </div>
        {barErrors.length > 0 && (
          <ul className="px-2.5 pt-3 text-sm text-rose-600 lg:px-[22px]">
            {barErrors.map((name) => (
              <li key={name} id={`${id}-${name}-error`}>
                {errors[name]?.message}
              </li>
            ))}
          </ul>
        )}
        {step === 2 && (
          <div className="mt-3.5 grid gap-5 border-t border-line px-2.5 pt-5 pb-2 md:grid-cols-2 lg:px-[22px]">
            <h3 className="text-card-title md:col-span-full">
              A few more details
            </h3>
            {details}
          </div>
        )}
      </form>
    );
  }

  /* ------------------------------ Sheet and page ----------------------------- */

  return (
    <form
      noValidate
      onSubmit={handleSubmit(send)}
      aria-label="Request an appointment"
      className={cn(
        "relative grid gap-5",
        variant === "page" && "md:grid-cols-2 md:gap-x-6",
        className,
      )}
    >
      <fieldset className="md:col-span-full">
        <legend className="mb-1.5 text-sm font-medium text-navy-900">
          Department
        </legend>
        <div className="grid grid-cols-2 gap-2.5">
          {(
            [
              ["eye", "Eye Care", Eye],
              ["maternity", "Maternity", Baby],
            ] as const
          ).map(([key, label, Icon]) => (
            <label
              key={key}
              className={cn(
                "flex min-h-14 cursor-pointer items-center gap-2.5 rounded-input border border-line px-3.5 font-heading text-[15.5px] font-semibold text-navy-900 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-blue-500",
                accents[key].choice,
              )}
            >
              <input
                type="radio"
                value={key}
                {...fields.department}
                aria-describedby={
                  errors.department ? `${id}-department-error` : undefined
                }
                className="sr-only"
              />
              <span
                className={cn(
                  "grid size-8 place-items-center rounded-full",
                  accents[key].tile,
                )}
              >
                <Icon aria-hidden className="size-[18px]" />
              </span>
              {label}
            </label>
          ))}
        </div>
        {errorText("department")}
      </fieldset>

      <Field
        label="Doctor"
        htmlFor={`${id}-doctor`}
        error={errorText("doctor")}
      >
        <SelectWrap>
          <select
            {...register("doctor")}
            {...describe("doctor")}
            className={cn(controlStyles, "appearance-none pr-10")}
          >
            {doctorOptions}
          </select>
        </SelectWrap>
      </Field>

      <Field
        label="Preferred date"
        htmlFor={`${id}-preferredDate`}
        error={errorText("preferredDate")}
        hint={
          !errors.preferredDate && (
            <p
              id={`${id}-preferredDate-hint`}
              className="mt-1.5 text-sm text-muted"
            >
              Monday to Saturday
            </p>
          )
        }
      >
        <input
          {...dateProps}
          aria-describedby={
            errors.preferredDate
              ? `${id}-preferredDate-error`
              : `${id}-preferredDate-hint`
          }
          className={controlStyles}
        />
      </Field>

      {details}
    </form>
  );
}

/* --------------------------------- Pieces --------------------------------- */

const barControl =
  "h-12 w-full min-w-0 appearance-none rounded-input bg-transparent font-heading text-base font-semibold text-navy-900 placeholder:font-medium placeholder:text-muted aria-invalid:text-rose-600 lg:h-8";

type BarFieldProps = {
  label: string;
  icon: LucideIcon;
  select?: boolean;
  children: ReactNode;
};

function BarField({ label, icon: Icon, select, children }: BarFieldProps) {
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
