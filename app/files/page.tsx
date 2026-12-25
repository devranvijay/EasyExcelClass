import type { Metadata } from "next";
import FilesBrowser from "@/components/FilesBrowser";
import PageHeader from "@/components/PageHeader";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { SHEETS } from "@/lib/sheets";
import { SITE_NAME, SITE_URL } from "@/lib/site";

const TITLE = "Free Excel Practice Files";
const DESCRIPTION =
  "Download free Excel practice workbooks: shortcuts, formulas, lookups, pivot tables, loan EMI and interview prep. Each has tasks, a Practice tab and an Answers tab. No sign-up.";

export const metadata: Metadata = {
  title: `${TITLE} (.xlsx) | ${SITE_NAME}`,
  description: DESCRIPTION,
  alternates: { canonical: "/files" },
  openGraph: { type: "website", url: "/files", title: `${TITLE} | ${SITE_NAME}`, description: DESCRIPTION },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: TITLE,
  description: DESCRIPTION,
  url: `${SITE_URL}/files`,
  mainEntity: {
    "@type": "ItemList",
    itemListElement: SHEETS.map((s, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "DigitalDocument",
        name: s.title,
        description: s.blurb,
        encodingFormat: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        url: `${SITE_URL}/sheets/${s.file}`,
        isAccessibleForFree: true,
      },
    })),
  },
};

export default function FilesPage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <PageHeader
          title={TITLE}
          description="Every workbook is free and needs no account. Fill the yellow cells on the Practice tab, then compare with the Answers tab."
        />
        <div className="mx-auto max-w-6xl px-4 py-10 sm:py-14">
          <FilesBrowser />
        </div>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      </main>
      <SiteFooter />
    </>
  );
}
