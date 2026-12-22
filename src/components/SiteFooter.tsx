import Link from "next/link";
import { nav, site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="mt-32">
      <div className="rule" />
      <div className="container-site grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="display text-4xl md:text-5xl">Have a song in your head?</p>
          <p className="mt-4 max-w-sm text-muted">
            Send a voice note or a rough demo. You will hear back within two working days.
          </p>
          <Link href="/contact" className="btn btn-gold mt-8" id="footer-book">
            Start your project
          </Link>
        </div>

        <nav aria-label="Footer">
          <p className="text-sm text-muted">Explore</p>
          <ul className="mt-4 space-y-2">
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
          <p className="text-sm text-muted">Listen and follow</p>
          <ul className="mt-4 space-y-2">
            <li>
              <a href={site.spotify} target="_blank" rel="noopener noreferrer" className="hover:text-gold-soft transition-colors">
                Spotify
              </a>
            </li>
            <li>
              <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-gold-soft transition-colors">
                Instagram
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="container-site flex flex-col gap-2 pb-10 text-sm text-muted sm:flex-row sm:justify-between">
        <p>© 2026 Mayank Manan. All rights reserved.</p>
        <p>Made in {site.city}</p>
      </div>
    </footer>
  );
}
