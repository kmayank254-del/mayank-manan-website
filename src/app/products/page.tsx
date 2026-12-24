import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/PageIntro";
import { getPublicCms, type PublicProduct } from "@/lib/cms";

export const metadata: Metadata = {
  title: "Products",
  description: "Instrumentals, beats, sample packs, presets and studio packages by Mayank Manan.",
};

const CATEGORY_LABELS: Record<PublicProduct["category"], string> = {
  beat: "Beat / Instrumental",
  sample_pack: "Sample Pack / Preset",
  service_package: "Studio Package",
  release: "Music Release",
};

function formatInr(amount: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export default async function ProductsPage() {
  const { products } = await getPublicCms();

  return (
    <>
      <PageIntro kicker="Storefront" title="Beats, packs and studio releases.">
        Original instrumentals, production packs and custom studio packages crafted by Mayank Manan.
      </PageIntro>

      <section className="container-site pb-16">
        {products.length === 0 ? (
          <div className="console-deck p-10 md:p-14">
            <p className="text-[0.92rem] font-medium text-gold-soft">Custom Studio Work</p>
            <h2 className="display mt-2 text-3xl md:text-4xl">New studio drops are on the way.</h2>
            <p className="mt-4 max-w-xl text-muted">
              Looking for a custom instrumental, lofi remake or production package right now? Send your references and
              get a tailored quote.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact?service=Music%20production" className="btn btn-gold" id="products-inquire">
                Request custom production
              </Link>
              <Link href="/music" className="btn btn-ghost" id="products-listen">
                Listen to Spotify releases
              </Link>
            </div>
          </div>
        ) : (
          <ul className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
            {products.map((item) => {
              const priceText = item.quoteOnRequest ? "Quote on request" : formatInr(item.priceInr);
              return (
                <li key={item.id} className="plinth flex flex-col p-8 md:p-9">
                  <p className="meta text-gold-soft">{CATEGORY_LABELS[item.category]}</p>
                  <h2 className="display mt-2 text-[2.1rem] leading-tight text-ivory">{item.title}</h2>
                  <p className="mt-4 flex-1 text-muted">{item.summary}</p>
                  <p className="display mt-7 text-3xl text-gold-soft">{priceText}</p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    {item.actionUrl ? (
                      <a
                        href={item.actionUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-gold"
                      >
                        {item.quoteOnRequest ? "Inquire" : "Get now"}
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    ) : (
                      <Link
                        href={`/contact?service=Music%20production&package=${encodeURIComponent(item.title)}`}
                        className="btn btn-gold"
                      >
                        Inquire about this
                      </Link>
                    )}
                    {item.previewUrl && (
                      <a
                        href={item.previewUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-ghost"
                      >
                        Preview<span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </>
  );
}
