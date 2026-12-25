import type { Metadata } from "next";
import ShortcutsTable from "@/components/ShortcutsTable";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { SocialButtons } from "@/components/SocialLinks";
import { SHORTCUTS } from "@/lib/shortcuts";
import { SITE_NAME, SITE_URL } from "@/lib/site";

const TITLE = "Excel Shortcuts for Windows and Mac";
const DESCRIPTION =
  "Excel keyboard shortcuts for Windows and Mac side by side, grouped by task: navigation, selection, editing, formulas, formatting and data. Search and filter.";

export const metadata: Metadata = {
  title: `${TITLE} | ${SITE_NAME}`,
  description: DESCRIPTION,
  alternates: { canonical: "/shortcuts" },
  openGraph: { type: "website", url: "/shortcuts", title: `${TITLE} | ${SITE_NAME}`, description: DESCRIPTION },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: TITLE,
  description: DESCRIPTION,
  url: `${SITE_URL}/shortcuts`,
  mainEntity: {
    "@type": "ItemList",
    numberOfItems: SHORTCUTS.length,
    itemListElement: SHORTCUTS.map((s, i) => ({ "@type": "ListItem", position: i + 1, name: `${s.action}: ${s.win} (Windows), ${s.mac} (Mac)` })),
  },
};

export default function ShortcutsPage() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="mx-auto max-w-5xl px-4 py-12 sm:py-20">
        <h1 className="display text-4xl sm:text-6xl">{TITLE}</h1>
        <p className="mt-4 max-w-2xl text-lg text-muted">
          Find a task, see the keys for both systems. Where Excel for Mac has no shortcut, the table tells you which ribbon menu to use.
        </p>
        <div className="mt-10">
          <ShortcutsTable />
        </div>

        <section className="mt-14 rounded-3xl bg-soft p-6 sm:p-8">
          <h2 className="text-xl font-semibold tracking-tight">Before you rely on a Mac shortcut</h2>
          <p className="mt-2 text-muted">
            Mac keys are for Microsoft 365 for Mac. Some depend on your keyboard settings, and laptops may need the Fn key. If one does not work for you, search for it in Excel&apos;s Help menu, then tell us on the contact page so we can fix it.
          </p>
        </section>

        <section className="mt-6 rounded-3xl bg-brand-tint p-6 sm:p-8">
          <h2 className="text-xl font-semibold tracking-tight">Practise them</h2>
          <p className="mt-2 text-muted">The free cheat sheet workbook has a progress tracker and a 12-question drill.</p>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <a
              href="/sheets/EasyExcelClass-shortcuts-cheat-sheet.xlsx"
              download
              className="flex min-h-12 items-center rounded-full bg-brand px-6 font-medium text-white transition-transform duration-100 hover:bg-brand-dark active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              Download the cheat sheet
            </a>
          </div>
        </section>

        <SocialButtons className="mt-10" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      </main>
      <SiteFooter />
    </>
  );
}
