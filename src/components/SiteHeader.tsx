"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

export function SiteHeader({
  hasProducts = false,
  hasJournal = false,
}: {
  hasProducts?: boolean;
  hasJournal?: boolean;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);

  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  const navItems = [
    { href: "/about", label: "About" },
    { href: "/services", label: "Services" },
    ...(hasProducts ? [{ href: "/products", label: "Products" }] : []),
    { href: "/music", label: "Music" },
    { href: "/pricing", label: "Pricing" },
    ...(hasJournal ? [{ href: "/blog", label: "Journal" }] : []),
  ];

  return (
    <header className="sticky top-0 z-50 pt-2.5 md:pt-3.5">
      <div className="container-site">
        <div className="flex h-16 items-center justify-between gap-6 rounded-full border border-ivory/10 bg-smoke/85 px-5 shadow-[0_16px_40px_-20px_rgba(0,0,0,0.85)] backdrop-blur-xl md:h-17 md:px-7">
          <Link
            href="/"
            id="nav-home"
            className="display flex items-center gap-3 text-[1.65rem] leading-none text-ivory transition-colors hover:text-gold-soft"
          >
            <span
              aria-hidden="true"
              className="inline-block h-2 w-2 rounded-full bg-gold shadow-[0_0_10px_rgba(212,172,99,0.75)]"
            />
            <span>Mayank Manan</span>
          </Link>

          <nav aria-label="Main" className="hidden md:block">
            <ul className="flex items-center gap-7 text-[0.95rem]">
              {navItems.map((item) => {
                const active = pathname === item.href || pathname.startsWith(item.href + "/");
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      id={`nav-${item.href.slice(1)}`}
                      aria-current={active ? "page" : undefined}
                      className={`py-2 transition-colors duration-200 hover:text-ivory ${
                        active ? "font-medium text-gold-soft" : "text-muted"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2.5">
            <Link
              href="/contact"
              id="nav-book"
              className="btn btn-gold hidden sm:inline-flex !min-h-[2.6rem] !py-2 !px-5 text-[0.94rem]"
            >
              Book a session
            </Link>
            <button
              type="button"
              id="nav-menu-toggle"
              className="md:hidden btn btn-ghost !min-h-[2.75rem] !w-[2.75rem] !p-0"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((v) => !v)}
            >
              <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
              <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
                {open ? (
                  <path d="M4 4l12 12M16 4L4 16" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                ) : (
                  <path d="M3 6h14M3 10h14M3 14h9" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {open && (
          <nav
            id="mobile-menu"
            aria-label="Mobile"
            className="mt-2 rounded-3xl border border-ivory/12 bg-smoke/95 p-5 shadow-2xl backdrop-blur-xl md:hidden"
          >
            <ul className="flex flex-col divide-y divide-line/60">
              {[...navItems, { href: "/contact", label: "Book a session" }].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="display block py-3.5 text-3xl text-ivory transition-colors hover:text-gold-soft"
                    aria-current={pathname === item.href ? "page" : undefined}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>
    </header>
  );
}
