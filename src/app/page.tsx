import Link from "next/link";
import { Waveform } from "@/components/Waveform";
import { getPublicCms } from "@/lib/cms";
import { collaborators, formatDuration, trackUrl, tracks } from "@/lib/site";

export default async function Home() {
  const { settings, services, products, posts } = await getPublicCms();
  const featured = tracks.slice(0, 5);
  const featuredProducts = products.slice(0, 3);

  return (
    <>
      <section className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            background:
              "radial-gradient(900px 520px at 78% 18%, rgb(200 161 90 / 0.16), transparent 62%), radial-gradient(700px 400px at 10% 90%, rgb(200 161 90 / 0.07), transparent 60%)",
          }}
        />
        <div className="container-site pt-20 pb-10 md:pt-32 md:pb-14">
          <p className="rise-in text-lg text-gold-soft" style={{ animationDelay: "0.1s" }}>
            {settings.heroRole}
          </p>
          <h1 className="h-hero rise-in mt-4" style={{ animationDelay: "0.2s" }}>
            Mayank Manan
          </h1>
          <p className="lede rise-in mt-8" style={{ animationDelay: "0.35s" }}>
            {settings.heroIntro}
          </p>
          <div className="rise-in mt-10 flex flex-wrap gap-3" style={{ animationDelay: "0.5s" }}>
            <Link href="/contact" className="btn btn-gold" id="hero-book">
              Start a project
            </Link>
            <Link href="/music" className="btn btn-ghost" id="hero-listen">
              Listen to my music
            </Link>
            {products.length > 0 && (
              <Link href="/products" className="btn btn-ghost" id="hero-products">
                Explore products
              </Link>
            )}
          </div>
        </div>

        <div className="container-site">
          <Waveform className="h-20 w-full md:h-28" />
        </div>
      </section>

      <section className="container-site section" aria-labelledby="listen-heading">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <h2 id="listen-heading" className="h-section">
              Popular on Spotify
            </h2>
            <p className="meta mt-3">Top tracks on my Spotify artist page.</p>
          </div>
          <Link href="/music" className="btn btn-ghost" id="home-all-music">
            Play all on this site
          </Link>
        </div>

        <ol className="mt-10 divide-y divide-line border-y border-line">
          {featured.map((t, i) => (
            <li key={t.id}>
              <a
                href={trackUrl(t.id)}
                target="_blank"
                rel="noopener noreferrer"
                className="group grid grid-cols-[2.5rem_1fr_auto] items-center gap-4 py-5 transition-colors hover:bg-ember/60 md:grid-cols-[3rem_1fr_auto_auto] md:px-4"
              >
                <span className="meta tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                <span className="min-w-0">
                  <span className="display block truncate text-[1.75rem] leading-tight group-hover:text-gold-soft transition-colors md:text-[2rem]">
                    {t.title}
                  </span>
                  <span className="meta block truncate">{t.artists.join(", ")}</span>
                </span>
                <span className="meta hidden tabular-nums md:block">{formatDuration(t.durationMs)}</span>
                <span className="text-[0.95rem] text-gold-soft">
                  Spotify<span className="sr-only"> (opens in a new tab)</span>
                </span>
              </a>
            </li>
          ))}
        </ol>
      </section>

      {featuredProducts.length > 0 && (
        <section className="container-site section pt-0" aria-labelledby="products-heading">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 id="products-heading" className="h-section">
              Studio products
            </h2>
            <Link href="/products" className="link-quiet">
              View all products
            </Link>
          </div>
          <ul className="mt-10 grid gap-6 md:grid-cols-3">
            {featuredProducts.map((item) => (
              <li key={item.id} className="surface flex flex-col p-7">
                <h3 className="display text-2xl">{item.title}</h3>
                <p className="mt-3 flex-1 text-muted">{item.summary}</p>
                <p className="mt-5 font-semibold text-gold-soft">
                  {item.quoteOnRequest ? "Quote on request" : `₹${item.priceInr.toLocaleString("en-IN")}`}
                </p>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="container-site section pt-0" aria-labelledby="services-heading">
        <div className="grid gap-12 md:grid-cols-[1fr_1.5fr] md:gap-20">
          <div>
            <h2 id="services-heading" className="h-section">
              Work with me
            </h2>
            <p className="mt-5 max-w-md text-muted">
              Bring a voice note, lyrics or a finished recording. Tell me where the song is today and where you want it
              to go.
            </p>
            <Link href="/services" className="btn btn-ghost mt-8" id="home-services">
              See services
            </Link>
          </div>
          <ul className="divide-y divide-line">
            {services.slice(0, 4).map((s) => (
              <li key={s.slug} className="grid gap-2 py-7 sm:grid-cols-[15rem_1fr] sm:gap-10">
                <h3 className="display text-[1.75rem] leading-tight">{s.title}</h3>
                <p className="text-muted">{s.summary}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {settings.studioQuote && (
        <section className="container-site pb-14">
          <blockquote className="surface px-8 py-10 md:px-14 md:py-14">
            <p className="display text-3xl leading-tight md:text-4xl">“{settings.studioQuote}”</p>
            <footer className="meta mt-4">— Mayank Manan</footer>
          </blockquote>
        </section>
      )}

      {collaborators.length > 0 && (
        <section className="container-site pb-8" aria-labelledby="credits-heading">
          <div className="surface px-7 py-10 md:px-12 md:py-14">
            <h2 id="credits-heading" className="meta">
              Credited alongside on Spotify releases
            </h2>
            <p className="display mt-4 text-[2rem] leading-tight md:text-[2.75rem]">{collaborators.join("   /   ")}</p>
          </div>
        </section>
      )}

      {posts.length > 0 && (
        <section className="container-site section" aria-labelledby="journal-heading">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 id="journal-heading" className="h-section">
              From the journal
            </h2>
            <Link href="/blog" className="link-quiet">
              All posts
            </Link>
          </div>
          <ul className="mt-8 grid gap-6 md:grid-cols-3">
            {posts.slice(0, 3).map((p) => (
              <li key={p.slug} className="surface p-7">
                <p className="meta">{p.publishedDate}</p>
                <Link href={`/blog/${p.slug}`} className="display mt-2 block text-2xl hover:text-gold-soft">
                  {p.title}
                </Link>
                <p className="mt-2 text-muted">{p.excerpt}</p>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
