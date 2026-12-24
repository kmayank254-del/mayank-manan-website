import Link from "next/link";
import { getPublicCms } from "@/lib/cms";
import { site } from "@/lib/site";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export async function SiteFooter() {
  const { settings, products, posts } = await getPublicCms();
  const whatsappUrl = buildWhatsAppUrl(settings.whatsappNumber);

  const exploreLinks = [
    { href: "/about", label: "About" },
    { href: "/services", label: "Services" },
    ...(products.length > 0 ? [{ href: "/products", label: "Products" }] : []),
    { href: "/music", label: "Music" },
    { href: "/pricing", label: "Pricing" },
    ...(posts.length > 0 ? [{ href: "/blog", label: "Journal" }] : []),
    { href: "/contact", label: "Contact" },
  ];

  return (
    <footer className="mt-24">
      <div className="rule" />
      <div className="container-site grid gap-12 py-16 md:grid-cols-[1.45fr_1fr_1fr]">
        <div>
          <p className="display text-4xl md:text-5xl">Have a song in your head?</p>
          <p className="mt-4 max-w-sm text-muted">
            Send a voice note, demo link or project brief to discuss production, mixing or mastering.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/contact" className="btn btn-gold" id="footer-book">
              Start your project
            </Link>
            {whatsappUrl && (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost"
                id="footer-whatsapp"
              >
                WhatsApp<span className="sr-only"> (opens in a new tab)</span>
              </a>
            )}
          </div>
        </div>

        <nav aria-label="Footer">
          <p className="meta text-gold-soft">Explore</p>
          <ul className="mt-4 space-y-2.5">
            {exploreLinks.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="transition-colors hover:text-gold-soft">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="meta text-gold-soft">Listen and follow</p>
          <ul className="mt-4 space-y-2.5">
            <li>
              <a
                href={settings.spotifyUrl || site.spotify}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-gold-soft"
              >
                Spotify<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
            <li>
              <a
                href={settings.instagramUrl || site.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-gold-soft"
              >
                Instagram {settings.instagramHandle || site.instagramHandle}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
            {settings.youtubeUrl && (
              <li>
                <a
                  href={settings.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-gold-soft"
                >
                  YouTube<span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            )}
            {settings.appleMusicUrl && (
              <li>
                <a
                  href={settings.appleMusicUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-gold-soft"
                >
                  Apple Music<span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            )}
            {settings.jiosaavnUrl && (
              <li>
                <a
                  href={settings.jiosaavnUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-gold-soft"
                >
                  JioSaavn<span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            )}
          </ul>
        </div>
      </div>

      <div className="container-site flex flex-col gap-3 border-t border-line/60 py-8 meta sm:flex-row sm:items-center sm:justify-between">
        <p>© 2026 Mayank Manan. All rights reserved.</p>
        <div className="flex flex-wrap items-center gap-5">
          <Link href="/privacy" className="transition-colors hover:text-ivory">
            Privacy Policy
          </Link>
          <Link href="/terms" className="transition-colors hover:text-ivory">
            Terms of Use
          </Link>
          <Link href="/admin" className="transition-colors hover:text-ivory" id="footer-admin">
            Studio Admin
          </Link>
        </div>
      </div>
    </footer>
  );
}
