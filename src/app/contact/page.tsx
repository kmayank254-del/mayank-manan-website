import type { Metadata } from "next";
import { Suspense } from "react";
import { PageIntro } from "@/components/PageIntro";
import { getPublicCms } from "@/lib/cms";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { BookingForm } from "./BookingForm";

export const metadata: Metadata = {
  title: "Book a session",
  description: "Tell Mayank Manan about your song and book production, mixing, mastering or a songwriting session.",
};

export default async function ContactPage() {
  const { settings } = await getPublicCms();
  const whatsappUrl = buildWhatsAppUrl(settings.whatsappNumber);

  return (
    <>
      <PageIntro kicker="Book a Session" title="Tell me about your song.">
        Share as much or as little as you have. A rough phone voice-note link is enough to begin.
      </PageIntro>

      <section className="container-site grid grid-cols-1 gap-10 pb-16 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)] lg:gap-14">
        <div className="relative min-w-0">
          <Suspense fallback={<div className="console-deck h-[640px]" aria-hidden="true" />}>
            <BookingForm whatsappNumber={settings.whatsappNumber} />
          </Suspense>
        </div>

        <aside className="space-y-6">
          <div className="plinth p-7 sm:p-8">
            <p className="text-[0.9rem] font-medium text-gold-soft">Next Steps</p>
            <h2 className="display mt-1 text-3xl text-ivory">What happens after you send</h2>
            <ol className="mt-5 space-y-4 text-muted">
              <li className="flex gap-3.5">
                <span className="display text-2xl text-gold" aria-hidden="true">
                  01
                </span>
                <span>I listen to your demo or reference link and read your project notes.</span>
              </li>
              <li className="flex gap-3.5">
                <span className="display text-2xl text-gold" aria-hidden="true">
                  02
                </span>
                <span>You receive a clear reply with creative direction, timeline and project quote.</span>
              </li>
              <li className="flex gap-3.5">
                <span className="display text-2xl text-gold" aria-hidden="true">
                  03
                </span>
                <span>We align on deliverables over a quick call or message, then studio work begins.</span>
              </li>
            </ol>
          </div>

          <div className="plinth p-7 sm:p-8">
            <p className="text-[0.9rem] font-medium text-gold-soft">Direct Channels</p>
            <h2 className="display mt-1 text-3xl text-ivory">Prefer to message directly?</h2>
            <p className="mt-3 text-muted">
              Reach out on Instagram{" "}
              <a href={settings.instagramUrl} target="_blank" rel="noopener noreferrer" className="link-quiet">
                {settings.instagramHandle}
              </a>
              {whatsappUrl ? " or start a direct WhatsApp chat below." : "."}
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              {whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-gold"
                  id="contact-whatsapp-direct"
                >
                  Message on WhatsApp<span className="sr-only"> (opens in a new tab)</span>
                </a>
              )}
              <a
                href={settings.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost"
                id="contact-instagram-direct"
              >
                Instagram DM<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          </div>
        </aside>
      </section>
    </>
  );
}
