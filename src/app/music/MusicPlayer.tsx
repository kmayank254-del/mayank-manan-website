"use client";

import { useState } from "react";
import { formatDuration, site, trackUrl, type Track } from "@/lib/site";

/**
 * Track list + Spotify player. Choosing a track loads it in the player on this page;
 * each row also has a direct "Open in Spotify" link.
 */
export function MusicPlayer({ tracks }: { tracks: Track[] }) {
  const [current, setCurrent] = useState<Track | null>(null);
  const src = current
    ? `https://open.spotify.com/embed/track/${current.id}?utm_source=generator&theme=0`
    : `https://open.spotify.com/embed/artist/${site.spotifyArtistId}?utm_source=generator&theme=0`;

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-14">
      <div className="lg:sticky lg:top-28 lg:self-start">
        <div className="surface overflow-hidden p-2">
          <iframe
            key={src}
            title={current ? `Spotify player: ${current.title}` : "Spotify player: Mayank Manan"}
            src={src}
            width="100%"
            height={current ? 352 : 480}
            loading="lazy"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            className="block rounded-xl"
          />
        </div>
        <p className="meta mt-4" aria-live="polite">
          {current ? (
            <>
              Now loaded: <span className="text-ivory">{current.title}</span>. Press play in the player.
            </>
          ) : (
            <>Choose a song to load it here, or press play to hear my top tracks.</>
          )}
        </p>
        <p className="meta mt-2">
          Full-length playback depends on your Spotify login; without it Spotify may play a preview.
        </p>
      </div>

      <ol className="divide-y divide-line border-y border-line" aria-label="Songs">
        {tracks.map((t, i) => {
          const active = current?.id === t.id;
          return (
            <li key={t.id} className={`grid grid-cols-[2.25rem_1fr] gap-x-4 py-5 ${active ? "bg-ember/70" : ""} md:px-3`}>
              <span className="meta pt-2 tabular-nums">{String(i + 1).padStart(2, "0")}</span>
              <div className="min-w-0">
                <button
                  type="button"
                  id={`play-${t.id}`}
                  onClick={() => setCurrent(t)}
                  aria-pressed={active}
                  className="display block w-full text-left text-[1.75rem] leading-tight transition-colors hover:text-gold-soft md:text-[2rem]"
                >
                  {t.title}
                  <span className="sr-only">, load in player</span>
                </button>
                <p className="meta mt-1">
                  {t.artists.join(", ")} <span aria-hidden="true">|</span> {formatDuration(t.durationMs)}
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <button type="button" onClick={() => setCurrent(t)} className="btn btn-ghost !min-h-0 !px-4 !py-2 text-[0.95rem]">
                    {active ? "Loaded in player" : "Play here"}
                  </button>
                  <a
                    href={trackUrl(t.id)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-ghost !min-h-0 !px-4 !py-2 text-[0.95rem]"
                  >
                    Open in Spotify<span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
