import Link from "next/link";
import { AbAudioPlayer } from "@/components/AbAudioPlayer";
import { HomeShowcase } from "@/components/HomeShowcase";
import { getPublicCms } from "@/lib/cms";
import { collaborators, projectSteps, tracks } from "@/lib/site";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

function ServiceIcon({ index }: { index: number }) {
  switch (index % 4) {
    case 0:
      // Mixing / production faders
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M6 4v16M12 4v16M18 4v16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <rect x="4" y="8" width="4" height="3" rx="1" fill="currentColor" />
          <rect x="10" y="13" width="4" height="3" rx="1" fill="currentColor" />
          <rect x="16" y="6" width="4" height="3" rx="1" fill="currentColor" />
        </svg>
      );
    case 1:
      // Stereo balance / acoustic waves
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M3 12h3l2.5-6 3.5 12 3-8 2 2h4"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 2:
      // Master disc
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="12" cy="12" r="2.5" stroke="currentColor" strokeWidth="1.6" />
          <path d="M12 6.5a5.5 5.5 0 0 1 5.5 5.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    default:
      // Condenser vocal capsule
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="9" y="3.5" width="6" height="11" rx="3" stroke="currentColor" strokeWidth="1.6" />
          <path d="M6 11.5a6 6 0 0 0 12 0M12 17.5v3M9 20.5h6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
  }
}

