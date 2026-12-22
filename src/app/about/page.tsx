import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageIntro } from "@/components/PageIntro";
import { songs } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "The story of Mayank Manan, an independent Indian artist and producer behind Missing You, Sahara, Mehroom and Last Wish.",
};

// SAMPLE biography. Replace with Mayank's own words.
export default function AboutPage() {
  return (
    <>
      <PageIntro kicker="About" title="I make the songs I wanted to hear growing up.">
        Independent artist, producer and composer. I write and produce romantic, late-night Hindi music, and help other
        artists find the sound their songs deserve.
      </PageIntro>

      <section className="container-site grid gap-12 pb-16 md:grid-cols-[1fr_1.1fr] md:gap-20">
        <div className="relative aspect-[3/4] overflow-hidden rounded-2xl">
          <Image
            src="/images/vocal-booth.jpg"
            alt="A vintage condenser microphone with a pop filter beside an open lyric notebook in a recording booth"
            fill
            sizes="(min-width: 768px) 45vw, 100vw"
            className="object-cover"
          />
        </div>
        <div className="space-y-6 text-[1.075rem] md:pt-6">
          <p>
            Music started for me with a borrowed keyboard and a habit of humming melodies into my phone long after
            everyone else was asleep. Those voice notes became my first songs, and the late nights became a craft.
          </p>
          <p className="text-muted">
            My own releases, from <em>Missing You</em> to <em>Last Wish</em>, are where I experiment: stripping
            arrangements back until only the feeling is left, and building them up again around the voice.
          </p>
          <p className="text-muted">
            Today I bring that same approach to other artists. Whether it is a first single recorded at home or a
            brand campaign that needs a hook in fifteen seconds, I work closely with you so the final track still
            sounds like you, only clearer.
          </p>

          <div className="rule my-10" />

          <h2 className="display text-3xl">Released songs</h2>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-3">
            {songs.map((s) => (
              <li key={s.title} className="display text-2xl text-gold-soft">
                {s.title}
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-3 pt-6">
            <Link href="/music" className="btn btn-gold" id="about-listen">
              Listen now
            </Link>
            <Link href="/contact" className="btn btn-ghost" id="about-contact">
              Work with me
            </Link>
          </div>
        </div>
      </section>

      <section className="container-site py-16 md:py-24">
        <h2 className="h-section max-w-2xl">How I like to work</h2>
        <dl className="mt-10 grid gap-10 md:grid-cols-3">
          <div>
            <dt className="display text-2xl">The song comes first</dt>
            <dd className="mt-3 text-muted">
              Every production decision answers one question: does this help the song say what it means?
            </dd>
          </div>
          <div>
            <dt className="display text-2xl">Honest feedback</dt>
            <dd className="mt-3 text-muted">
              You will hear what is working and what is not, early, so there are no surprises at the final mix.
            </dd>
          </div>
          <div>
            <dt className="display text-2xl">Clear timelines</dt>
            <dd className="mt-3 text-muted">
              Dates, revision rounds and deliverables are agreed up front, and updates come without you asking.
            </dd>
          </div>
        </dl>
      </section>
    </>
  );
}
