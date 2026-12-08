import Link from "next/link";
import { CalendarCheck, MessageCircle, Phone } from "lucide-react";
import { cn } from "@/lib/cn";
import { telHref, whatsappHref } from "@/lib/contact";

type MobileCtaBarProps = {
  phone: string;
  /** Hidden until the hospital confirms a number. */
  whatsapp?: string | null;
  bookHref: string;
  className?: string;
};

const item =
  "flex min-h-12 flex-auto items-center justify-center gap-2 rounded-button px-2.5 text-[14.5px] font-semibold";

export function MobileCtaBar({
  phone,
  whatsapp,
  bookHref,
  className,
}: MobileCtaBarProps) {
  return (
    <nav
      aria-label="Quick contact"
      className={cn(
        "fixed inset-x-0 bottom-0 z-40 flex gap-2 border-t border-line bg-white px-3 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] shadow-float md:hidden",
        className,
      )}
    >
      <a href={telHref(phone)} className={cn(item, "bg-blue-50 text-blue-600")}>
        <Phone aria-hidden className="size-[18px]" />
        Call
      </a>
      {whatsapp && (
        <a
          href={whatsappHref(whatsapp)}
          className={cn(item, "border border-line text-navy-900")}
        >
          <MessageCircle aria-hidden className="size-[18px] text-green" />
          WhatsApp
        </a>
      )}
      <Link href={bookHref} className={cn(item, "bg-blue-500 text-white")}>
        <CalendarCheck aria-hidden className="size-[18px]" />
        Book
      </Link>
    </nav>
  );
}