export default async function Home() {
  const { settings, services, products, posts } = await getPublicCms();
  const featuredProducts = products.slice(0, 3);
  const featuredServices = services.slice(0, 4);
  const hasAbComparison = Boolean(settings.abBeforeUrl && settings.abAfterUrl);
  const whatsappUrl = buildWhatsAppUrl(settings.whatsappNumber);

  return (
    <>
      <HomeShowcase
        heroRole={settings.heroRole}
        heroIntro={settings.heroIntro}
        spotifyUrl={settings.spotifyUrl}
        instagramHandle={settings.instagramHandle}
        instagramUrl={settings.instagramUrl}
        youtubeUrl={settings.youtubeUrl}
        appleMusicUrl={settings.appleMusicUrl}
        jiosaavnUrl={settings.jiosaavnUrl}
        tracks={tracks}
        hasProducts={products.length > 0}
      />

      {/* STUDIO CRAFT & SIGNAL CHAIN — ASYMMETRIC EDITORIAL SPLIT */}
      <section className="relative overflow-hidden section" aria-labelledby="services-heading">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            background:
              "radial-gradient(840px 520px at 78% 45%, rgb(214 174 100 / 0.12), transparent 68%), radial-gradient(640px 420px at 12% 65%, rgb(156 98 38 / 0.1), transparent 65%)",
          }}
        />
        <div className="container-site">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.28fr)] lg:gap-16">
            <div className="min-w-0 lg:sticky lg:top-28 lg:self-start">
              <p className="text-[0.95rem] font-medium text-gold-soft">Studio Craft</p>
              <h2 id="services-heading" className="h-section mt-2">
                From a quiet voice-note to a <span className="italic font-normal text-gold-soft">release-ready</span> master.
              </h2>
              <p className="mt-5 max-w-md text-muted">
                Bring a rough melody, lyrics or multitrack stems. Every project starts with listening to what the song is
                trying to say and shaping the production around the vocal.
              </p>

              {/* 4-step verified workflow sequence */}
              <ol className="mt-8 grid grid-cols-2 gap-4 border-t border-line pt-7">
                {projectSteps.map((step, i) => (
                  <li key={step.title} className="pr-2">
                    <span className="display text-2xl text-gold" aria-hidden="true">
                      0{i + 1}
                    </span>
                    <h3 className="mt-1 font-semibold text-ivory">{step.title}</h3>
                    <p className="mt-1 text-[0.9rem] leading-snug text-muted">{step.text}</p>
                  </li>
                ))}
              </ol>

              <div className="mt-9 flex flex-wrap gap-3">
                <Link href="/services" className="btn btn-ghost" id="home-services">
                  Explore all {services.length} services
                </Link>
                <Link href="/pricing" className="btn btn-ghost" id="home-pricing">
                  Project packages
                </Link>
              </div>
            </div>

            <div className="space-y-6">
              {hasAbComparison && (
                <AbAudioPlayer
                  trackTitle={settings.abTrackTitle}
                  beforeUrl={settings.abBeforeUrl}
                  afterUrl={settings.abAfterUrl}
                />
              )}

              <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {featuredServices.map((s, idx) => (
                  <li key={s.slug} className="plinth flex min-w-0 flex-col justify-between p-7 md:p-8">
                    <div>
                      <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-gold/25 bg-gold/10 text-gold-soft">
                        <ServiceIcon index={idx} />
                      </div>
                      <h3 className="display mt-6 text-[2rem] leading-tight text-ivory">{s.title}</h3>
                      <p className="mt-3 text-muted">{s.summary}</p>
                    </div>

                    <Link
                      href={`/contact?service=${encodeURIComponent(s.serviceValue)}`}
                      className="mt-7 inline-flex min-h-11 items-center gap-2 self-start text-[0.96rem] font-semibold text-gold-soft transition-colors hover:text-ivory"
                    >
                      <span>Book {s.title.toLowerCase()}</span>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <path
                          d="M5 12h14m0 0-5-5m5 5-5 5"
                          stroke="currentColor"
                          strokeWidth="1.9"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* STUDIO PRODUCTS (dynamically shown when Mayank publishes products in /admin) */}
      {featuredProducts.length > 0 && (
        <section className="container-site section pt-0" aria-labelledby="products-heading">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="text-[0.95rem] font-medium text-gold-soft">Storefront</p>
              <h2 id="products-heading" className="h-section mt-2">
                Studio products &amp; packs
              </h2>
            </div>
            <Link href="/products" className="link-quiet">
              View all products
            </Link>
          </div>
          <ul className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {featuredProducts.map((item) => (
              <li key={item.id} className="plinth flex min-w-0 flex-col p-7">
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

      {/* OPTIONAL ARTIST QUOTE (only rendered when set by Mayank in /admin) */}
      {settings.studioQuote && (
        <section className="container-site pb-16">
          <blockquote className="surface px-8 py-10 md:px-14 md:py-14">
            <p className="display text-3xl leading-tight md:text-4xl">“{settings.studioQuote}”</p>
            <footer className="meta mt-4">— Mayank Manan</footer>
          </blockquote>
        </section>
      )}

      {/* VERIFIED COLLABORATOR CREDITS + PROJECT COMMISSION SLAB */}
      <section className="container-site pb-12" aria-labelledby="credits-heading">
        <div className="console-deck grid grid-cols-1 items-center gap-10 p-7 sm:p-8 md:grid-cols-[minmax(0,1.25fr)_minmax(0,0.9fr)] md:p-12 lg:p-14">
          <div className="min-w-0">
            {collaborators.length > 0 && (
              <>
                <h2 id="credits-heading" className="meta text-gold-soft">
                  Credited alongside on Spotify releases
                </h2>
                <ul className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2">
                  {collaborators.map((name, idx) => (
                    <li key={name} className="flex items-center gap-6">
                      <span className="display text-[2.1rem] leading-tight text-ivory md:text-[2.75rem]">
                        {name}
                      </span>
                      {idx < collaborators.length - 1 && (
                        <span aria-hidden="true" className="text-gold/50">
                          /
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
                <div className="rule my-8" />
              </>
            )}

            <p className="display text-[2rem] leading-tight text-ivory md:text-[2.5rem]">
              Ready to shape your next single, lofi rework or EP?
            </p>
            <p className="mt-3 max-w-xl text-muted">
              Share a demo link, voice note or reference track to receive a tailored production or mixing quote.
            </p>
          </div>

          <div className="flex flex-col items-start gap-3.5 md:items-end">
            <Link href="/contact" className="btn btn-gold w-full sm:w-auto" id="home-closing-book">
              <span>Request a project quote</span>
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
            {whatsappUrl && (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost w-full sm:w-auto"
                id="home-closing-whatsapp"
              >
                Chat on WhatsApp<span className="sr-only"> (opens in a new tab)</span>
              </a>
            )}
            <Link href="/about" className="btn btn-ghost w-full sm:w-auto" id="home-closing-about">
              About Mayank Manan
            </Link>
          </div>
        </div>
      </section>

      {/* JOURNAL (dynamically shown when Mayank publishes posts in /admin) */}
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
              <li key={p.slug} className="plinth p-7">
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
