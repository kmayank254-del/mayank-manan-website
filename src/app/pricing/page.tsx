import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/PageIntro";
import { getPublicCms } from "@/lib/cms";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Every project with Mayank Manan is quoted individually. Ask for a quote for mixing, production or an EP.",
};

export default async function PricingPage() {
  const { packages } = await getPublicCms();

  return (
    <>
      <PageIntro kicker="Pricing" title="Every song is quoted on its own.">
        Tell me what you have and what you need. You will get a quote for your project before any work starts.
      </PageIntro>

      <section className="container-site pb-10">
        <ul className="grid items-stretch gap-5 lg:grid-cols-3">
          {packages.map((p) => {
            const href = `/contact?package=${encodeURIComponent(p.name)}&service=${encodeURIComponent(p.service)}`;
            return (
              <li
                key={p.name}
                className={`flex flex-col rounded-[1.25rem] p-8 md:p-10 ${p.featured ? "bg-gold text-ink" : "surface"}`}
              >
                <h2 className="display text-[2.25rem] leading-tight">{p.name}</h2>
                <p className={`mt-4 flex-1 text-lg ${p.featured ? "text-ink/85" : "text-muted"}`}>{p.for}</p>
                <p className="mt-8 text-2xl font-semibold">{p.priceLabel}</p>
                <Link
                  href={href}
                  id={`quote-${p.name.toLowerCase().replace(/\s+/g, "-")}`}
                  className={`btn mt-6 ${p.featured ? "bg-ink text-ivory hover:bg-ember" : "btn-gold"}`}
                >
                  Ask for a quote<span className="sr-only">: {p.name}</span>
                </Link>
              </li>
            );
          })}
        </ul>
        <p className="meta mt-8">Not sure which fits? Choose “Not sure yet” on the form and describe your song.</p>
      </section>
    </>
  );
}
