import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/PageIntro";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Mayank Manan collects, uses and protects project inquiry details submitted on this website.",
};

export default function PrivacyPage() {
  return (
    <>
      <PageIntro kicker="Legal" title="Privacy policy.">
        How information shared on this website is handled when you listen to releases or request a studio session.
      </PageIntro>

      <section className="container-site max-w-4xl pb-20">
        <div className="surface space-y-8 p-8 md:p-12">
          <div>
            <h2 className="display text-3xl text-ivory">1. Information you submit</h2>
            <p className="mt-3 text-muted">
              When you submit the booking form on the Contact page, we collect only the details you enter: your name,
              email address, optional phone or WhatsApp number, selected studio service or package, demo link and
              project message.
            </p>
          </div>

          <div>
            <h2 className="display text-3xl text-ivory">2. How your information is used</h2>
            <p className="mt-3 text-muted">
              Your inquiry details are used strictly to review your demo, reply with creative feedback and a project
              quote, and communicate about your studio session. We never sell or rent your contact details or demo links
              to third parties.
            </p>
          </div>

          <div>
            <h2 className="display text-3xl text-ivory">3. Data storage &amp; security</h2>
            <p className="mt-3 text-muted">
              Booking requests are stored securely in Google Cloud Firestore with access restricted exclusively to the
              verified studio owner account.
            </p>
          </div>

          <div>
            <h2 className="display text-3xl text-ivory">4. Embedded streaming players &amp; analytics</h2>
            <p className="mt-3 text-muted">
              Pages with embedded Spotify audio players load directly from Spotify (`open.spotify.com`) and are governed
              by Spotify&apos;s own privacy policy and session cookies. Basic anonymous analytics may be used to measure
              page performance and confirmed booking form submissions.
            </p>
          </div>

          <div>
            <h2 className="display text-3xl text-ivory">5. Contact or removal requests</h2>
            <p className="mt-3 text-muted">
              To update or delete an inquiry you previously submitted, message{" "}
              <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="link-quiet">
                Instagram {site.instagramHandle}
              </a>{" "}
              or send a note via the{" "}
              <Link href="/contact" className="link-quiet">
                Contact page
              </Link>
              .
            </p>
          </div>

          <p className="meta border-t border-line pt-6">Last updated: December 2026</p>
        </div>
      </section>
    </>
  );
}
