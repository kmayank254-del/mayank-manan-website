import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatDate, posts } from "@/lib/site";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(props: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: { type: "article", images: [post.image] },
  };
}

export default async function PostPage(props: PageProps<"/blog/[slug]">) {
  const { slug } = await props.params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <article className="pb-10">
      <header className="container-site max-w-3xl pt-20 md:pt-28">
        <Link href="/blog" className="link-quiet text-sm" id="post-back">
          Back to journal
        </Link>
        <h1 className="h-page mt-8">{post.title}</h1>
        <p className="mt-6 text-muted">
          <time dateTime={post.date}>{formatDate(post.date)}</time>, {post.readMinutes} min read
        </p>
      </header>

      <div className="container-site mt-12">
        <div className="relative aspect-[21/9] overflow-hidden rounded-2xl">
          <Image src={post.image} alt="" fill priority sizes="100vw" className="object-cover" />
        </div>
      </div>

      <div className="container-site prose-post max-w-[40rem] mt-14 text-[1.125rem] leading-[1.75]">
        {post.body.map((block, i) => (
          <section key={i}>
            {block.heading && <h2>{block.heading}</h2>}
            <p className={i === 0 ? "text-xl text-ivory" : "text-ivory/85"}>{block.text}</p>
          </section>
        ))}
      </div>

      <aside className="container-site max-w-[40rem] mt-20">
        <div className="surface p-8 md:p-10">
          <p className="display text-3xl">Working on a song of your own?</p>
          <p className="mt-3 text-muted">Send a demo and get honest feedback on what it needs next.</p>
          <Link href="/contact" className="btn btn-gold mt-6" id="post-contact">
            Send your demo
          </Link>
        </div>
      </aside>
    </article>
  );
}
