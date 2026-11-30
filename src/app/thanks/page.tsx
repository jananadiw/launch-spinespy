import type { Metadata } from "next";
import Link from "next/link";
import { Download } from "lucide-react";
import { PageShell } from "@/components/page-shell";
import { DOWNLOAD_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Thanks for your purchase - SpineSpy",
  robots: { index: false, follow: false },
};

/**
 * Stripe's success_url lands here with ?session_id=. The page never shows the
 * key and never looks the session up: the key goes out only by email.
 *
 * The buyer is almost always on the Mac they just paid from, so this page's
 * job is setup on this Mac. The email's job is the key (and setup later or on
 * another Mac), so its download link is secondary there.
 */
export default function ThanksPage() {
  return (
    <PageShell>
      <div className="container-wide">
        <div className="mx-auto max-w-xl">
          <h1 className="mb-4 text-4xl font-semibold leading-[1.1] text-balance sm:text-5xl">
            Thanks for buying SpineSpy
          </h1>
          <p className="mb-12 text-lg leading-relaxed text-[var(--ink-muted)]">
            We&rsquo;ve emailed you your license key. Set up SpineSpy on this Mac while it
            arrives.
          </p>

          <ol className="space-y-10">
            <li className="grid grid-cols-[2.25rem_1fr] gap-x-3">
              <span className="step-index pt-1">01</span>
              <div>
                <h2 className="mb-2 text-xl font-semibold">Download SpineSpy</h2>
                <p className="mb-5 leading-relaxed text-[var(--ink-muted)]">
                  Open the downloaded file and drag SpineSpy to Applications.
                </p>
                <a href={DOWNLOAD_URL} download="SpineSpy.dmg" className="btn-primary">
                  <Download className="h-5 w-5" aria-hidden="true" />
                  Download SpineSpy
                </a>
              </div>
            </li>

            <li className="grid grid-cols-[2.25rem_1fr] gap-x-3">
              <span className="step-index pt-1">02</span>
              <div>
                <h2 className="mb-2 text-xl font-semibold">Copy your key from the email</h2>
                <p className="leading-relaxed text-[var(--ink-muted)]">
                  Look for &ldquo;Your SpineSpy license key&rdquo;. It usually arrives within a
                  minute. Not there? Check spam, or{" "}
                  <Link href="/restore" className="text-link">
                    resend your key
                  </Link>
                  .
                </p>
              </div>
            </li>

            <li className="grid grid-cols-[2.25rem_1fr] gap-x-3">
              <span className="step-index pt-1">03</span>
              <div>
                <h2 className="mb-2 text-xl font-semibold">Open SpineSpy and activate</h2>
                <p className="leading-relaxed text-[var(--ink-muted)]">
                  SpineSpy fills in the key you copied. Click Activate. If the field is empty,
                  paste with &#8984;V.
                </p>
              </div>
            </li>
          </ol>

          <p className="mt-12 border-t border-[var(--line)] pt-6 text-sm leading-relaxed text-[var(--ink-muted)]">
            Setting up a different Mac later? The email has everything you need. Your key works
            on up to 3 Macs.
          </p>
        </div>
      </div>
    </PageShell>
  );
}
