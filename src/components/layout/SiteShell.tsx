import { BookingSheet } from "@/components/forms/BookingSheet";
import { AnalyticsClicks } from "@/components/layout/AnalyticsClicks";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { MobileCtaBar } from "@/components/layout/MobileCtaBar";
import { SkipLink } from "@/components/layout/SkipLink";
import { TopBar } from "@/components/layout/TopBar";
import { getBookingOptions, getSettings } from "@/lib/queries";

import type { ReactNode } from "react";

/** Header, footer and the booking sheet: the frame of every public page. */
export async function SiteShell({ children }: { children: ReactNode }) {
  const [settings, bookingOptions] = await Promise.all([
    getSettings(),
    getBookingOptions(),
  ]);
  return (
    <div className="flex min-h-dvh flex-col">
      <SkipLink />
      <TopBar />
      <Header />
      <main id="main" tabIndex={-1} className="flex-1 outline-none">
        {children}
      </main>
      <Footer />
      <MobileCtaBar
        phone={settings.phone}
        whatsapp={settings.whatsapp}
        bookHref="/book-appointment"
      />
      <BookingSheet
        options={bookingOptions}
        contact={{
          phone: settings.phone,
          whatsapp: settings.whatsapp,
          opdHours: settings.opdHours,
        }}
      />
      <AnalyticsClicks />
    </div>
  );
}
