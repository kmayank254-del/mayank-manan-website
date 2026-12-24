import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/PageIntro";
import { getPublicCms } from "@/lib/cms";
import { formatDate, tracks, tracksVerifiedOn } from "@/lib/site";
import { MusicPlayer } from "./MusicPlayer";

export const metadata: Metadata = {
  title: "Music",
  description: "Listen to Mayank Manan's verified releases on Spotify, including Missing You, ISHQ, Sajnaa Ve, Mehroom and Lofi sessions.",
};

export default async function MusicPage() {
  const { settings } = await getPublicCms();

  return (
    <>
      <PageIntro kicker="Discography" title="Original singles & lofi sessions.">
        Pick any release sleeve to audition it in the studio deck below, or open it on your preferred streaming app.
      </PageIntro>

      <section className="container-site pb-16">
        <MusicPlayer tracks={tracks} />

        <div className="console-deck mt-14 flex flex-col justify-between gap-6 p-7 sm:p-9 md:flex-row md:items-center">
          <div>
            <p className="text-[0.92rem] font-medium text-gold-soft">Streaming &amp; Releases</p>
            <h2 className="display mt-1 text-3xl text-ivory">Follow for upcoming Hindi singles &amp; lofi reworks</h2>
            <p className="meta mt-2">
              Catalogue verified against Spotify top tracks as of {formatDate(tracksVerifiedOn)}.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={settings.spotifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-gold"
              id="music-spotify"
            >
              Follow on Spotify<span className="sr-only"> (opens in a new tab)</span>
            </a>
            {settings.youtubeUrl && (
              <a
                href={settings.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost"
                id="music-youtube"
              >
                YouTube<span className="sr-only"> (opens in a new tab)</span>
              </a>
            )}
            {settings.appleMusicUrl && (
              <a
                href={settings.appleMusicUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost"
                id="music-apple"
              >
                Apple Music<span className="sr-only"> (opens in a new tab)</span>
              </a>
            )}
            {settings.jiosaavnUrl && (
              <a
                href={settings.jiosaavnUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost"
                id="music-jiosaavn"
              >
                JioSaavn<span className="sr-only"> (opens in a new tab)</span>
              </a>
            )}
            <a
              href={settings.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost"
              id="music-instagram"
            >
              Instagram {settings.instagramHandle}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
          <p className="meta">Want a similar vocal warmth or lofi atmosphere for your own release?</p>
          <Link href="/contact" className="link-quiet">
            Book a production or mixing session →
          </Link>
        </div>
      </section>
    </>
  );
}
