import type { Metadata } from "next";
import Link from "next/link";
import { CoverThumb } from "@/components/CoverThumb";
import { getPublicCms } from "@/lib/cms";
import { collaborators, formatDuration, site, trackUrl, tracks } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: "Mayank Manan is a music producer and artist releasing Hindi songs and lofi versions on Spotify.",
};

export default async function AboutPage() {
  const { settings } = await getPublicCms();
  const [firstParagraph, ...restParagraphs] = settings.aboutStory;

  return (
    <>
      {/* Artist Identity Hero */}
      <section className="container-site pt-16 pb-12 md:pt-24 md:pb-16">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)]">
          <div>
            <p className="text-gold-soft">About</p>
            <h1 className="h-page mt-3">{settings.aboutTitle}</h1>
            <p className="lede mt-6">{firstParagraph}</p>
            {restParagraphs.length > 0 && (
              <div className="mt-6 max-w-2xl space-y-4 text-muted">
                {restParagraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            )}
          </div>

          <div className="console-deck flex flex-col items-start gap-5 p-7 sm:p-9">
            <div className="flex items-center gap-4">
              <img
                src={site.artistImage}
                alt="Mayank Manan"
                width={80}
                height={80}
                decoding="async"
                className="h-20 w-20 rounded-2xl border border-gold/40 object-cover shadow-[0_12px_28px_-10px_rgba(0,0,0,0.8)]"
              />
              <div>
                <p className="display text-3xl text-ivory">{site.name}</p>
                <p className="text-[0.95rem] text-gold-soft">{settings.heroRole}</p>
              </div>
            </div>

            <div className="rule w-full" />

            <dl className="grid w-full grid-cols-2 gap-4 text-[0.95rem]">
              <div>
                <dt className="meta">Verified catalogue</dt>
                <dd className="display mt-1 text-3xl text-ivory">{tracks.length} releases</dd>
              </div>
              <div>
                <dt className="meta">Focus</dt>
                <dd className="mt-1 font-medium text-ivory">Hindi Singles &amp; Lofi</dd>
              </div>
            </dl>

            <div className="flex flex-wrap gap-2.5 pt-1">
              <a
                href={settings.spotifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-gold !min-h-10 !px-4 !py-2 text-[0.9rem]"
              >
                Spotify Profile<span className="sr-only"> (opens in a new tab)</span>
              </a>
              <a
                href={settings.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost !min-h-10 !px-4 !py-2 text-[0.9rem]"
              >
                {settings.instagramHandle}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {settings.studioQuote && (
        <section className="container-site pb-14">
          <blockquote className="surface px-8 py-10 md:px-12">
            <p className="display text-3xl leading-tight md:text-4xl">“{settings.studioQuote}”</p>
            <footer className="meta mt-4">— Mayank Manan</footer>
          </blockquote>
        </section>
      )}

      {/* Selected Releases with Cover Art + Collaborators */}
      <section className="stage-band section">
        <div className="container-site grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.85fr)] lg:gap-16">
          <div>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-[0.95rem] font-medium text-gold-soft">Discography Highlights</p>
                <h2 className="h-section mt-2">Selected releases on Spotify</h2>
              </div>
              <Link href="/music" className="link-quiet" id="about-listen">
                Open studio player →
              </Link>
            </div>

            <ul className="mt-8 grid grid-cols-1 gap-3.5">
              {tracks.slice(0, 6).map((t) => (
                <li key={t.id}>
                  <a
                    href={trackUrl(t.id)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="plinth group flex items-center justify-between gap-4 p-4 transition-colors"
                  >
                    <div className="flex min-w-0 items-center gap-4">
                      <CoverThumb src={t.coverUrl} title={t.title} size={52} />
                      <div className="min-w-0">
                        <span className="display block truncate text-[1.55rem] leading-tight text-ivory transition-colors group-hover:text-gold-soft">
                          {t.title}
                        </span>
                        <span className="meta block truncate">
                          {t.artists.join(", ")} · {formatDuration(t.durationMs)}
                        </span>
                      </div>
                    </div>
                    <span className="meta shrink-0 text-gold-soft">
                      Spotify ↗<span className="sr-only"> (opens in a new tab)</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-8">
            {collaborators.length > 0 && (
              <div className="plinth p-7 sm:p-8">
                <p className="text-[0.92rem] font-medium text-gold-soft">Collaborations</p>
                <h2 className="display mt-2 text-3xl text-ivory">Credited alongside</h2>
                <p className="mt-2 text-muted">Artists credited alongside Mayank Manan on verified Spotify releases.</p>
                <ul className="mt-6 flex flex-wrap gap-2.5">
                  {collaborators.map((c) => (
                    <li
                      key={c}
                      className="rounded-full border border-gold/25 bg-gold/10 px-4 py-2 text-[0.98rem] font-medium text-ivory"
                    >
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="plinth p-7 sm:p-8">
              <p className="text-[0.92rem] font-medium text-gold-soft">Official Channels</p>
              <h2 className="display mt-2 text-3xl text-ivory">Listen &amp; connect</h2>
              <ul className="mt-5 space-y-3">
                <li>
                  <a href={settings.spotifyUrl} target="_blank" rel="noopener noreferrer" className="link-quiet">
                    Spotify Artist Profile<span className="sr-only"> (opens in a new tab)</span>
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
                      YouTube Channel<span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </li>
                )}
                {settings.appleMusicUrl && (
                  <li>
                    <a href={settings.appleMusicUrl} target="_blank" rel="noopener noreferrer" className="link-quiet">
                      Apple Music<span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </li>
                )}
                {settings.jiosaavnUrl && (
                  <li>
                    <a href={settings.jiosaavnUrl} target="_blank" rel="noopener noreferrer" className="link-quiet">
                      JioSaavn<span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </li>
                )}
              </ul>
            </div>

            <div className="console-deck p-7 sm:p-9">
              <p className="display text-[2.1rem] leading-tight text-ivory">Have a song you want to finish?</p>
              <p className="mt-3 text-muted">
                Share a voice-note demo or stems for production, mixing or mastering.
              </p>
              <Link href="/contact" className="btn btn-gold mt-6" id="about-contact">
                Start a project
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
