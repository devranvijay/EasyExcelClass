import type { Metadata } from "next";
import LinkList from "@/components/LinkList";
import PageHeader from "@/components/PageHeader";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { GUIDES } from "@/lib/guides";
import { SITE_NAME, SITE_URL } from "@/lib/site";

const TITLE = "Excel Guides and Tutorials";
const DESCRIPTION =
  "Step-by-step Excel guides: VLOOKUP vs XLOOKUP, remove duplicates, pivot tables, shortcuts, EMI calculation, IF function and interview questions.";

export const metadata: Metadata = {
  title: `${TITLE} | ${SITE_NAME}`,
  description: DESCRIPTION,
  alternates: { canonical: "/guides" },
  openGraph: { type: "website", url: "/guides", title: `${TITLE} | ${SITE_NAME}`, description: DESCRIPTION },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: TITLE,
  description: DESCRIPTION,
  url: `${SITE_URL}/guides`,
  mainEntity: {
    "@type": "ItemList",
    itemListElement: GUIDES.map((g, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: `${SITE_URL}/guides/${g.slug}`,
      name: g.title,
    })),
  },
};

export default function GuidesIndex() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <PageHeader
          title={TITLE}
          description="Short, practical answers with the exact formulas and steps. Each guide comes with a free practice workbook."
        />
        <div className="mx-auto max-w-6xl px-4 py-10 sm:py-14">
          <LinkList
            labels={["Guide", "Practice file"]}
            items={GUIDES.map((g) => ({
              href: `/guides/${g.slug}`,
              title: g.title,
              description: g.description,
              aside: g.sheet.label,
              action: "Read",
            }))}
          />
        </div>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      </main>
      <SiteFooter />
    </>
  );
}
