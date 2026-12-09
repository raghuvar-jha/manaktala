import Link from "next/link";
import {
  ArrowRight,
  Baby,
  CalendarCheck,
  Eye,
  Home,
  MapPin,
  Users,
} from "lucide-react";

const links = [
  { label: "Home", href: "/", icon: Home },
  { label: "Eye Care", href: "/eye-care", icon: Eye },
  { label: "Maternity", href: "/maternity", icon: Baby },
  { label: "Our Doctors", href: "/doctors", icon: Users },
  { label: "Book Appointment", href: "/book-appointment", icon: CalendarCheck },
  { label: "Contact", href: "/contact", icon: MapPin },
];

export function NotFoundContent() {
  return (
    <div className="container-page section-y">
      <div className="mx-auto max-w-[640px] text-center">
        <p className="text-label text-blue-600 uppercase">Error 404</p>
        <h1 className="mt-3 text-display">Page not found</h1>
        <p className="mt-4 text-ink/85">
          This page may have moved when our website was updated. Try one of
          these instead.
        </p>
      </div>
      <ul className="mx-auto mt-10 grid max-w-[640px] gap-3 sm:grid-cols-2">
        {links.map(({ label, href, icon: Icon }) => (
          <li key={href}>
            <Link
              href={href}
              className="flex min-h-14 items-center gap-3 rounded-tile border border-line bg-white px-4 font-semibold text-navy-900 transition-colors hover:border-blue-500"
            >
              <Icon aria-hidden className="size-5 text-blue-500" />
              <span className="flex-1">{label}</span>
              <ArrowRight aria-hidden className="size-4 text-muted" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
