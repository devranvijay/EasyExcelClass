import Image from "next/image";
import Hero from "@/components/Hero";
import { Reveal } from "@/components/Motion";
import SubscribePill from "@/components/SubscribePill";
import { FAQ, INSTAGRAM, YOUTUBE, YOUTUBE_SUBSCRIBE } from "@/lib/site";
import CountUp from "@/components/CountUp";
import VideoRail from "@/components/VideoRail";
import { SHEETS } from "@/lib/sheets";
import { getVideos } from "@/lib/youtube";
import Playground from "./Playground";

const NAV = [
  ["Sheets", "#sheets"],
  ["Lessons", "#lessons"],
  ["Learn", "#learn"],
  ["Practice", "#practice"],
  ["FAQ", "#faq"],
];

const BENTO: { title: string; text: string; span: string; tone: string }[] = [
  { title: "Short lessons. Real skills.", text: "Every video does one thing: a formula, a shortcut, a trick. Watch on a coffee break and use it at work the same day.", span: "lg:col-span-2", tone: "bg-brand text-white" },
  { title: "Practice that sticks", text: "Write real formulas and get instant feedback, right here in your browser.", span: "", tone: "bg-soft" },
  { title: "Real-world sheets", text: "Sales, finance and HR examples, not toy data.", span: "", tone: "bg-soft" },
  { title: "Zero to dashboards", text: "A clear path from your first SUM to pivot tables, charts and one-page dashboards.", span: "lg:col-span-2", tone: "bg-brand-tint" },
];

const PATH = [
  ["Foundations", "Cells, formatting, shortcuts, clean data entry."],
  ["Essential formulas", "SUM, IF, COUNTIF, VLOOKUP, XLOOKUP, text and dates."],
  ["Data cleaning", "Duplicates, split columns, Power Query basics."],
  ["Pivot tables & charts", "Summarise thousands of rows in minutes."],
  ["Dashboards", "Slicers, charts and KPIs on one page."],
  ["Automation", "Macros and templates that save hours."],
];

const press = "transition-transform duration-100 active:scale-[0.97]";
const ring = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";

