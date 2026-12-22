import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageIntro } from "@/components/PageIntro";
import { formatDate, posts } from "@/lib/site";

export const metadata: Metadata = {
  title: "Journal",
  description: "Notes on songwriting, production and mixing from Mayank Manan's studio.",
};

export default function BlogPage() {
  const [lead, ...rest] = posts;
  return (
    <>
      <PageIntro kicker="Journal" title="Notes from the studio.">
        How songs get made, what makes a mix work, and lessons from sessions with independent artists.
      </PageIntro>

      <section className="container-site pb-16">
        <Link href={`/blog/${lead.slug}`} className="group grid items-center gap-8 md:grid-cols-[1.3fr_1fr] md:gap-14">
          <div className="relative aspect-[16/10] overflow-hidden rounded-2xl">
            <Image
              src={lead.image}
              alt=""
              fill
              priority
              sizes="(min-width: 768px) 55vw, 100vw"
              className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            />
          </div>
          <div>
            <p className="text-sm text-muted">
              <time dateTime={lead.date}>{formatDate(lead.date)}</time>, {lead.readMinutes} min read
            </p>
            <h2 className="display mt-3 text-4xl md:text-5xl group-hover:text-gold-soft transition-colors">{lead.title}</h2>
            <p className="mt-4 text-muted">{lead.excerpt}</p>
          </div>
        </Link>

        <div className="rule my-16" />

        <ul className="grid gap-12 md:grid-cols-2">
          {rest.map((p) => (
            <li key={p.slug}>
              <Link href={`/blog/${p.slug}`} className="group block">
                <div className="relative aspect-[16/10] overflow-hidden rounded-xl">
                  <Image
                    src={p.image}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                <p className="mt-5 text-sm text-muted">
                  <time dateTime={p.date}>{formatDate(p.date)}</time>, {p.readMinutes} min read
                </p>
                <h2 className="display mt-2 text-3xl group-hover:text-gold-soft transition-colors">{p.title}</h2>
                <p className="mt-3 text-muted">{p.excerpt}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
