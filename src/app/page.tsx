import Image from "next/image";
import Link from "next/link";
import { Waveform } from "@/components/Waveform";
import { posts, services, site, songs, formatDate } from "@/lib/site";

export default function Home() {
  return (
    <>
      {/* Hero: the artist's name, his songs as a tracklist, and the waveform as the one moving moment */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <Image
            src="/images/studio-console.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-ink/40 via-ink/70 to-ink" />
        </div>

        <div className="container-site pt-24 pb-16 md:pt-36 md:pb-24">
          <p className="rise-in text-gold-soft" style={{ animationDelay: "0.1s" }}>
            Producer, composer and artist
          </p>
          <h1 className="h-hero rise-in mt-5 max-w-4xl" style={{ animationDelay: "0.2s" }}>
            Songs that sound the way they feel.
          </h1>
          <p className="lede rise-in mt-8" style={{ animationDelay: "0.35s" }}>
            I produce, mix and master music for independent artists and brands, with a soft spot for Hindi
            melodies that stay with you after the song ends.
          </p>
          <div className="rise-in mt-10 flex flex-wrap gap-3" style={{ animationDelay: "0.5s" }}>
            <Link href="/contact" className="btn btn-gold" id="hero-book">
              Book a session
            </Link>
            <Link href="/music" className="btn btn-ghost" id="hero-listen">
              Listen to my work
            </Link>
          </div>
        </div>

        <div className="container-site">
          <Waveform className="h-24 w-full md:h-32" />
        </div>

        <div className="container-site pb-20">
          <ol className="grid gap-px overflow-hidden rounded-2xl bg-line sm:grid-cols-2 lg:grid-cols-4" aria-label="Released songs">
            {songs.map((song, i) => (
              <li key={song.title} className="bg-ink/90">
                <a
                  href={site.spotify}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-baseline gap-4 px-6 py-5 transition-colors hover:bg-ember"
                >
                  <span className="text-sm tabular-nums text-muted">{String(i + 1).padStart(2, "0")}</span>
                  <span>
                    <span className="display block text-2xl group-hover:text-gold-soft transition-colors">{song.title}</span>
                    <span className="text-sm text-muted">{song.mood}</span>
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Services overview */}
      <section className="container-site py-20 md:py-28">
        <div className="grid gap-10 md:grid-cols-[1fr_1.5fr] md:gap-20">
          <div>
            <h2 className="h-section">From first hum to final master</h2>
            <p className="mt-5 text-muted">
              Bring a voice note, lyrics or a finished recording. Every stage can happen in one place, with one ear
              guiding the whole sound.
            </p>
            <Link href="/services" className="link-quiet mt-6 inline-block" id="home-services">
              See all services
            </Link>
          </div>
          <ul className="divide-y divide-line">
            {services.slice(0, 4).map((s) => (
              <li key={s.slug} className="grid gap-2 py-6 sm:grid-cols-[14rem_1fr] sm:gap-8">
                <h3 className="display text-2xl">{s.title}</h3>
                <p className="text-muted">{s.summary}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* About teaser with image */}
      <section className="container-site py-12 md:py-20">
        <div className="surface grid items-center gap-10 overflow-hidden p-6 md:grid-cols-2 md:p-0">
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl md:h-full md:rounded-none">
            <Image
              src="/images/writing-desk.jpg"
              alt="A MIDI keyboard, studio headphones and a cup of chai on a desk lit by a warm lamp"
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="md:py-16 md:pr-16">
            <blockquote className="display text-3xl leading-tight md:text-4xl">
              “Most of my songs start at 2 a.m. as a hum into my phone. My job is to keep that feeling alive all the
              way to the master.”
            </blockquote>
            <p className="mt-6 text-muted">Mayank Manan</p>
            <Link href="/about" className="btn btn-ghost mt-8" id="home-about">
              Read my story
            </Link>
          </div>
        </div>
      </section>

      {/* Latest journal posts */}
      <section className="container-site py-20 md:py-28">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="h-section">From the journal</h2>
          <Link href="/blog" className="link-quiet" id="home-journal">
            All posts
          </Link>
        </div>
        <ul className="mt-10 grid gap-8 md:grid-cols-3">
          {posts.map((p) => (
            <li key={p.slug}>
              <Link href={`/blog/${p.slug}`} className="group block">
                <div className="relative aspect-[3/2] overflow-hidden rounded-xl">
                  <Image
                    src={p.image}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                <p className="mt-4 text-sm text-muted">
                  <time dateTime={p.date}>{formatDate(p.date)}</time>
                </p>
                <h3 className="display mt-1 text-2xl group-hover:text-gold-soft transition-colors">{p.title}</h3>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
