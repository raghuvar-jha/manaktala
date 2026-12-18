import Link from "next/link";
import { NabhBadge } from "@/components/hero/NabhBadge";
import { formatHours, fullAddress, telHref } from "@/lib/contact";
import { footerNav } from "@/lib/nav";
import { getSettings } from "@/lib/queries";
import { SITE_NAME } from "@/lib/site";
import { FooterSection } from "./FooterSection";
import { Logo } from "./Logo";

const linkStyles =
  "flex min-h-12 items-center transition-colors hover:text-white lg:min-h-8";

export async function Footer() {
  const settings = await getSettings();
  return (
    <footer className="bg-navy-900 text-[14.5px] text-white/75 [--focus-ring:var(--color-white)]">
      <div className="container-page grid py-12 md:grid-cols-[1fr_1fr_1fr_1.4fr] md:gap-x-6 md:gap-y-10 lg:grid-cols-[1.45fr_1fr_1fr_1fr_minmax(188px,1.1fr)] lg:gap-x-8 lg:pt-[72px] lg:pb-16">
        <div className="mb-6 md:col-span-4 md:mb-0 lg:col-span-1">
          <Logo onDark className="w-fit" />
          <p className="mt-4 max-w-[280px]">
            Family-run eye and maternity hospital in Meerut, caring for patients
            since 2000.
          </p>
          <NabhBadge className="mt-5" />
        </div>

        {footerNav.map(({ label, links }) => (
          <FooterSection key={label} title={label}>
            <ul>
              {links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={linkStyles}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </FooterSection>
        ))}

        <FooterSection title="Contact" defaultOpen>
          <address className="py-1 not-italic">
            {fullAddress(settings.address)}
          </address>
          <a href={telHref(settings.phone)} className={linkStyles}>
            {settings.phone}
          </a>
          {settings.email && (
            <a
              href={`mailto:${settings.email}`}
              className={`${linkStyles} wrap-anywhere`}
            >
              {settings.email}
            </a>
          )}
          <ul className="pt-1">
            {settings.opdHours.map((hours) => (
              <li key={hours.days}>{formatHours(hours)}</li>
            ))}
          </ul>
        </FooterSection>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-1 py-4 text-[13.5px] md:flex-row md:items-center md:justify-between">
          <p>© {SITE_NAME}. All rights reserved.</p>
          <ul className="flex gap-6">
            <li>
              <Link href="/privacy-policy" className={linkStyles}>
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/disclaimer" className={linkStyles}>
                Disclaimer
              </Link>
            </li>
          </ul>
        </div>
        {/* Space for the fixed MobileCtaBar */}
        <div
          aria-hidden
          className="h-[calc(4.0625rem+env(safe-area-inset-bottom))] md:hidden"
        />
      </div>
    </footer>
  );
}
