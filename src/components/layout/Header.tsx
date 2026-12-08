import { Suspense } from "react";
import { CalendarCheck, Phone } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { telHref } from "@/lib/contact";
import { getSettings } from "@/lib/queries";
import { ActiveDesktopNav, DesktopNav } from "./DesktopNav";
import { HeaderShell } from "./HeaderShell";
import { Logo } from "./Logo";
import { ActiveMobileNav, MobileNav } from "./MobileNav";

export async function Header() {
  const { phone } = await getSettings();
  return (
    <HeaderShell>
      <div className="container-page flex h-[63px] items-center justify-between gap-4 lg:h-[83px]">
        <Logo />
        <div className="flex items-center gap-2 lg:gap-6">
          <Suspense fallback={<DesktopNav pathname={null} />}>
            <ActiveDesktopNav />
          </Suspense>

          <a
            href={telHref(phone)}
            className="group hidden items-center gap-2.5 xl:flex"
          >
            <span
              aria-hidden
              className="grid size-[42px] place-items-center rounded-full bg-blue-50 text-blue-500"
            >
              <Phone className="size-5" />
            </span>
            <span className="leading-tight whitespace-nowrap">
              <span className="block text-xs text-muted">
                Call for appointment
              </span>
              <span className="block font-heading text-[15.5px] font-bold text-navy-900 transition-colors group-hover:text-blue-500">
                {phone}
              </span>
            </span>
          </a>
          <Button
            href="/book-appointment"
            icon={CalendarCheck}
            className="hidden md:inline-flex"
          >
            Book Appointment
          </Button>

          <a
            href={telHref(phone)}
            aria-label={`Call ${phone}`}
            className="grid size-12 place-items-center rounded-button bg-blue-50 text-blue-600 lg:hidden"
          >
            <Phone aria-hidden className="size-[22px]" />
          </a>
          <Suspense fallback={<MobileNav phone={phone} pathname={null} />}>
            <ActiveMobileNav phone={phone} />
          </Suspense>
        </div>
      </div>
    </HeaderShell>
  );
}
