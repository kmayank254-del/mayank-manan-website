import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageIntro } from "@/components/PageIntro";
import { getPublicCms } from "@/lib/cms";
import { formatDate } from "@/lib/site";

export const metadata: Metadata = {
  title: "Journal",
  description: "Studio notes from Mayank Manan.",
};

export default async function BlogPage() {
  const { posts } = await getPublicCms();
  if (posts.length === 0) notFound();

  return (
    <>
      <PageIntro kicker="Journal" title="Notes from the studio." />
      <section className="container-site pb-16">
        <ul className="divide-y divide-line border-y border-line">
          {posts.map((p) => (
            <li key={p.slug} className="py-8">
              <Link href={`/blog/${p.slug}`} className="group block">
                <p className="meta">
                  <time dateTime={p.publishedDate}>{formatDate(p.publishedDate)}</time>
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
