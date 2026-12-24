import type { Metadata } from "next";
import { Suspense } from "react";
import "@fontsource-variable/cormorant";
import "@fontsource-variable/cormorant/wght-italic.css";
import "@fontsource-variable/hanken-grotesk";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { StudioBackdrop } from "@/components/StudioBackdrop";
import { site } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Mayank Manan | Music producer and artist",
    template: "%s | Mayank Manan",
  },
  description:
    "Mayank Manan is a music producer and artist releasing Hindi songs and lofi versions, and offering production, mixing and mastering.",
  openGraph: {
    type: "website",
    siteName: "Mayank Manan",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full">
      <body className="relative isolate min-h-full flex flex-col">
        <StudioBackdrop />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] btn btn-gold"
        >
          Skip to content
        </a>
        <Suspense fallback={<div className="h-18 border-b border-line bg-ink/80" aria-hidden="true" />}>
          <SiteHeader />
        </Suspense>
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
