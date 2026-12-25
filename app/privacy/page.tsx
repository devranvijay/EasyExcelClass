import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { SITE_NAME } from "@/lib/site";

const TITLE = "Privacy Policy";
const DESCRIPTION = "What EasyExcelClass does and does not collect. No accounts, no sign-up, and what you type into the practice sheets stays in your browser.";

export const metadata: Metadata = {
  title: `${TITLE} | ${SITE_NAME}`,
  description: DESCRIPTION,
  alternates: { canonical: "/privacy" },
};

const SECTIONS: [string, string][] = [
  ["What stays in your browser", "The practice sheets, the formula challenge and the search run entirely in your browser. What you type there is not sent to us or saved."],
  ["What we collect", "We do not ask for your name, email or any account. We do not run advertising or analytics scripts. Our hosting provider keeps standard server logs, such as IP address, the page requested and the time, to run and secure the site."],
  ["Cookies", "This site does not set cookies of its own."],
  ["Downloads", "Practice files are ordinary files. We do not track who downloads them."],
  ["Other services", "Video thumbnails load from Google's servers, and our video list comes from YouTube's public feed, which our server fetches without any visitor information. Instagram and YouTube links take you to those services, where their own privacy policies apply."],
  ["Changes", "If this changes, for example if we add analytics, we will update this page and its date before it takes effect."],
];

export default function PrivacyPage() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="mx-auto max-w-3xl px-4 py-12 sm:py-20">
        <h1 className="display text-4xl sm:text-6xl">{TITLE}</h1>
        <p className="mt-4 text-sm text-muted">Last updated 25 December 2026</p>
        <p className="mt-6 rounded-3xl bg-brand-tint p-6 text-xl leading-relaxed">
          Short version: no accounts, no sign-up, no tracking scripts. What you type into the practice sheets stays in your browser.
        </p>
        {SECTIONS.map(([heading, body]) => (
          <section key={heading} className="mt-10">
            <h2 className="text-2xl font-semibold tracking-tight">{heading}</h2>
            <p className="mt-3 text-lg leading-relaxed text-muted">{body}</p>
          </section>
        ))}
        <p className="mt-12 text-lg text-muted">
          Questions about this page? Use the{" "}
          <Link href="/contact" className="font-medium text-brand underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand">contact page</Link>.
        </p>
      </main>
      <SiteFooter />
    </>
  );
}
