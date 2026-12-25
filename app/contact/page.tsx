import type { Metadata } from "next";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { SocialButtons } from "@/components/SocialLinks";
import { CONTACT_EMAIL, SITE_NAME } from "@/lib/site";

const TITLE = "Contact";
const DESCRIPTION = "Report a mistake, ask an Excel question or suggest a lesson. Reach EasyExcelClass on YouTube or Instagram.";

export const metadata: Metadata = {
  title: `${TITLE} | ${SITE_NAME}`,
  description: DESCRIPTION,
  alternates: { canonical: "/contact" },
};

const REPORT_TIPS = [
  "The page address or lesson name.",
  "The formula you typed, and what you expected to see.",
  "What Excel showed instead, including any error such as #NAME? or #N/A.",
  "Your Excel version, and whether you use Windows, Mac or the web app.",
];

export default function ContactPage() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="mx-auto max-w-3xl px-4 py-12 sm:py-20">
        <h1 className="display text-4xl sm:text-6xl">{TITLE}</h1>
        <p className="mt-5 text-xl leading-relaxed text-muted">
          Found a mistake, have an Excel question, or want a lesson on something? Message us on either channel.
        </p>
        <SocialButtons className="mt-8" />
        {CONTACT_EMAIL && (
          <p className="mt-6 text-lg text-muted">
            Email: <a href={`mailto:${CONTACT_EMAIL}`} className="font-medium text-brand underline">{CONTACT_EMAIL}</a>
          </p>
        )}
        <p className="mt-6 text-muted">The fastest way is a comment on a video or a direct message on Instagram.</p>

        <section className="mt-14 rounded-3xl bg-soft p-6 sm:p-8">
          <h2 className="text-2xl font-semibold tracking-tight">Reporting a mistake?</h2>
          <p className="mt-2 text-lg text-muted">Please include:</p>
          <ul className="mt-3 list-disc space-y-2 pl-6 text-lg text-muted">
            {REPORT_TIPS.map((t) => <li key={t}>{t}</li>)}
          </ul>
          <p className="mt-4 text-muted">We fix confirmed mistakes and list them on the About page.</p>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
