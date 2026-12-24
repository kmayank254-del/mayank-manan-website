"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { CoverThumb } from "@/components/CoverThumb";
import { Waveform } from "@/components/Waveform";
import { formatDuration, site, trackUrl, type Track } from "@/lib/site";

type FilterKind = "all" | "original" | "lofi";

export function HomeShowcase({
  heroRole,
  heroIntro,
  spotifyUrl,
  instagramHandle,
  instagramUrl,
  youtubeUrl,
  appleMusicUrl,
  jiosaavnUrl,
  tracks,
  hasProducts,
}: {
  heroRole: string;
  heroIntro: string;
  spotifyUrl: string;
  instagramHandle: string;
  instagramUrl: string;
  youtubeUrl?: string;
  appleMusicUrl?: string;
  jiosaavnUrl?: string;
  tracks: Track[];
  hasProducts: boolean;
}) {
  // Default to "Missing You" (original collaboration) or first track
  const initialTrack = tracks.find((t) => t.id === "7fA3IRGXUBYartxraXgFxE") ?? tracks[0];
  const [activeTrack, setActiveTrack] = useState<Track>(initialTrack);
  const [filter, setFilter] = useState<FilterKind>("all");
  const [portraitFailed, setPortraitFailed] = useState(false);
  const consoleRef = useRef<HTMLDivElement | null>(null);

  const quickPicks = [
    tracks.find((t) => t.id === "7fA3IRGXUBYartxraXgFxE"), // Missing You
    tracks.find((t) => t.id === "1arSni2LyqUTpsqsu9eBwe"), // Jhol - Lofi
    tracks.find((t) => t.id === "6lrdE84SCxW7CiMkWeHYd2"), // ISHQ
    tracks.find((t) => t.id === "4ZoWKAa5KJZRQJXzF9oHFR"), // Sajnaa Ve
  ].filter((t): t is Track => Boolean(t));

  const originalsCount = tracks.filter((t) => t.category === "original").length;
  const lofiCount = tracks.filter((t) => t.category === "lofi").length;
  const filteredTracks =
    filter === "all" ? tracks : tracks.filter((t) => t.category === filter);

  function selectTrack(t: Track, scrollConsoleOnMobile = false) {
    setActiveTrack(t);
    if (scrollConsoleOnMobile && typeof window !== "undefined" && window.innerWidth < 1024) {
      consoleRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }

  return (
    <>
      {/* HERO: ASYMMETRIC STUDIO MASTERING SUITE */}
      <section className="relative overflow-hidden pt-10 pb-8 md:pt-16 md:pb-14">
        {/* Track-reactive ambient stage aura diffused from the active release cover */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          {activeTrack.coverUrl && (
            <img
              src={activeTrack.coverUrl}
              alt=""
              decoding="async"
              className="absolute -top-16 right-[-8%] h-[520px] w-[560px] rounded-full object-cover opacity-20 blur-[110px] saturate-150 transition-opacity duration-500 md:opacity-30"
            />
          )}
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(880px 520px at 76% 24%, rgb(214 174 100 / 0.16), transparent 65%), radial-gradient(740px 440px at 14% 20%, rgb(184 124 52 / 0.12), transparent 64%)",
            }}
          />
        </div>

        <div className="container-site grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,1.18fr)_minmax(0,0.88fr)] lg:gap-14">
          {/* Left: Artist Identity & Editorial Statement */}
          <div className="min-w-0">
            <div className="rise-in flex items-center gap-3.5" style={{ animationDelay: "0.06s" }}>
              {!portraitFailed ? (
                <img
                  src={site.artistImage}
                  alt="Mayank Manan"
                  width={48}
                  height={48}
                  fetchPriority="high"
                  decoding="async"
                  onError={() => setPortraitFailed(true)}
                  className="h-12 w-12 rounded-full border border-gold/40 object-cover shadow-[0_0_24px_-4px_rgba(212,172,99,0.4)]"
                />
              ) : (
                <span
                  aria-hidden="true"
                  className="display grid h-12 w-12 place-items-center rounded-full border border-gold/40 bg-ember text-lg text-gold-soft"
                >
                  MM
                </span>
              )}
              <div>
                <p className="text-[1rem] font-medium text-gold-soft">{heroRole}</p>
                <p className="text-[0.88rem] text-muted">Original Hindi singles &amp; Lofi productions</p>
              </div>
            </div>

            <h1 className="h-hero rise-in mt-6" style={{ animationDelay: "0.14s" }}>
              Mayank <span className="italic font-normal text-gold-soft">Manan</span>
            </h1>

            <p className="lede rise-in mt-7" style={{ animationDelay: "0.24s" }}>
              {heroIntro}
            </p>

            <div className="rise-in mt-9 flex flex-wrap items-center gap-3" style={{ animationDelay: "0.34s" }}>
              <Link href="/contact" className="btn btn-gold" id="hero-book">
                <span>Start a project</span>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M7 17L17 7M17 7H8M17 7V16"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Link>
              <Link href="/music" className="btn btn-ghost" id="hero-listen">
                Full music catalogue
              </Link>
              {hasProducts && (
                <Link href="/products" className="btn btn-ghost" id="hero-products">
                  Studio products
                </Link>
              )}
            </div>

            <div
              className="rise-in mt-10 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-line/80 pt-6 text-[0.95rem] text-muted"
              style={{ animationDelay: "0.42s" }}
            >
              <a
                href={spotifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 transition-colors hover:text-gold-soft"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="text-gold" aria-hidden="true">
                  <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm4.58 14.42a.62.62 0 0 1-.86.2c-2.35-1.44-5.31-1.76-8.8-.96a.62.62 0 0 1-.28-1.22c3.82-.87 7.1-.5 9.73 1.11.3.18.39.57.21.87Zm1.22-2.72a.78.78 0 0 1-1.07.26c-2.69-1.65-6.79-2.13-9.97-1.17a.78.78 0 1 1-.45-1.5c3.64-1.1 8.16-.57 11.24 1.33.36.23.48.71.25 1.08Zm.11-2.83C14.69 8.95 9.37 8.78 6.3 9.71a.94.94 0 1 1-.55-1.8c3.53-1.07 9.41-.86 13.12 1.34a.94.94 0 0 1-.96 1.62Z" />
                </svg>
                <span>Spotify</span>
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
              <a
                href={instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 transition-colors hover:text-gold-soft"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="text-gold" aria-hidden="true">
                  <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.8" />
                  <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
                </svg>
                <span>Instagram {instagramHandle}</span>
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
              {youtubeUrl && (
                <a
                  href={youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 transition-colors hover:text-gold-soft"
                >
                  <span>YouTube ↗</span>
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              )}
              {appleMusicUrl && (
                <a
                  href={appleMusicUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 transition-colors hover:text-gold-soft"
                >
                  <span>Apple Music ↗</span>
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              )}
              {jiosaavnUrl && (
                <a
                  href={jiosaavnUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 transition-colors hover:text-gold-soft"
                >
                  <span>JioSaavn ↗</span>
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              )}
            </div>
          </div>

          {/* Right: Hardware Studio Listening Console */}
          <div
            ref={consoleRef}
            id="home-console"
            className="console-deck rise-in min-w-0 p-5 sm:p-6"
            style={{ animationDelay: "0.28s" }}
          >
            <div className="flex items-center justify-between gap-3 border-b border-ivory/10 pb-4">
              <div className="flex items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className="inline-block h-2.5 w-2.5 rounded-full bg-gold shadow-[0_0_12px_rgba(212,172,99,0.9)]"
                />
                <span className="text-[0.9rem] font-semibold text-gold-soft">Studio Listening Deck</span>
              </div>
              <a
                href={trackUrl(activeTrack.id)}
                target="_blank"
                rel="noopener noreferrer"
                className="link-quiet text-[0.88rem]"
              >
                Open in Spotify<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>

            <div className="mt-4 flex items-center gap-4" aria-live="polite">
              <CoverThumb src={activeTrack.coverUrl} title={activeTrack.title} size={64} priority />
              <div className="min-w-0 flex-1">
                <p className="display truncate text-[1.75rem] leading-tight text-ivory">
                  {activeTrack.title}
                </p>
                <p className="meta mt-0.5 truncate">
                  {activeTrack.artists.join(", ")} · {formatDuration(activeTrack.durationMs)}
                </p>
              </div>
            </div>

            <div className="mt-4 overflow-hidden rounded-xl border border-ivory/10 bg-ink">
              <iframe
                key={activeTrack.id}
                title={`Spotify player: ${activeTrack.title}`}
                src={`https://open.spotify.com/embed/track/${activeTrack.id}?utm_source=generator&theme=0`}
                width="100%"
                height="152"
                loading="lazy"
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                className="block border-0"
              />
            </div>

            {quickPicks.length > 1 && (
              <div className="mt-4">
                <p className="text-[0.84rem] text-muted">Quick audition:</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {quickPicks.map((t) => {
                    const selected = t.id === activeTrack.id;
                    return (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => selectTrack(t)}
                        aria-pressed={selected}
                        className={`min-h-11 cursor-pointer rounded-full border px-3.5 py-1.5 text-[0.88rem] font-medium transition-colors duration-200 ${
                          selected
                            ? "border-gold bg-gold text-ink"
                            : "border-ivory/14 bg-ivory/[0.04] text-ivory hover:border-gold/50 hover:text-gold-soft"
                        }`}
                      >
                        {t.title}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Signature Dual-Trace Gold Waveform */}
        <div className="container-site mt-10 md:mt-14">
          <Waveform className="h-20 w-full md:h-26" />
        </div>
      </section>

      {/* DISCOGRAPHY SHOWCASE — WALNUT VELVET ACOUSTIC STAGE BAND */}
      <section className="stage-band section" aria-labelledby="discography-heading">
        <div className="container-site">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-[0.95rem] font-medium text-gold-soft">Selected Catalogue</p>
              <h2 id="discography-heading" className="h-section mt-2">
                Verified releases on <span className="italic font-normal text-gold-soft">Spotify</span>
              </h2>
              <p className="meta mt-3 max-w-xl">
                Click any record sleeve to load it directly into the studio listening deck above, or open it on Spotify.
              </p>
            </div>

            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter releases">
              {(
                [
                  ["all", `All releases (${tracks.length})`],
                  ["original", `Originals (${originalsCount})`],
                  ["lofi", `Lofi sessions (${lofiCount})`],
                ] as const
              ).map(([key, label]) => {
                const active = filter === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setFilter(key)}
                    aria-pressed={active}
                    className={`min-h-11 cursor-pointer rounded-full border px-4 py-2 text-[0.92rem] font-semibold transition-colors duration-200 ${
                      active
                        ? "border-gold bg-gold text-ink"
                        : "border-ivory/12 bg-ivory/[0.04] text-ivory hover:border-gold/40"
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </div>

          <ol className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
            {filteredTracks.map((t, idx) => {
              const isLoaded = t.id === activeTrack.id;
              return (
                <li
                  key={t.id}
                  className={`plinth flex min-w-0 flex-col justify-between gap-3.5 p-4 sm:flex-row sm:items-center sm:gap-4 sm:p-5 ${
                    isLoaded ? "plinth-active" : ""
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => selectTrack(t, true)}
                    aria-pressed={isLoaded}
                    className="group flex min-w-0 flex-1 cursor-pointer items-center gap-3.5 text-left sm:gap-4"
                  >
                    <span className="meta hidden w-6 shrink-0 tabular-nums sm:inline-block">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <CoverThumb src={t.coverUrl} title={t.title} size={56} />
                    <span className="min-w-0 flex-1">
                      <span className="display block truncate text-[1.55rem] leading-tight text-ivory transition-colors group-hover:text-gold-soft sm:text-[1.75rem]">
                        {t.title}
                      </span>
                      <span className="meta mt-0.5 block truncate">
                        {t.artists.join(", ")} · {formatDuration(t.durationMs)}
                      </span>
                    </span>
                  </button>

                  <div className="flex shrink-0 items-center justify-end gap-2 border-t border-ivory/8 pt-3 sm:border-t-0 sm:pt-0">
                    <button
                      type="button"
                      onClick={() => selectTrack(t, true)}
                      aria-label={isLoaded ? `${t.title} loaded in deck` : `Play ${t.title} in deck`}
                      className={`inline-flex min-h-11 flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full border px-4 py-2 text-[0.86rem] font-semibold transition-colors duration-200 sm:flex-initial ${
                        isLoaded
                          ? "border-gold bg-gold text-ink"
                          : "border-ivory/15 bg-ivory/[0.05] text-ivory hover:border-gold/50 hover:text-gold-soft"
                      }`}
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <path d="M7 5.5v13l11-6.5-11-6.5Z" />
                      </svg>
                      <span>{isLoaded ? "Loaded" : "Play"}</span>
                    </button>

                    <a
                      href={trackUrl(t.id)}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${t.title} on Spotify (opens in a new tab)`}
                      className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-ivory/12 bg-ivory/[0.03] text-muted transition-colors duration-200 hover:border-gold/40 hover:text-gold-soft"
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <path
                          d="M7 17L17 7M17 7H8M17 7V16"
                          stroke="currentColor"
                          strokeWidth="1.9"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </a>
                  </div>
                </li>
              );
            })}
          </ol>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
            <p className="meta">Full-length playback uses your Spotify session; previews play automatically without sign-in.</p>
            <Link href="/music" className="link-quiet text-[0.98rem]" id="home-all-music">
              Open dedicated music player
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
