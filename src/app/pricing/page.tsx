import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/PageIntro";
import { getPublicCms } from "@/lib/cms";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Every project with Mayank Manan is quoted individually. Ask for a quote for mixing, production or an EP.",
};

const QUOTE_PREP_ITEMS = [
  {
    title: "Your rough demo or stems",
    detail: "A phone voice-note, rough bounce or multitrack folder link on Google Drive / WeTransfer.",
  },
  {
    title: "1–2 reference songs",
    detail: "Releases whose vocal tone, punch or lofi atmosphere matches what you hear in your head.",
  },
  {
    title: "Scope & target timeline",
    detail: "Whether you need full production from scratch, lofi rework, or mixing and mastering for an upcoming date.",
  },
];

export default async function PricingPage() {
  const { packages, settings } = await getPublicCms();

  return (
    <>
      <PageIntro kicker="Packages & Quotes" title="Every song is quoted on its own.">
        Tell me what stage your song is at and what you need. You receive a clear written quote before any studio work starts.
      </PageIntro>

      <section className="container-site pb-16">
        <ul className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3">
          {packages.map((p) => {
            const href = `/contact?package=${encodeURIComponent(p.name)}&service=${encodeURIComponent(p.service)}`;
            return (
              <li
                key={p.name}
                className={`flex flex-col justify-between p-8 md:p-10 ${
                  p.featured ? "console-deck" : "plinth"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="meta text-gold-soft">{p.service}</span>
                    {p.featured && (
                      <span className="rounded-full border border-gold/40 bg-gold/15 px-3 py-0.5 text-[0.78rem] font-semibold text-gold-soft">
                        Most requested
                      </span>
                    )}
                  </div>
                  <h2 className="display mt-4 text-[2.35rem] leading-tight text-ivory">{p.name}</h2>
                  <p className="mt-4 text-muted">{p.for}</p>
                </div>

                <div className="mt-9 border-t border-ivory/10 pt-6">
                  <p className="display text-3xl text-gold-soft">{p.priceLabel}</p>
                  <Link
                    href={href}
                    id={`quote-${p.name.toLowerCase().replace(/\s+/g, "-")}`}
                    className={`btn mt-6 w-full ${p.featured ? "btn-gold" : "btn-ghost"}`}
                  >
                    Ask for a quote<span className="sr-only">: {p.name}</span>
                  </Link>
                </div>
              </li>
            );
          })}
        </ul>
        <p className="meta mt-8">
          Not sure which package fits? Choose “Not sure yet” on the booking form and describe your song.
        </p>
      </section>

      {/* What to share for an accurate quote */}
      <section className="stage-band section">
        <div className="container-site">
          <p className="text-[0.95rem] font-medium text-gold-soft">Before You Book</p>
          <h2 className="h-section mt-2">What helps me quote your project accurately</h2>
          <ul className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {QUOTE_PREP_ITEMS.map((item, idx) => (
              <li key={item.title} className="plinth p-7">
                <span className="display text-3xl text-gold" aria-hidden="true">
                  0{idx + 1}
                </span>
                <h3 className="display mt-3 text-2xl text-ivory">{item.title}</h3>
                <p className="mt-2 text-muted">{item.detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Owner-verified FAQs (rendered dynamically when added via /admin) */}
      {settings.pricingFaqs.length > 0 && (
        <section className="container-site section" aria-labelledby="faq-heading">
          <p className="text-[0.95rem] font-medium text-gold-soft">Questions</p>
          <h2 id="faq-heading" className="h-section mt-2">
            Frequently asked questions
          </h2>
          <dl className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
            {settings.pricingFaqs.map((faq, idx) => (
              <div key={idx} className="plinth p-7">
                <dt className="display text-2xl text-ivory">{faq.question}</dt>
                <dd className="mt-3 text-muted">{faq.answer}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}
    </>
  );
}
