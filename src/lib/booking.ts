// Booking rules, kept free of Zod so the home page doesn't have to load it.

/** Today in Meerut as YYYY-MM-DD, wherever the server runs. */
export const todayInIndia = () =>
  new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(
    new Date(), // explicit, so tests can mock the clock
  );

export const BOOKING_WINDOW_DAYS = 60;

const DAY_MS = 24 * 60 * 60 * 1000;
const toUtc = (date: string) => new Date(`${date}T00:00:00Z`);

/** addDays("2026-12-08", 2) → "2026-12-10" */
export const addDays = (date: string, days: number) =>
  new Date(toUtc(date).getTime() + days * DAY_MS).toISOString().slice(0, 10);

export const isSunday = (date: string) => toUtc(date).getUTCDay() === 0;

/** Mon–Sat, from today up to 60 days ahead. */
export function isBookableDate(date: string, today = todayInIndia()) {
  // ISO dates sort alphabetically.
  return (
    !isSunday(date) &&
    date >= today &&
    date <= addDays(today, BOOKING_WINDOW_DAYS)
  );
}

/** "+91 98765 43210", "098765 43210" and "98765-43210" → "9876543210" */
export const normalizePhone = (phone: string) =>
  phone.replace(/[\s()-]/g, "").replace(/^(?:\+?91|0)(?=\d{10}$)/, "");

export const PHONE_REGEX = /^[6-9]\d{9}$/;
export const PHONE_ERROR = "Enter a 10-digit Indian mobile number";

export const SUNDAY_ERROR =
  "We're closed on Sundays. Please pick Monday to Saturday.";

/** "9876543210" → "98xxxxxx10", for the success message. */
export const maskPhone = (phone: string) => {
  const number = normalizePhone(phone);
  return number.length < 6
    ? number
    : `${number.slice(0, 2)}${"x".repeat(number.length - 4)}${number.slice(-2)}`;
};
