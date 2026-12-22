import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/PageIntro";
import { projectSteps, services } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Music production, mixing, mastering, songwriting, vocal recording, jingles and background scores by Mayank Manan.",
};

export default function ServicesPage() {
  return (
    <>
      <PageIntro kicker="Services" title="Everything your song needs, under one roof.">
        Pick a single service or take your song from idea to release. Sessions run in the studio or fully online.
      </PageIntro>

      <section className="container-site pb-12">
        <ul className="grid gap-5 md:grid-cols-2">
          {services.map((s) => (
            <li key={s.slug} id={s.slug} className="surface flex flex-col p-8 md:p-10">
              <h2 className="display text-3xl md:text-4xl">{s.title}</h2>
              <p className="mt-4 text-muted">{s.summary}</p>
              <ul className="mt-6 space-y-2 text-[0.975rem]">
                {s.includes.map((item) => (
                  <li key={item} className="flex gap-3">
                    <svg className="mt-1.5 shrink-0" width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
                      <path d="M2 7.5l3 3 7-7" fill="none" stroke="var(--color-gold)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </section>

      <section className="container-site py-20 md:py-28">
        <h2 className="h-section">How a project runs</h2>
        <ol className="mt-12 grid gap-10 md:grid-cols-4 md:gap-8">
          {projectSteps.map((step, i) => (
            <li key={step.title}>
              <span className="display text-5xl text-gold">{i + 1}</span>
              <h3 className="display mt-3 text-2xl">{step.title}</h3>
              <p className="mt-2 text-muted">{step.text}</p>
            </li>
          ))}
        </ol>
        <div className="mt-16 flex flex-wrap gap-3">
          <Link href="/contact" className="btn btn-gold" id="services-book">
            Start a project
          </Link>
          <Link href="/pricing" className="btn btn-ghost" id="services-pricing">
            View pricing
          </Link>
        </div>
      </section>
    </>
  );
}
