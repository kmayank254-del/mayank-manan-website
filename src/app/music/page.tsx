import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";
import { site, songs } from "@/lib/site";

export const metadata: Metadata = {
  title: "Music",
  description: "Listen to Missing You, Sahara, Mehroom and Last Wish by Mayank Manan on Spotify.",
};

export default function MusicPage() {
  return (
    <>
      <PageIntro kicker="Music" title="Listen to my releases.">
        Written, produced and mixed by me. Press play here, or follow on Spotify to hear new songs first.
      </PageIntro>

      <section className="container-site grid gap-10 pb-16 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
        <div className="surface overflow-hidden p-2">
          <iframe
            title="Mayank Manan on Spotify"
            src={`https://open.spotify.com/embed/artist/${site.spotifyArtistId}?utm_source=generator&theme=0`}
            width="100%"
            height="520"
            loading="lazy"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            className="block rounded-xl"
          />
        </div>

        <div>
          <h2 className="display text-3xl">Songs</h2>
          <ol className="mt-6 divide-y divide-line">
            {songs.map((s, i) => (
              <li key={s.title} className="flex items-baseline gap-5 py-5">
                <span className="text-sm tabular-nums text-muted">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <p className="display text-2xl">{s.title}</p>
                  <p className="text-sm text-muted">{s.mood}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={site.spotify} target="_blank" rel="noopener noreferrer" className="btn btn-gold" id="music-spotify">
              Follow on Spotify
            </a>
            <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="btn btn-ghost" id="music-instagram">
              Instagram
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
