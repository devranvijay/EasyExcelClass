import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { SocialButtons } from "@/components/SocialLinks";
import { INSTAGRAM, SITE_NAME, SITE_URL, YOUTUBE } from "@/lib/site";

const TITLE = "About EasyExcelClass";
const DESCRIPTION =
  "EasyExcelClass teaches practical Excel for office work with free lessons, practice files and live formula examples. See how we check our formulas and handle corrections.";

export const metadata: Metadata = {
  title: `${TITLE} | ${SITE_NAME}`,
  description: DESCRIPTION,
  alternates: { canonical: "/about" },
  openGraph: { type: "website", url: "/about", title: `${TITLE} | ${SITE_NAME}`, description: DESCRIPTION },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  name: TITLE,
  url: `${SITE_URL}/about`,
  mainEntity: { "@type": "Organization", name: SITE_NAME, url: SITE_URL, sameAs: [YOUTUBE, INSTAGRAM].filter(Boolean) },
};

const link = "font-medium text-brand underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";

export default function AboutPage() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="mx-auto max-w-3xl px-4 py-12 sm:py-20">
        <h1 className="display text-4xl sm:text-6xl">{TITLE}</h1>
        <p className="mt-5 text-xl leading-relaxed text-muted">
          EasyExcelClass teaches practical Excel for office work. One real task at a time, with the answer first and a sheet you can try it in.
        </p>

        <section className="mt-12">
          <h2 className="text-2xl font-semibold tracking-tight">What you will find here</h2>
          <ul className="mt-4 space-y-3 text-lg text-muted">
            <li><Link href="/fix" className={link}>Problems solved</Link>: lessons with a live sheet that checks your formula.</li>
            <li><Link href="/files" className={link}>Free practice files</Link>: eight Excel workbooks with tasks, a Practice tab and an Answers tab.</li>
            <li><Link href="/guides" className={link}>Guides</Link>: short written answers to common Excel questions.</li>
            <li><Link href="/shortcuts" className={link}>Shortcuts</Link>: keys for Windows and Mac side by side.</li>
            <li>Videos and Shorts on YouTube, and updates on Instagram.</li>
          </ul>
          <p className="mt-4 text-lg text-muted">Everything is free. You do not need an account for any of it.</p>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-semibold tracking-tight">How we check the formulas</h2>
          <ul className="mt-4 space-y-3 text-lg text-muted">
            <li>The sample answer on every lesson page is checked automatically against the result it should give.</li>
            <li>The practice workbooks are recalculated with a separate formula engine to catch errors in the Answers tabs.</li>
            <li>When a function needs Excel 2021 or Microsoft 365, such as XLOOKUP, the page says so.</li>
          </ul>
          <p className="mt-4 text-lg text-muted">
            Excel can behave differently between versions and regional settings. If a formula does not work for you, tell us on the{" "}
            <Link href="/contact" className={link}>contact page</Link> with your Excel version.
          </p>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-semibold tracking-tight">Corrections</h2>
          <p className="mt-4 text-lg text-muted">
            If something here is wrong, we fix it and list the change below with its date.
          </p>
          <p className="mt-3 rounded-2xl bg-soft p-4 text-muted">No corrections so far.</p>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-semibold tracking-tight">Follow</h2>
          <p className="mt-4 text-lg text-muted">New lessons and practice files are announced on both channels.</p>
          <SocialButtons className="mt-5" />
        </section>

        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      </main>
      <SiteFooter />
    </>
  );
}
