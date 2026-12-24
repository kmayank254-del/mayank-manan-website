import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/PageIntro";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms governing use of the Mayank Manan website, audio previews and studio project inquiries.",
};

export default function TermsPage() {
  return (
    <>
      <PageIntro kicker="Legal" title="Terms of use.">
        Clear studio guidelines for browsing releases, auditioning music and requesting custom production or mixing.
      </PageIntro>

      <section className="container-site max-w-4xl pb-20">
        <div className="surface space-y-8 p-8 md:p-12">
          <div>
            <h2 className="display text-3xl text-ivory">1. Website &amp; audio content</h2>
            <p className="mt-3 text-muted">
              All original compositions, recordings, branding and text featured on this website belong to Mayank Manan
              and credited collaborators or rights holders. Audio previews are provided for personal listening and
              portfolio evaluation only and may not be redistributed or sampled without written permission.
            </p>
          </div>

          <div>
            <h2 className="display text-3xl text-ivory">2. Project quotes &amp; studio bookings</h2>
            <p className="mt-3 text-muted">
              Submitting an inquiry on the{" "}
              <Link href="/contact" className="link-quiet">
                Contact page
              </Link>{" "}
              does not create a binding contract or charge. Scope, deliverables, revision rounds, timeline, rights
              ownership and fees are agreed in writing with each client before studio work begins.
            </p>
          </div>

          <div>
            <h2 className="display text-3xl text-ivory">3. Client demos &amp; confidential material</h2>
            <p className="mt-3 text-muted">
              Unpublished demos, lyrics, voice notes and stems shared through the booking form remain your intellectual
              property and are reviewed strictly to evaluate and quote your project.
            </p>
          </div>

          <div>
            <h2 className="display text-3xl text-ivory">4. Third-party links</h2>
            <p className="mt-3 text-muted">
              Links to external streaming platforms, social profiles or payment gateways operate under their respective
              platform terms.
            </p>
          </div>

          <p className="meta border-t border-line pt-6">Last updated: December 2026</p>
        </div>
      </section>
    </>
  );
}
