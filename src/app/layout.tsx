import type { Metadata } from "next";
import Script from "next/script";
import { Suspense } from "react";
import "@fontsource-variable/cormorant";
import "@fontsource-variable/cormorant/wght-italic.css";
import "@fontsource-variable/hanken-grotesk";
import { SiteHeaderShell } from "@/components/SiteHeaderShell";
import { SiteFooter } from "@/components/SiteFooter";
import { StudioBackdrop } from "@/components/StudioBackdrop";
import { site, trackUrl, tracks } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Mayank Manan | Music producer and artist",
    template: "%s | Mayank Manan",
  },
  description:
    "Mayank Manan is a music producer and artist releasing Hindi songs and lofi versions, and offering custom music production, mixing and mastering.",
  openGraph: {
    type: "website",
    siteName: "Mayank Manan",
    title: "Mayank Manan | Music Producer & Artist",
    description:
      "Listen to verified Hindi singles & lofi sessions, and book custom music production, mixing and mastering with Mayank Manan.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mayank Manan | Music Producer & Artist",
    description:
      "Original Hindi singles, lofi productions, and custom mixing & mastering by Mayank Manan.",
  },
};

const artistJsonLd = {
  "@context": "https://schema.org",
  "@type": ["Person", "MusicGroup"],
  name: site.name,
  url: site.url,
  image: site.artistImage,
  jobTitle: "Music Producer and Artist",
  genre: ["Hindi Pop", "Indian Indie", "Lo-Fi"],
  sameAs: [site.spotify, site.instagram],
  track: tracks.slice(0, 6).map((t) => ({
    "@type": "MusicRecording",
    name: t.title,
    url: trackUrl(t.id),
    byArtist: t.artists.map((name) => ({ "@type": "Person", name })),
  })),
};

const gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full">
      <body className="relative isolate min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(artistJsonLd) }}
        />
        {gaId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} window.gtag = gtag; gtag('js', new Date()); gtag('config', '${gaId}');`}
            </Script>
          </>
        )}
        <StudioBackdrop />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] btn btn-gold"
        >
          Skip to content
        </a>
        <Suspense fallback={<div className="h-18 border-b border-line bg-ink/80" aria-hidden="true" />}>
          <SiteHeaderShell />
        </Suspense>
        <main id="main" className="flex-1">
          {children}
        </main>
        <Suspense fallback={<div className="mt-24 h-48 border-t border-line/60" aria-hidden="true" />}>
          <SiteFooter />
        </Suspense>
      </body>
    </html>
  );
}
