import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/PageIntro";
import { getPublicCms } from "@/lib/cms";
import { collaborators, trackUrl, tracks } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: "Mayank Manan is a music producer and artist releasing Hindi songs and lofi versions on Spotify.",
};

export default async function AboutPage() {
  const { settings } = await getPublicCms();
  const [firstParagraph, ...restParagraphs] = settings.aboutStory;

  return (
    <>
      <PageIntro kicker="About" title={settings.aboutTitle}>
        {firstParagraph}
      </PageIntro>

      {restParagraphs.length > 0 && (
        <section className="container-site max-w-4xl pb-12 space-y-5 text-lg text-muted">
          {restParagraphs.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </section>
      )}

      <section className="container-site grid gap-14 pb-10 md:grid-cols-2 md:gap-20">
        <div>
          <h2 className="h-section">On Spotify</h2>
          <ul className="mt-8 divide-y divide-line border-y border-line">
            {tracks.slice(0, 6).map((t) => (
              <li key={t.id}>
                <a
                  href={trackUrl(t.id)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-baseline justify-between gap-6 py-4 transition-colors hover:text-gold-soft"
                >
                  <span className="display text-[1.6rem] leading-tight">{t.title}</span>
                  <span className="meta shrink-0">
                    Spotify<span className="sr-only"> (opens in a new tab)</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <Link href="/music" className="btn btn-ghost mt-8" id="about-listen">
            All songs
          </Link>
        </div>

        <div className="space-y-12">
          {collaborators.length > 0 && (
            <div>
              <h2 className="h-section">Credited with</h2>
              <p className="mt-4 text-muted">Artists credited alongside me on Spotify releases.</p>
              <ul className="mt-6 flex flex-wrap gap-3">
                {collaborators.map((c) => (
                  <li key={c} className="rounded-full bg-ivory/[0.07] px-5 py-2.5 text-lg">
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div>
            <h2 className="h-section">Follow</h2>
            <ul className="mt-6 space-y-3 text-lg">
              <li>
                <a href={settings.spotifyUrl} target="_blank" rel="noopener noreferrer" className="link-quiet">
                  Spotify artist page<span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
              <li>
                <a href={settings.instagramUrl} target="_blank" rel="noopener noreferrer" className="link-quiet">
                  Instagram {settings.instagramHandle}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
              {settings.youtubeUrl && (
                <li>
                  <a href={settings.youtubeUrl} target="_blank" rel="noopener noreferrer" className="link-quiet">
                    YouTube channel<span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              )}
            </ul>
          </div>

          <div className="surface p-8 md:p-10">
            <p className="display text-[2rem] leading-tight">Have a song you want to finish?</p>
            <Link href="/contact" className="btn btn-gold mt-6" id="about-contact">
              Start a project
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