async function Lessons() {
  const videos = await getVideos();
  const totalViews = videos.reduce((sum, v) => sum + v.views, 0);
  const stats: [number, string][] = [
    [videos.length, "recent uploads"],
    [videos.filter((v) => v.isShort).length, "Shorts"],
    [totalViews, "views on recent uploads"],
  ];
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
    <section id="lessons" className="scroll-mt-16 bg-white py-24">
      <div className="mx-auto max-w-6xl px-4">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="display text-4xl sm:text-5xl">Latest from the channel.</h2>
              <p className="mt-3 max-w-lg text-lg text-muted">Fresh Excel lessons and Shorts, straight from YouTube.</p>
            </div>
            <a href={YOUTUBE_SUBSCRIBE} target="_blank" rel="noopener" className={`rounded-full bg-brand px-6 py-2.5 font-medium text-white hover:bg-brand-dark ${press} ${ring}`}>
              Subscribe
            </a>
          </div>
        </Reveal>
      </div>
      <div className="mt-10">
        {videos.length > 0 ? (
          <>
            <dl className="mx-auto mb-10 grid max-w-3xl grid-cols-3 gap-4 px-4 text-center">
              {stats.map(([n, label]) => (
                <div key={label} className="flex flex-col">
                  <dt className="order-2 mt-1 text-sm text-muted">{label}</dt>
                  <dd className="display text-4xl text-brand sm:text-5xl"><CountUp value={n} /></dd>
                </div>
              ))}
            </dl>
            <VideoRail videos={videos} />
          </>
        ) : (
          <p className="px-4 text-center text-muted">
            Watch all lessons on{" "}
            <a href={YOUTUBE} target="_blank" rel="noopener" className="font-medium text-brand underline">our YouTube channel</a>.
          </p>
        )}
      </div>
      {videos.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
      )}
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
      <header className="glass sticky top-0 z-40 bg-white/72 backdrop-blur-xl [backdrop-filter:blur(20px)_saturate(180%)]">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
          <a href="#" className={`flex items-center gap-2 font-semibold tracking-tight ${ring} rounded-lg`}>
            <Image src="/logo.png" alt="" width={28} height={28} className="rounded-md" priority />
            EasyExcelClass
          </a>
          <nav aria-label="Main" className="hidden gap-8 text-sm text-muted md:flex">
            {NAV.map(([label, href]) => (
              <a key={href} href={href} className="transition-colors hover:text-ink">{label}</a>
            ))}
          </nav>
          <a href={YOUTUBE_SUBSCRIBE} target="_blank" rel="noopener" className={`rounded-full bg-brand px-4 py-1.5 text-sm font-medium text-white hover:bg-brand-dark ${press} ${ring}`}>
            Subscribe
          </a>
        </div>
      </header>

      <main>
        <Hero />

        <section id="learn" className="mx-auto max-w-6xl scroll-mt-16 px-4 py-28">
          <Reveal>
            <h2 className="display max-w-2xl text-4xl sm:text-5xl">Learn Excel the way it should be taught.</h2>
          </Reveal>
          <div className="mt-12 grid gap-4 lg:grid-cols-3">
            {BENTO.map((b, i) => (
              <Reveal key={b.title} delay={i * 0.06} className={b.span}>
                <div className={`h-full rounded-3xl p-8 sm:p-10 ${b.tone}`}>
                  <h3 className="text-2xl font-semibold tracking-tight">{b.title}</h3>
                  <p className={`mt-3 text-lg leading-snug ${b.tone.includes("text-white") ? "text-white/85" : "text-muted"}`}>{b.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="sheets" className="scroll-mt-16 bg-soft py-28">
          <div className="mx-auto max-w-6xl px-4">
            <Reveal>
              <h2 className="display max-w-2xl text-4xl sm:text-5xl">Free practice sheets.</h2>
              <p className="mt-4 max-w-xl text-lg text-muted">
                Download, practice, check. Every workbook has a task list, a Practice tab with yellow cells to fill, and an Answers tab with the working formulas.
              </p>
            </Reveal>
            <div className="mt-12 grid gap-4 md:grid-cols-3">
              {SHEETS.map((s, i) => (
                <Reveal key={s.file} delay={i * 0.06}>
                  <article className="flex h-full flex-col rounded-3xl bg-white p-8 ring-1 ring-black/5">
                    <span className="w-fit rounded-full bg-brand-tint px-3 py-1 text-xs font-medium text-brand">{s.level}</span>
                    <h3 className="mt-4 text-2xl font-semibold tracking-tight">{s.title}</h3>
                    <p className="mt-2 text-muted">{s.blurb}</p>
                    <ul className="mt-5 flex flex-wrap gap-2" aria-label="Functions you will practice">
                      {s.skills.map((f) => (
                        <li key={f} className="rounded-md bg-soft px-2 py-1 font-mono text-xs">{f}</li>
                      ))}
                    </ul>
                    <a
                      href={`/sheets/${s.file}`}
                      download
                      className={`mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-brand px-6 py-2.5 font-medium text-white hover:bg-brand-dark ${press} ${ring}`}
                    >
                      Download .xlsx
                    </a>
                  </article>
                </Reveal>
              ))}
            </div>
            <Reveal>
              <p className="mt-8 text-sm text-muted">
                New sheets drop with every lesson. Follow{" "}
                <a href={INSTAGRAM} target="_blank" rel="noopener" className="font-medium text-brand underline">@easyexcelclass</a>{" "}
                on Instagram and{" "}
                <a href={YOUTUBE_SUBSCRIBE} target="_blank" rel="noopener" className="font-medium text-brand underline">subscribe on YouTube</a>.
                XLOOKUP needs Excel 2021 or Microsoft 365.
              </p>
            </Reveal>
          </div>
        </section>

        <Lessons />

        <section className="bg-soft py-28">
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

        <section id="practice" className="mx-auto grid max-w-6xl scroll-mt-16 items-center gap-12 px-4 py-28 lg:grid-cols-2">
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

        <section id="faq" className="mx-auto max-w-3xl scroll-mt-16 px-4 pb-28">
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
            <div className="mx-auto max-w-6xl rounded-[2rem] bg-ink px-6 py-20 text-center text-white">
              <h2 className="display mx-auto max-w-2xl text-4xl sm:text-6xl">Become the Excel person on your team.</h2>
              <p className="mx-auto mt-5 max-w-md text-lg text-white/70">Subscribe for new lessons every week. Free, always.</p>
              <div className="mt-9 flex flex-wrap justify-center gap-3">
                <a href={YOUTUBE_SUBSCRIBE} target="_blank" rel="noopener" className={`rounded-full bg-brand px-7 py-3 text-lg font-medium text-white hover:bg-brand-light ${press} focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white`}>
                  Subscribe on YouTube
                </a>
                {INSTAGRAM && (
                  <a href={INSTAGRAM} target="_blank" rel="noopener" className={`rounded-full border border-white/30 px-7 py-3 text-lg font-medium hover:bg-white/10 ${press} focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white`}>
                    Follow on Instagram
                  </a>
                )}
              </div>
            </div>
          </Reveal>
        </section>
      </main>

      <footer className="border-t border-black/10 py-8 text-sm text-muted">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4">
          <span className="flex items-center gap-2">
            <Image src="/logo.png" alt="" width={20} height={20} className="rounded" />
            © 2026 EasyExcelClass
          </span>
          <span className="flex gap-6">
            <a href={YOUTUBE} target="_blank" rel="noopener" className="hover:text-ink">YouTube</a>
            {INSTAGRAM && <a href={INSTAGRAM} target="_blank" rel="noopener" className="hover:text-ink">Instagram</a>}
            <a href="#" className="hover:text-ink">Back to top</a>
          </span>
        </div>
      </footer>

      <SubscribePill />
    </>
  );
}
