import Link from "next/link";
import { nav, site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="mt-28">
      <div className="rule" />
      <div className="container-site grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="display text-4xl md:text-5xl">Have a song in your head?</p>
          <p className="mt-4 max-w-sm text-muted">
            Send a voice note, demo link or project brief to discuss production, mixing or mastering.
          </p>
          <Link href="/contact" className="btn btn-gold mt-8" id="footer-book">
            Start your project
          </Link>
        </div>

        <nav aria-label="Footer">
          <p className="meta">Explore</p>
          <ul className="mt-4 space-y-2.5">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-gold-soft transition-colors">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/contact" className="hover:text-gold-soft transition-colors">
                Contact
              </Link>
            </li>
          </ul>
        </nav>

        <div>
          <p className="meta">Listen and follow</p>
          <ul className="mt-4 space-y-2.5">
            <li>
              <a href={site.spotify} target="_blank" rel="noopener noreferrer" className="hover:text-gold-soft transition-colors">
                Spotify<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
            <li>
              <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-gold-soft transition-colors">
                Instagram {site.instagramHandle}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="container-site flex flex-col gap-2 pb-10 meta sm:flex-row sm:justify-between">
        <p>© 2026 Mayank Manan. All rights reserved.</p>
        <Link href="/admin" className="hover:text-ivory transition-colors" id="footer-admin">
          Studio Admin
        </Link>
      </div>
    </footer>
  );
}
