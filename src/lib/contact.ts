import type { SiteSettings } from "./validators";

const digits = (phone: string) => phone.replace(/\D/g, "");

/** Numbers include the country code, e.g. "+91 94560 40399". */
export const telHref = (phone: string) => `tel:+${digits(phone)}`;
export const whatsappHref = (phone: string) => `https://wa.me/${digits(phone)}`;

/** "09:00" → "9 AM", "17:30" → "5:30 PM" */
export function formatTime(time: string) {
  const [hours, minutes] = time.split(":").map(Number);
  const suffix = hours < 12 ? "AM" : "PM";
  const past = minutes ? `:${String(minutes).padStart(2, "0")}` : "";
  return `${hours % 12 || 12}${past}\u00a0${suffix}`; // no-break space
}

/** "Mon–Fri 9 AM–5 PM" */
export const formatHours = ({
  days,
  open,
  close,
}: SiteSettings["opdHours"][number]) =>
  // The word joiner stops a line break after the dash.
  `${days} ${formatTime(open)}–\u2060${formatTime(close)}`;

export const shortAddress = ({ street, city }: SiteSettings["address"]) =>
  `${street}, ${city}`;

export const fullAddress = (address: SiteSettings["address"]) =>
  `${shortAddress(address)} ${address.pincode}`;

/** ["110 Arya Nagar, Sardhana Road", "Kanker Khera, Meerut"] */
export function addressLines(address: SiteSettings["address"]) {
  const parts = shortAddress(address).split(", ");
  return [parts.slice(0, -2).join(", "), parts.slice(-2).join(", ")];
}

const placeQuery = (address: SiteSettings["address"]) =>
  encodeURIComponent(fullAddress(address));

/** Used until the hospital sends its Google Maps link (settings.mapUrl). */
export const directionsHref = (address: SiteSettings["address"]) =>
  `https://www.google.com/maps/dir/?api=1&destination=${placeQuery(address)}`;

/** Google's embed needs no API key in this form. */
export const mapEmbedSrc = (address: SiteSettings["address"]) =>
  `https://www.google.com/maps?q=${placeQuery(address)}&z=16&output=embed`;
