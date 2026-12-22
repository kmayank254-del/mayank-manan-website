import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/PageIntro";
import { getPublicCms } from "@/lib/cms";
import { projectSteps } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services",
  description: "Music production, mixing, mastering, songwriting, vocal recording, jingles and background scores by Mayank Manan.",
};

export default async function ServicesPage() {
  const { services } = await getPublicCms();

  return (
    <>
      <PageIntro kicker="Services" title="From a song idea to a finished release.">
        Choose one service or take your song through every stage. Every project starts with a conversation.
      </PageIntro>

      <section className="container-site pb-10">
        <ul className="grid gap-5 md:grid-cols-2">
          {services.map((s) => (
            <li key={s.slug} id={s.slug} className="surface flex flex-col p-8 md:p-10">
              <h2 className="display text-[2.25rem] leading-tight">{s.title}</h2>
              <p className="mt-4 flex-1 text-lg text-muted">{s.summary}</p>
              <Link
                href={`/contact?service=${encodeURIComponent(s.serviceValue)}`}
                className="link-quiet mt-6 self-start text-[1rem]"
              >
                Ask about {s.title.toLowerCase()}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="container-site section">
        <h2 className="h-section">How a project runs</h2>
        <ol className="mt-12 grid gap-10 md:grid-cols-4 md:gap-8">
          {projectSteps.map((step, i) => (
            <li key={step.title}>
              <span className="display text-5xl text-gold" aria-hidden="true">
                {i + 1}
              </span>
              <h3 className="display mt-3 text-[1.75rem]">{step.title}</h3>
              <p className="mt-2 text-muted">{step.text}</p>
            </li>
          ))}
        </ol>
        <div className="mt-16 flex flex-wrap gap-3">
          <Link href="/contact" className="btn btn-gold" id="services-book">
            Start a project
          </Link>
          <Link href="/pricing" className="btn btn-ghost" id="services-pricing">
            Project types
          </Link>
        </div>
      </section>
    </>
  );
}
