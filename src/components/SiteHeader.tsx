"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { nav } from "@/lib/site";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);

  // Close the mobile menu after navigating (state adjusted during render, no effect needed)
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  return (
    <header className="sticky top-0 z-50 bg-ink/80 backdrop-blur-md">
      <div className="container-site flex h-18 items-center justify-between gap-6 py-4">
        <Link href="/" id="nav-home" className="display text-[1.7rem] leading-none text-ivory">
          Mayank Manan
        </Link>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-8 text-[0.95rem]">
            {nav.map((item) => {
              const active = pathname === item.href || pathname.startsWith(item.href + "/");
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    id={`nav-${item.href.slice(1)}`}
                    aria-current={active ? "page" : undefined}
                    className={`transition-colors hover:text-ivory ${active ? "text-gold-soft" : "text-muted"}`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <Link href="/contact" id="nav-book" className="btn btn-gold hidden sm:inline-flex !py-2.5 !px-5">
            Book a session
          </Link>
          <button
            type="button"
            id="nav-menu-toggle"
            className="md:hidden btn btn-ghost !p-3"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
              {open ? (
                <path d="M4 4l12 12M16 4L4 16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              ) : (
                <path d="M3 6h14M3 10h14M3 14h9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label="Mobile" className="md:hidden border-t border-line bg-ink">
          <ul className="container-site flex flex-col py-4">
            {[...nav, { href: "/contact", label: "Book a session" }].map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="display block py-3 text-3xl text-ivory hover:text-gold-soft"
                  aria-current={pathname === item.href ? "page" : undefined}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
      <div className="rule" />
    </header>
  );
}
