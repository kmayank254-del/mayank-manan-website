import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPublicCms } from "@/lib/cms";
import { formatDate } from "@/lib/site";

export async function generateMetadata(props: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const { posts } = await getPublicCms();
  const post = posts.find((p) => p.slug === slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function PostPage(props: PageProps<"/blog/[slug]">) {
  const { slug } = await props.params;
  const { posts } = await getPublicCms();
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <article className="pb-10">
      <header className="container-site max-w-3xl pt-20 md:pt-28">
        <Link href="/blog" className="link-quiet text-[0.95rem]" id="post-back">
          Back to journal
        </Link>
        <h1 className="h-page mt-8">{post.title}</h1>
        <p className="meta mt-6">
          <time dateTime={post.publishedDate}>{formatDate(post.publishedDate)}</time>
        </p>
      </header>

      <div className="container-site prose-post max-w-[40rem] mt-14 text-[1.125rem] leading-[1.75]">
        {post.body.map((paragraph, i) => (
          <p key={i}>{paragraph}</p>
        ))}
      </div>
    </article>
  );
}
