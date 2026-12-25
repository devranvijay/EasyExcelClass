import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CopyButton from "@/components/CopyButton";
import FaqList from "@/components/FaqList";
import LiveSheet from "@/components/LiveSheet";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { SocialButtons } from "@/components/SocialLinks";
import { LESSONS, getLesson, type Lesson } from "@/lib/lessons";
import { SITE_NAME, SITE_URL } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

const ring = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";
const press = "transition-transform duration-100 active:scale-[0.97]";
const dateFmt = new Intl.DateTimeFormat("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });

export function generateStaticParams() {
  return LESSONS.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lesson = getLesson((await params).slug);
  if (!lesson) return {};
  const url = `/fix/${lesson.slug}`;
  return {
    title: `${lesson.metaTitle} | ${SITE_NAME}`,
    description: lesson.description,
    alternates: { canonical: url },
    openGraph: { type: "article", url, title: lesson.metaTitle, description: lesson.description, modifiedTime: lesson.modified },
    twitter: { card: "summary_large_image", title: lesson.metaTitle, description: lesson.description },
  };
}

function structuredData(l: Lesson) {
  const url = `${SITE_URL}/fix/${l.slug}`;
  const org = { "@type": "Organization", name: SITE_NAME, url: SITE_URL, logo: { "@type": "ImageObject", url: `${SITE_URL}/logo.png` } };
  return [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: l.title,
      description: l.description,
      dateModified: l.modified,
      datePublished: l.modified,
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
        { "@type": "ListItem", position: 2, name: "Lessons", item: `${SITE_URL}/fix` },
        { "@type": "ListItem", position: 3, name: l.title, item: url },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: l.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
    },
  ];
}

export default async function LessonPage({ params }: Props) {
  const lesson = getLesson((await params).slug);
  if (!lesson) notFound();
  const more = LESSONS.filter((l) => l.slug !== lesson.slug).slice(0, 3);

  return (
    <>
      <SiteHeader />
      <main id="main" className="mx-auto max-w-3xl px-4 py-8 sm:py-16">
        <nav aria-label="Breadcrumb" className="text-sm text-muted">
          <Link href="/" className="hover:text-ink">Home</Link> <span aria-hidden>/</span>{" "}
          <Link href="/fix" className="hover:text-ink">Lessons</Link>
        </nav>

        <article>
          <h1 className="display mt-4 text-4xl sm:text-5xl">{lesson.title}</h1>
          <p className="mt-3 text-sm text-muted">
            Works in: {lesson.needs} · Updated {dateFmt.format(new Date(lesson.modified))}
          </p>

          <section aria-label="The problem" className="mt-8 rounded-3xl bg-soft p-6 sm:p-8">
            <p className="text-sm font-semibold uppercase tracking-wide text-muted">The problem</p>
            <p className="mt-2 text-lg leading-relaxed sm:text-xl">&ldquo;{lesson.problem}&rdquo;</p>
          </section>

          <section aria-label="The answer" className="mt-6 rounded-3xl bg-ink p-6 text-white sm:p-8">
            <p className="text-sm font-semibold uppercase tracking-wide text-brand-light">The answer</p>
            <p className="mt-3 text-lg leading-relaxed text-white/85">{lesson.answer}</p>
            <pre className="mt-4 overflow-x-auto rounded-2xl bg-white/10 p-4 font-mono text-lg sm:text-xl"><code>{lesson.formula}</code></pre>
            <div className="mt-4"><CopyButton text={lesson.formula} /></div>
          </section>

          <section className="mt-12">
            <h2 className="text-2xl font-semibold tracking-tight">Try it yourself</h2>
            <p className="mt-2 text-lg text-muted">This sheet is live. Change any number and watch the formulas update.</p>
            <div className="mt-5">
              <LiveSheet {...lesson.sheet} />
            </div>
          </section>

          <section className="mt-12">
            <h2 className="text-2xl font-semibold tracking-tight">Each part explained</h2>
            <dl className="mt-4 divide-y divide-black/10 border-y border-black/10">
              {lesson.parts.map(([piece, text]) => (
                <div key={piece} className="grid gap-1 py-4 sm:grid-cols-[10rem_1fr] sm:gap-6">
                  <dt className="font-mono text-base font-semibold text-brand">{piece}</dt>
                  <dd className="text-lg text-muted">{text}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="mt-12">
            <h2 className="text-2xl font-semibold tracking-tight">When it does not work</h2>
            <dl className="mt-4 space-y-5">
              {lesson.breaks.map(([symptom, fix]) => (
                <div key={symptom}>
                  <dt className="font-semibold">{symptom}</dt>
                  <dd className="mt-1 text-lg text-muted">{fix}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="mt-12">
            <h2 className="text-2xl font-semibold tracking-tight">Older versions of Excel</h2>
            <p className="mt-3 text-lg text-muted">{lesson.older}</p>
          </section>

          <section className="mt-14 rounded-3xl bg-brand-tint p-6 sm:p-8">
            <h2 className="text-2xl font-semibold tracking-tight">Practise with a free file</h2>
            <p className="mt-2 text-lg text-muted">Tasks, a Practice tab and an Answers tab. No sign-up.</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a href={`/sheets/${lesson.file.file}`} download className={`flex min-h-12 items-center rounded-full bg-brand px-6 font-medium text-white hover:bg-brand-dark ${press} ${ring}`}>
                Download {lesson.file.label}
              </a>
            </div>
            <SocialButtons className="mt-3" />
          </section>

          <section className="mt-14">
            <h2 className="text-2xl font-semibold tracking-tight">Questions people ask</h2>
            <FaqList items={lesson.faq} />
          </section>
        </article>

        <aside className="mt-14">
          <h2 className="text-xl font-semibold tracking-tight">More problems solved</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-3">
            {more.map((l) => (
              <li key={l.slug}>
                <Link href={`/fix/${l.slug}`} className={`block h-full rounded-2xl bg-soft p-4 font-medium leading-snug ${press} ${ring}`}>
                  {l.title}
                </Link>
              </li>
            ))}
          </ul>
        </aside>

        {structuredData(lesson).map((d, i) => (
          <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(d).replace(/</g, "\\u003c") }} />
        ))}
      </main>
      <SiteFooter />
    </>
  );
}
