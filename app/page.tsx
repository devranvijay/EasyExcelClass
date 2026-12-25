import Link from "next/link";
import FileList from "@/components/FileList";
import Hero from "@/components/Hero";
import LinkList from "@/components/LinkList";
import { Reveal } from "@/components/Motion";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { SocialButtons, SocialIconLinks } from "@/components/SocialLinks";
import VideoRail from "@/components/VideoRail";
import { GUIDES } from "@/lib/guides";
import { LESSONS } from "@/lib/lessons";
import { SHEETS } from "@/lib/sheets";
import { FAQ, INSTAGRAM, YOUTUBE_SUBSCRIBE } from "@/lib/site";
import { getVideos } from "@/lib/youtube";
import Playground from "./Playground";

const PATH = [
  ["Foundations", "Cells, formatting, shortcuts, clean data entry."],
  ["Essential formulas", "SUM, IF, COUNTIF, VLOOKUP, XLOOKUP, text and dates."],
  ["Data cleaning", "Duplicates, split columns, Power Query basics."],
  ["Pivot tables & charts", "Summarise thousands of rows in minutes."],
  ["Dashboards", "Slicers, charts and KPIs on one page."],
  ["Automation", "Macros and templates that save hours."],
];

const ring = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";

// A near-empty video row looks unfinished, so the section appears once the channel has enough uploads.
const MIN_VIDEOS = 3;

async function Lessons() {
  const videos = await getVideos();
  if (videos.length < MIN_VIDEOS) return null;
  const jsonLd = videos.map((v) => ({
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: v.title,
    description: v.title,
    thumbnailUrl: v.thumb,
    uploadDate: v.published,
    embedUrl: `https://www.youtube.com/embed/${v.id}`,
    contentUrl: v.url,
  }));

  return (
    <section id="lessons" className="scroll-mt-16 bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="display text-4xl sm:text-5xl">Latest from the channel.</h2>
              <p className="mt-3 max-w-lg text-lg text-muted">Fresh Excel lessons and Shorts, straight from YouTube.</p>
            </div>
            <SocialIconLinks />
          </div>
        </Reveal>
      </div>
      <div className="mt-10">
        <VideoRail videos={videos} />
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
    </section>
  );
}

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.map(([q, a]) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
};

export default function Home() {
  return (
    <>
      <SiteHeader />

      <main id="main">
        <Hero />

        <section id="learn" className="mx-auto max-w-6xl scroll-mt-16 px-4 py-16 sm:py-28">
          <Reveal>
            <h2 className="display max-w-2xl text-4xl sm:text-5xl">Popular Excel problems, solved.</h2>
            <p className="mt-4 max-w-xl text-lg text-muted">Pick a problem. See the formula, type it into a live sheet and get it checked.</p>
          </Reveal>
          <Reveal delay={0.05} className="mt-10">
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
          </Reveal>
          <p className="mt-8">
            <Link href="/fix" className={`font-medium text-brand underline ${ring}`}>See all problems</Link>
            {" · "}
            <Link href="/files" className={`font-medium text-brand underline ${ring}`}>Free practice files</Link>
          </p>
        </section>

        <section id="sheets" className="pattern-light pattern-fade scroll-mt-16 bg-soft py-16 sm:py-28">
          <div className="mx-auto max-w-6xl px-4">
            <Reveal>
              <h2 className="display max-w-2xl text-4xl sm:text-5xl">Free practice sheets.</h2>
              <p className="mt-4 max-w-xl text-lg text-muted">
                Eight workbooks, ordered from first shortcuts to interview prep. Each has a task list, a Practice tab with yellow cells to fill, and an Answers tab with the working formulas.
              </p>
            </Reveal>
            <Reveal delay={0.05} className="mt-10 sm:mt-12">
              <FileList rows={SHEETS.map((sheet, i) => ({ sheet, n: i + 1 }))} />
            </Reveal>
            <Reveal>
              <p className="mt-8 text-sm text-muted">
                New sheets drop with every lesson. Follow on{" "}
                <a href={YOUTUBE_SUBSCRIBE} target="_blank" rel="noopener" className="font-medium text-brand underline">YouTube</a>{" "}
                or{" "}
                <a href={INSTAGRAM} target="_blank" rel="noopener" className="font-medium text-brand underline">Instagram</a>.
                XLOOKUP needs Excel 2021 or Microsoft 365.
              </p>
            </Reveal>
          </div>
        </section>

        <Lessons />

        <section id="guides" className="mx-auto max-w-6xl scroll-mt-16 px-4 py-16 sm:py-28">
          <Reveal>
            <h2 className="display max-w-2xl text-4xl sm:text-5xl">Excel questions, answered.</h2>
            <p className="mt-4 max-w-xl text-lg text-muted">Short guides with the exact formula or steps, and a practice workbook for each.</p>
          </Reveal>
          <Reveal delay={0.05} className="mt-10">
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
          </Reveal>
          <p className="mt-8">
            <Link href="/guides" className={`font-medium text-brand underline ${ring}`}>All guides</Link>
          </p>
        </section>

        <section className="bg-soft py-16 sm:py-28">
          <div className="mx-auto max-w-6xl px-4">
            <Reveal>
              <h2 className="display max-w-2xl text-4xl sm:text-5xl">Your path from beginner to pro.</h2>
            </Reveal>
            <ol className="mt-12 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
              {PATH.map(([t, d], i) => (
                <Reveal key={t} delay={(i % 3) * 0.06}>
                  <li className="border-t border-black/10 py-6">
                    <span className="font-mono text-sm font-medium text-brand">{String(i + 1).padStart(2, "0")}</span>
                    <h3 className="mt-2 text-xl font-semibold tracking-tight">{t}</h3>
                    <p className="mt-1 text-muted">{d}</p>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        <section id="practice" className="mx-auto grid max-w-6xl scroll-mt-16 items-center gap-12 px-4 py-16 sm:py-28 lg:grid-cols-2">
          <Reveal>
            <h2 className="display text-4xl sm:text-5xl">Don&apos;t just watch. Practice.</h2>
            <p className="mt-5 max-w-md text-lg text-muted">
              Type the formula, check it, and see right away if you got it. Finish the challenge and send it to a friend.
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <Playground />
          </Reveal>
        </section>

        <section id="faq" className="mx-auto max-w-3xl scroll-mt-16 px-4 pb-16 sm:pb-28">
          <Reveal>
            <h2 className="display text-4xl sm:text-5xl">Questions.</h2>
          </Reveal>
          <div className="mt-10 divide-y divide-black/10 border-y border-black/10">
            {FAQ.map(([q, a]) => (
              <details key={q} className="group py-5">
                <summary className={`flex cursor-pointer list-none items-center justify-between text-lg font-medium ${ring} rounded`}>
                  {q}
                  <span className="text-2xl text-brand transition-transform duration-300 group-open:rotate-45" aria-hidden>+</span>
                </summary>
                <p className="mt-3 text-lg text-muted">{a}</p>
              </details>
            ))}
          </div>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd).replace(/</g, "\\u003c") }}
          />
        </section>

        <section className="px-4 pb-24">
          <Reveal>
            <div className="pattern-dark pattern-fade mx-auto max-w-6xl rounded-[2rem] bg-ink px-6 py-14 text-center text-white sm:py-20">
              <h2 className="display mx-auto max-w-2xl text-4xl sm:text-6xl">Become the Excel person on your team.</h2>
              <p className="mx-auto mt-5 max-w-md text-lg text-white/70">Follow for new lessons and practice files. Free, always.</p>
              <SocialButtons tone="dark" className="mt-9 justify-center" />
            </div>
          </Reveal>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
