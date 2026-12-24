"use client";

import { useRef, useState } from "react";
import { CoverThumb } from "@/components/CoverThumb";
import { formatDuration, site, trackUrl, type Track } from "@/lib/site";

type FilterKind = "all" | "original" | "lofi";

export function MusicPlayer({ tracks }: { tracks: Track[] }) {
  const [current, setCurrent] = useState<Track | null>(tracks[0] ?? null);
  const [filter, setFilter] = useState<FilterKind>("all");
  const deckRef = useRef<HTMLDivElement | null>(null);

  const originalsCount = tracks.filter((t) => t.category === "original").length;
  const lofiCount = tracks.filter((t) => t.category === "lofi").length;
  const visibleTracks = filter === "all" ? tracks : tracks.filter((t) => t.category === filter);

  const src = current
    ? `https://open.spotify.com/embed/track/${current.id}?utm_source=generator&theme=0`
    : `https://open.spotify.com/embed/artist/${site.spotifyArtistId}?utm_source=generator&theme=0`;

  function selectTrack(t: Track) {
    setCurrent(t);
    if (typeof window !== "undefined" && window.innerWidth < 1024) {
      deckRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }

  return (
    <div>
      {/* Filter pills */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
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

        <button
          type="button"
          onClick={() => setCurrent(null)}
          className="link-quiet text-[0.92rem]"
        >
          Load full Spotify artist playlist
        </button>
      </div>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.25fr)] lg:gap-12">
        {/* Sticky Studio Listening Deck */}
        <div ref={deckRef} className="min-w-0 lg:sticky lg:top-26 lg:self-start">
          <div className="console-deck relative overflow-hidden p-5 sm:p-6">
            {current?.coverUrl && (
              <img
                src={current.coverUrl}
                alt=""
                aria-hidden="true"
                decoding="async"
                className="pointer-events-none absolute -top-16 -right-12 -z-10 h-64 w-64 rounded-full object-cover opacity-25 blur-3xl saturate-150"
              />
            )}

            <div className="flex items-center justify-between gap-3 border-b border-ivory/10 pb-4">
              <div className="flex items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className="inline-block h-2.5 w-2.5 rounded-full bg-gold shadow-[0_0_12px_rgba(212,172,99,0.9)]"
                />
                <span className="text-[0.9rem] font-semibold text-gold-soft">Studio Listening Deck</span>
              </div>
              <a
                href={current ? trackUrl(current.id) : site.spotify}
                target="_blank"
                rel="noopener noreferrer"
                className="link-quiet text-[0.88rem]"
              >
                Open in Spotify<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>

            {current && (
              <div className="mt-4 flex items-center gap-4" aria-live="polite">
                <CoverThumb src={current.coverUrl} title={current.title} size={64} priority />
                <div className="min-w-0 flex-1">
                  <p className="display truncate text-[1.8rem] leading-tight text-ivory">{current.title}</p>
                  <p className="meta mt-0.5 truncate">
                    {current.artists.join(", ")} · {formatDuration(current.durationMs)}
                  </p>
                </div>
              </div>
            )}

            <div className="mt-4 overflow-hidden rounded-xl border border-ivory/10 bg-ink">
              <iframe
                key={src}
                title={current ? `Spotify player: ${current.title}` : "Spotify player: Mayank Manan"}
                src={src}
                width="100%"
                height={current ? 352 : 460}
                loading="lazy"
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                className="block border-0"
              />
            </div>

            <p className="meta mt-4">
              Full-length playback uses your Spotify session; previews play automatically without sign-in.
            </p>
          </div>
        </div>

        {/* Verified Discography Plinth List */}
        <ol className="grid grid-cols-1 gap-3.5" aria-label="Songs">
          {visibleTracks.map((t, i) => {
            const active = current?.id === t.id;
            return (
              <li
                key={t.id}
                className={`plinth flex min-w-0 flex-col justify-between gap-4 p-4 sm:flex-row sm:items-center sm:p-5 ${
                  active ? "plinth-active" : ""
                }`}
              >
                <button
                  type="button"
                  id={`play-${t.id}`}
                  onClick={() => selectTrack(t)}
                  aria-pressed={active}
                  className="group flex min-w-0 flex-1 cursor-pointer items-center gap-4 text-left"
                >
                  <span className="meta hidden w-6 shrink-0 tabular-nums sm:inline-block">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <CoverThumb src={t.coverUrl} title={t.title} size={60} />
                  <span className="min-w-0 flex-1">
                    <span className="inline-block rounded-full border border-gold/25 bg-gold/10 px-2.5 py-0.5 text-[0.74rem] font-medium text-gold-soft">
                      {t.category === "original" ? "Original Single" : "Lofi Session"}
                    </span>
                    <span className="display mt-1 block truncate text-[1.65rem] leading-tight text-ivory transition-colors group-hover:text-gold-soft sm:text-[1.85rem]">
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
                    onClick={() => selectTrack(t)}
                    className={`inline-flex min-h-11 flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full border px-4 py-2 text-[0.88rem] font-semibold transition-colors sm:flex-initial ${
                      active
                        ? "border-gold bg-gold text-ink"
                        : "border-ivory/15 bg-ivory/[0.05] text-ivory hover:border-gold/50 hover:text-gold-soft"
                    }`}
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M7 5.5v13l11-6.5-11-6.5Z" />
                    </svg>
                    <span>{active ? "Loaded" : "Play here"}</span>
                  </button>

                  <a
                    href={trackUrl(t.id)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${t.title} on Spotify (opens in a new tab)`}
                    className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full border border-ivory/12 bg-ivory/[0.03] px-3.5 py-2 text-[0.86rem] text-muted transition-colors hover:border-gold/40 hover:text-gold-soft"
                  >
                    <span>Spotify</span>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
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
      </div>
    </div>
  );
}
