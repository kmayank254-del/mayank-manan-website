import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";
import { formatDate, site, tracks, tracksVerifiedOn } from "@/lib/site";
import { MusicPlayer } from "./MusicPlayer";

export const metadata: Metadata = {
  title: "Music",
  description: "Listen to Mayank Manan's top tracks on Spotify, including Missing You, ISHQ, Sajnaa Ve and Mehroom.",
};

export default function MusicPage() {
  return (
    <>
      <PageIntro kicker="Music" title="Listen to my songs.">
        Pick a song to play it here, or open it in Spotify and follow for new releases.
      </PageIntro>

      <section className="container-site pb-10">
        <MusicPlayer tracks={tracks} />
        <div className="mt-12 flex flex-wrap items-center gap-3">
          <a href={site.spotify} target="_blank" rel="noopener noreferrer" className="btn btn-gold" id="music-spotify">
            Follow on Spotify<span className="sr-only"> (opens in a new tab)</span>
          </a>
          <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="btn btn-ghost" id="music-instagram">
            Instagram {site.instagramHandle}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
        <p className="meta mt-6">Song list matches my Spotify top tracks as of {formatDate(tracksVerifiedOn)}.</p>
      </section>
    </>
  );
}
