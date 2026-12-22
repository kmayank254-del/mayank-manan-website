import type { Metadata } from "next";
import { Suspense } from "react";
import { PageIntro } from "@/components/PageIntro";
import { site } from "@/lib/site";
import { BookingForm } from "./BookingForm";

export const metadata: Metadata = {
  title: "Book a session",
  description: "Tell Mayank Manan about your song and book production, mixing, mastering or a songwriting session.",
};

export default function ContactPage() {
  return (
    <>
      <PageIntro kicker="Contact" title="Tell me about your song.">
        Share as much or as little as you have. A voice note link is enough to start.
      </PageIntro>

      <section className="container-site grid gap-12 pb-16 lg:grid-cols-[1.6fr_1fr] lg:gap-16">
        <div className="relative">
          <Suspense fallback={<div className="surface h-[640px]" aria-hidden="true" />}>
            <BookingForm />
          </Suspense>
        </div>

        <aside className="space-y-10 lg:pt-4">
          <div>
            <h2 className="display text-2xl">What happens next</h2>
            <ol className="mt-4 space-y-3 text-muted">
              <li>1. I listen to your demo and read your notes.</li>
              <li>2. You get a reply with ideas, a timeline and a quote.</li>
              <li>3. A short call to lock the plan, then we start.</li>
            </ol>
          </div>
          <div>
            <h2 className="display text-2xl">Prefer to message?</h2>
            <p className="mt-3 text-muted">
              Send a DM on{" "}
              <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="link-quiet">
                Instagram @mayankmusic21
              </a>
              .
            </p>
          </div>
        </aside>
      </section>
    </>
  );
}
