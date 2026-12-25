import type { Metadata } from "next";
import LinkList from "@/components/LinkList";
import PageHeader from "@/components/PageHeader";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { LESSONS } from "@/lib/lessons";
import { SITE_NAME, SITE_URL } from "@/lib/site";

const TITLE = "Excel Problems, Solved";
const DESCRIPTION =
  "Hands-on Excel lessons for real office problems. Each one has the answer first, a live sheet to try it in, the common errors and a free practice file.";

export const metadata: Metadata = {
  title: `${TITLE} | ${SITE_NAME}`,
  description: DESCRIPTION,
  alternates: { canonical: "/fix" },
  openGraph: { type: "website", url: "/fix", title: `${TITLE} | ${SITE_NAME}`, description: DESCRIPTION },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: TITLE,
  description: DESCRIPTION,
  url: `${SITE_URL}/fix`,
  mainEntity: {
    "@type": "ItemList",
    itemListElement: LESSONS.map((l, i) => ({ "@type": "ListItem", position: i + 1, url: `${SITE_URL}/fix/${l.slug}`, name: l.title })),
  },
};

export default function LessonsIndex() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <PageHeader
          title={TITLE}
          description="One real office problem per page. Type the formula in a live sheet, check your answer, then download the practice file."
        />
        <div className="mx-auto max-w-6xl px-4 py-10 sm:py-14">
          <LinkList
            labels={["Problem", "Formula"]}
            items={LESSONS.map((l) => ({
              href: `/fix/${l.slug}`,
              title: l.title,
              description: l.short,
              aside: l.formula,
              asideMono: true,
              action: "Try it",
            }))}
          />
        </div>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      </main>
      <SiteFooter />
    </>
  );
}
