import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { cn } from "@/lib/cn";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import "./globals.css";

// Both are variable fonts, so one file covers every weight.
const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jakarta",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SITE_NAME, template: `%s | ${SITE_NAME}` },
  // Pages without their own openGraph use this with their title and description.
  openGraph: { type: "website", siteName: SITE_NAME, locale: "en_IN" },
  twitter: { card: "summary_large_image" },
};

// "cover" makes the safe-area insets available to the MobileCtaBar.
export const viewport: Viewport = {
  viewportFit: "cover",
  themeColor: "#1D6FE0",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={cn(inter.variable, jakarta.variable)}>
      <body>{children}</body>
    </html>
  );
}
