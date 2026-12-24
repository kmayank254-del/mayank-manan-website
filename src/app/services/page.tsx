import type { Metadata } from "next";
import Link from "next/link";
import { AbAudioPlayer } from "@/components/AbAudioPlayer";
import { PageIntro } from "@/components/PageIntro";
import { getPublicCms } from "@/lib/cms";
import { projectSteps } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services",
  description: "Music production, mixing, mastering, songwriting, vocal recording, jingles and background scores by Mayank Manan.",
};

function ServiceIcon({ index }: { index: number }) {
  switch (index % 4) {
    case 0:
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M6 4v16M12 4v16M18 4v16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <rect x="4" y="8" width="4" height="3" rx="1" fill="currentColor" />
          <rect x="10" y="13" width="4" height="3" rx="1" fill="currentColor" />
          <rect x="16" y="6" width="4" height="3" rx="1" fill="currentColor" />
        </svg>
      );
    case 1:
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
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="12" cy="12" r="2.5" stroke="currentColor" strokeWidth="1.6" />
          <path d="M12 6.5a5.5 5.5 0 0 1 5.5 5.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    default:
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="9" y="3.5" width="6" height="11" rx="3" stroke="currentColor" strokeWidth="1.6" />
          <path d="M6 11.5a6 6 0 0 0 12 0M12 17.5v3M9 20.5h6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
  }
}

export default async function ServicesPage() {
  const { services, settings } = await getPublicCms();
  const hasAbComparison = Boolean(settings.abBeforeUrl && settings.abAfterUrl);

  return (
    <>
      <PageIntro kicker="Studio Services" title="From a song idea to a finished release.">
        Choose one discipline or take your song through every stage. Every session begins by listening to your rough demo or stems.
      </PageIntro>

      {hasAbComparison && (
        <section className="container-site pb-12" aria-label="Before and after studio mix comparison">
          <AbAudioPlayer
            trackTitle={settings.abTrackTitle}
            beforeUrl={settings.abBeforeUrl}
            afterUrl={settings.abAfterUrl}
          />
        </section>
      )}

      <section className="container-site pb-16">
        <ul className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s, idx) => (
            <li key={s.slug} id={s.slug} className="plinth flex flex-col justify-between p-7 md:p-9">
              <div>
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-gold/25 bg-gold/10 text-gold-soft">
                  <ServiceIcon index={idx} />
                </div>
                <h2 className="display mt-6 text-[2.15rem] leading-tight text-ivory">{s.title}</h2>
                <p className="mt-3 text-muted">{s.summary}</p>
              </div>
              <Link
                href={`/contact?service=${encodeURIComponent(s.serviceValue)}`}
                className="mt-7 inline-flex min-h-11 items-center gap-2 self-start text-[0.96rem] font-semibold text-gold-soft transition-colors hover:text-ivory"
              >
                <span>Book {s.title.toLowerCase()}</span>
                <span aria-hidden="true">→</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="stage-band section">
        <div className="container-site">
          <p className="text-[0.95rem] font-medium text-gold-soft">Workflow</p>
          <h2 className="h-section mt-2">How a project runs</h2>
          <ol className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {projectSteps.map((step, i) => (
              <li key={step.title} className="plinth p-7">
                <span className="display text-4xl text-gold" aria-hidden="true">
                  0{i + 1}
                </span>
                <h3 className="display mt-3 text-[1.85rem] text-ivory">{step.title}</h3>
                <p className="mt-2 text-muted">{step.text}</p>
              </li>
            ))}
          </ol>
          <div className="mt-12 flex flex-wrap gap-3">
            <Link href="/contact" className="btn btn-gold" id="services-book">
              Start a project
            </Link>
            <Link href="/pricing" className="btn btn-ghost" id="services-pricing">
              View project packages
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
