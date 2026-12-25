import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import FaqList from "@/components/FaqList";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { SocialButtons } from "@/components/SocialLinks";
import { GUIDES, getGuide, type Guide } from "@/lib/guides";
import { SITE_NAME, SITE_URL } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

const ring = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";
const press = "transition-transform duration-100 active:scale-[0.97]";
const dateFmt = new Intl.DateTimeFormat("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const guide = getGuide((await params).slug);
  if (!guide) return {};
  const url = `/guides/${guide.slug}`;
  return {
    title: `${guide.metaTitle} | ${SITE_NAME}`,
    description: guide.description,
    alternates: { canonical: url },
    openGraph: { type: "article", url, title: guide.metaTitle, description: guide.description, modifiedTime: guide.modified },
    twitter: { card: "summary_large_image", title: guide.metaTitle, description: guide.description },
  };
}

function structuredData(g: Guide) {
  const url = `${SITE_URL}/guides/${g.slug}`;
  const org = { "@type": "Organization", name: SITE_NAME, url: SITE_URL, logo: { "@type": "ImageObject", url: `${SITE_URL}/logo.png` } };
  const data: object[] = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: g.title,
      description: g.description,
      dateModified: g.modified,
      datePublished: g.modified,
      author: org,
      publisher: org,
      mainEntityOfPage: url,
      image: `${SITE_URL}/opengraph-image`,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Guides", item: `${SITE_URL}/guides` },
        { "@type": "ListItem", position: 3, name: g.title, item: url },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: g.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
    },
  ];
  const howTo = g.sections.find((s) => s.steps);
  if (howTo?.steps) {
    data.push({
      "@context": "https://schema.org",
      "@type": "HowTo",
      name: g.title,
      description: g.answer,
      step: howTo.steps.map((text, i) => ({ "@type": "HowToStep", position: i + 1, text })),
    });
  }
  return data;
}

export default async function GuidePage({ params }: Props) {
  const guide = getGuide((await params).slug);
  if (!guide) notFound();
  const related = GUIDES.filter((g) => g.slug !== guide.slug).slice(0, 3);

  return (
    <>
      <SiteHeader />
      <main id="main" className="mx-auto max-w-3xl px-4 py-8 sm:py-16">
        <nav aria-label="Breadcrumb" className="text-sm text-muted">
          <Link href="/" className="hover:text-ink">Home</Link> <span aria-hidden>/</span>{" "}
          <Link href="/guides" className="hover:text-ink">Guides</Link>
        </nav>
        <article>
          <h1 className="display mt-4 text-4xl sm:text-5xl">{guide.title}</h1>
          <p className="mt-3 text-sm text-muted">Updated {dateFmt.format(new Date(guide.modified))} · by {SITE_NAME}</p>

          <section aria-label="Quick answer" className="mt-8 rounded-3xl bg-brand-tint p-6 sm:p-8">
            <p className="text-sm font-semibold uppercase tracking-wide text-brand">Quick answer</p>
            <p className="mt-2 text-lg leading-relaxed sm:text-xl">{guide.answer}</p>
          </section>

          {guide.sections.map((s) => (
            <section key={s.heading} className="mt-12">
              <h2 className="text-2xl font-semibold tracking-tight">{s.heading}</h2>
              {s.paragraphs?.map((p) => (
                <p key={p} className="mt-3 text-lg leading-relaxed text-muted">{p}</p>
              ))}
              {s.steps && (
                <ol className="mt-4 space-y-3">
                  {s.steps.map((step, i) => (
                    <li key={step} className="flex gap-3 text-lg leading-relaxed">
                      <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-brand text-sm font-semibold text-white">{i + 1}</span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              )}
              {s.code && (
                <pre className="mt-4 overflow-x-auto rounded-2xl bg-ink p-4 font-mono text-sm leading-relaxed text-white sm:text-base">
                  <code>{s.code}</code>
                </pre>
              )}
              {s.table && (
                <div className="mt-4 overflow-x-auto rounded-2xl ring-1 ring-black/10">
                  <table className="w-full min-w-[28rem] text-left text-base">
                    <thead className="bg-brand-tint text-sm">
                      <tr>{s.table.head.map((h) => <th key={h} scope="col" className="px-4 py-3 font-semibold">{h}</th>)}</tr>
                    </thead>
                    <tbody>
                      {s.table.rows.map((row) => (
                        <tr key={row[0]} className="border-t border-black/10">
                          {row.map((cell, i) => (
                            <td key={i} className={`px-4 py-3 ${i === 0 ? "font-medium" : "text-muted"}`}>{cell}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          ))}

          <section className="mt-14 rounded-3xl bg-soft p-6 sm:p-8">
            <h2 className="text-2xl font-semibold tracking-tight">Practise this yourself</h2>
            <p className="mt-2 text-lg text-muted">Download the free workbook with tasks, a Practice tab and an Answers tab.</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a href={`/sheets/${guide.sheet.file}`} download className={`flex min-h-12 items-center rounded-full bg-brand px-6 font-medium text-white hover:bg-brand-dark ${press} ${ring}`}>
                Download {guide.sheet.label}
              </a>
            </div>
            <SocialButtons className="mt-3" />
          </section>

          <section className="mt-14">
            <h2 className="text-2xl font-semibold tracking-tight">Frequently asked questions</h2>
            <FaqList items={guide.faq} />
          </section>
        </article>

        <aside className="mt-14">
          <h2 className="text-xl font-semibold tracking-tight">More Excel guides</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-3">
            {related.map((g) => (
              <li key={g.slug}>
                <Link href={`/guides/${g.slug}`} className={`block h-full rounded-2xl bg-soft p-4 font-medium leading-snug ${press} ${ring}`}>
                  {g.title}
                </Link>
              </li>
            ))}
          </ul>
        </aside>

        {structuredData(guide).map((d, i) => (
          <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(d).replace(/</g, "\\u003c") }} />
        ))}
      </main>
      <SiteFooter />
    </>
  );
}
