import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-site py-32 md:py-44">
      <h1 className="h-page max-w-2xl">This track does not exist.</h1>
      <p className="lede mt-6">The page may have moved. Head back home or browse the music.</p>
      <div className="mt-10 flex flex-wrap gap-3">
        <Link href="/" className="btn btn-gold">
          Go to home
        </Link>
        <Link href="/music" className="btn btn-ghost">
          Listen to music
        </Link>
      </div>
    </section>
  );
}
