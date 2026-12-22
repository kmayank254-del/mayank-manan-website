import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/PageIntro";
import { faqs, packages } from "@/lib/site";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Clear packages for mixing and mastering, single production and full EP or album projects.",
};

export default function PricingPage() {
  return (
    <>
      <PageIntro kicker="Pricing" title="Simple packages, no surprises.">
        Prices are in Indian rupees and cover everything listed. Need something different? Ask for a custom quote.
      </PageIntro>

      <section className="container-site pb-16">
        <ul className="grid items-stretch gap-5 lg:grid-cols-3">
          {packages.map((p) => (
            <li
              key={p.name}
              className={`flex flex-col rounded-[1.25rem] p-8 md:p-10 ${
                p.featured ? "bg-gold text-ink" : "surface"
              }`}
            >
              {p.featured && <p className="mb-4 text-sm font-semibold">Most chosen</p>}
              <h2 className="display text-3xl">{p.name}</h2>
              <p className={`mt-3 text-[0.975rem] ${p.featured ? "text-ink/75" : "text-muted"}`}>{p.for}</p>
              <p className="mt-8">
                <span className="display text-6xl">{p.price}</span>
                <span className={`ml-2 text-sm ${p.featured ? "text-ink/70" : "text-muted"}`}>{p.unit}</span>
              </p>
              <ul className="mt-8 flex-1 space-y-2.5">
                {p.features.map((f) => (
                  <li key={f} className="flex gap-3">
                    <svg className="mt-1.5 shrink-0" width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
                      <path
                        d="M2 7.5l3 3 7-7"
                        fill="none"
                        stroke={p.featured ? "var(--color-ink)" : "var(--color-gold)"}
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>
              <Link
                href={`/contact?package=${encodeURIComponent(p.name)}`}
                className={`btn mt-10 ${p.featured ? "bg-ink text-ivory hover:bg-ember" : "btn-gold"}`}
              >
                {p.price === "Custom" ? "Ask for a quote" : `Book ${p.name.toLowerCase()}`}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="container-site py-16 md:py-24">
        <div className="grid gap-10 md:grid-cols-[1fr_1.6fr] md:gap-20">
          <h2 className="h-section">Common questions</h2>
          <div className="divide-y divide-line">
            {faqs.map((f) => (
              <details key={f.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg">
                  {f.q}
                  <span className="text-gold transition-transform duration-300 group-open:rotate-45" aria-hidden="true">
                    +
                  </span>
                </summary>
                <p className="mt-3 max-w-prose text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
