"use client";

import { useId, useState, type BaseSyntheticEvent } from "react";
import { useForm, useWatch, type Resolver } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Link from "next/link";
import { CircleCheck, Send, Star } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { controlStyles } from "@/components/ui/Input";
import { cn } from "@/lib/cn";
import { HONEYPOT_FIELD } from "@/lib/honeypot";
import { feedbackSchema } from "@/lib/validators";
import { Field, Honeypot, readHoneypot, SelectWrap } from "./fields";

type FormOutput = z.output<typeof feedbackSchema>;
type FormValues = {
  name: string;
  phone: string;
  email: string;
  department: "" | "eye" | "maternity";
  rating: number | undefined;
  message: string;
  consent: boolean;
};
type FieldName = keyof FormValues;

// An unchecked radio group reads as null: treat it as "no rating".
const formSchema = feedbackSchema.extend({
  rating: z.preprocess(
    (value) => (value === null || value === "" ? undefined : Number(value)),
    feedbackSchema.shape.rating,
  ),
});

const resolver = zodResolver(formSchema) as unknown as Resolver<
  FormValues,
  unknown,
  FormOutput
>;

const RATINGS = [1, 2, 3, 4, 5] as const;

/** Posts to /api/feedback. Feedback is for staff and never published. */
export function FeedbackForm({ className }: { className?: string }) {
  const id = useId();
  const [serverError, setServerError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  const {
    register,
    handleSubmit,
    setError,
    control,
    formState: { errors, isSubmitting },
  } = useForm<FormValues, unknown, FormOutput>({
    resolver,
    mode: "onTouched",
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      department: "",
      rating: undefined,
      message: "",
      consent: false,
    },
  });
  const rating = useWatch({ control, name: "rating" });

  const describe = (name: FieldName) => ({
    id: `${id}-${name}`,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${id}-${name}-error` : undefined,
  });

  const errorText = (name: FieldName) =>
    errors[name]?.message && (
      <p id={`${id}-${name}-error`} className="mt-1.5 text-sm text-rose-600">
        {errors[name]?.message}
      </p>
    );

  async function send(values: FormOutput, event?: BaseSyntheticEvent) {
    setServerError(null);
    try {
      const response = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          [HONEYPOT_FIELD]: readHoneypot(event),
        }),
      });
      if (response.ok) {
        setSent(true);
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
      setServerError(data.error ?? "Something went wrong on our side.");
    } catch {
      setServerError("We couldn't reach the server. Check your connection.");
    }
  }

  if (sent) {
    return (
      <div role="status" className={cn("py-6 text-center", className)}>
        <CircleCheck aria-hidden className="mx-auto size-12 text-green" />
        <h3 className="mt-3 text-h3">Thank you</h3>
        <p className="mt-2">Your feedback has been sent to our team.</p>
      </div>
    );
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit(send)}
      aria-label="Feedback"
      className={cn("relative grid gap-5 md:grid-cols-2 md:gap-x-6", className)}
    >
      <Field label="Your name" htmlFor={`${id}-name`} error={errorText("name")}>
        <input
          autoComplete="name"
          {...register("name")}
          {...describe("name")}
          className={controlStyles}
        />
      </Field>
      <Field
        label="Department"
        optional
        htmlFor={`${id}-department`}
        error={errorText("department")}
      >
        <SelectWrap>
          <select
            {...register("department")}
            {...describe("department")}
            className={cn(controlStyles, "appearance-none pr-10")}
          >
            <option value="">General</option>
            <option value="eye">Eye Care</option>
            <option value="maternity">Maternity</option>
          </select>
        </SelectWrap>
      </Field>
      <Field
        label="Mobile number"
        optional
        htmlFor={`${id}-phone`}
        error={errorText("phone")}
      >
        <input
          type="tel"
          inputMode="numeric"
          autoComplete="tel-national"
          maxLength={16}
          {...register("phone")}
          {...describe("phone")}
          className={controlStyles}
        />
      </Field>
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

      <fieldset className="md:col-span-full">
        <legend className="mb-1.5 text-sm font-medium text-navy-900">
          Your rating <span className="font-normal text-muted">(optional)</span>
        </legend>
        <div className="flex gap-1">
          {RATINGS.map((value) => (
            <label
              key={value}
              className="grid size-12 cursor-pointer place-items-center rounded-input has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-blue-500"
            >
              <input
                type="radio"
                value={value}
                {...register("rating")}
                className="sr-only"
              />
              <span className="sr-only">
                {value} {value === 1 ? "star" : "stars"}
              </span>
              <Star
                aria-hidden
                className={cn(
                  "size-7",
                  rating && value <= Number(rating)
                    ? "fill-award text-award"
                    : "text-muted",
                )}
              />
            </label>
          ))}
        </div>
        {errorText("rating")}
      </fieldset>

      <Field
        label="Message"
        htmlFor={`${id}-message`}
        error={errorText("message")}
        hint={
          <p className="mt-1.5 text-sm text-muted">
            Please don&apos;t include medical details you&apos;d rather keep
            private.
          </p>
        }
        className="md:col-span-full"
      >
        <textarea
          rows={4}
          maxLength={1000}
          {...register("message")}
          {...describe("message")}
          className={cn(controlStyles, "h-auto py-3")}
        />
      </Field>

      <div className="md:col-span-full">
        <label className="flex cursor-pointer items-start gap-3 py-1 text-[14.5px] leading-snug text-ink">
          <input
            type="checkbox"
            {...register("consent")}
            {...describe("consent")}
            className="mt-0.5 size-5 shrink-0 cursor-pointer accent-blue-500"
          />
          <span>
            I agree that the hospital may store this feedback and contact me
            about it, as set out in the{" "}
            <Link
              href="/privacy-policy"
              className="font-semibold text-blue-600 underline"
            >
              privacy policy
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
            {serverError}
          </p>
        )}
        <Button
          type="submit"
          disabled={isSubmitting}
          icon={isSubmitting ? undefined : Send}
          className="w-full md:w-auto"
        >
          {isSubmitting ? "Sending…" : "Send feedback"}
        </Button>
        <p className="mt-2.5 text-sm text-muted">
          Feedback goes to our team and isn&apos;t published on the website.
        </p>
      </div>
    </form>
  );
}
