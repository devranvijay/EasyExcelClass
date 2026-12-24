"use client";

import { AnimatePresence, MotionConfig, motion } from "motion/react";
import Image from "next/image";
import { useState } from "react";
import type { Video } from "@/lib/youtube";
import { SPRING } from "./Motion";

type Filter = "all" | "video" | "short";
const TABS: [Filter, string][] = [
  ["all", "All"],
  ["video", "Videos"],
  ["short", "Shorts"],
];

const date = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });
const compact = new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 });
const ring = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";

export default function VideoRail({ videos }: { videos: Video[] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const shown = videos.filter((v) => filter === "all" || (filter === "short") === v.isShort);

  return (
    <MotionConfig reducedMotion="user">
      <div role="tablist" aria-label="Filter lessons" className="mx-auto flex w-fit gap-1 rounded-full bg-soft p-1">
        {TABS.map(([key, label]) => (
          <button
            key={key}
            role="tab"
            aria-selected={filter === key}
            onClick={() => setFilter(key)}
            className={`relative rounded-full px-5 py-1.5 text-sm font-medium transition-colors ${ring} ${filter === key ? "text-ink" : "text-muted hover:text-ink"}`}
          >
            {filter === key && (
              <motion.span layoutId="tab-pill" transition={SPRING} className="absolute inset-0 rounded-full bg-white shadow-sm" />
            )}
            <span className="relative">{label}</span>
          </button>
        ))}
      </div>

      <div className="mt-10 flex snap-x gap-5 overflow-x-auto px-4 pb-4 [scrollbar-width:none] sm:px-[max(1rem,calc((100vw-72rem)/2+1rem))]">
        <AnimatePresence mode="popLayout" initial={false}>
          {shown.map((v) => (
            <motion.a
              key={v.id}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={SPRING}
              href={v.url}
              target="_blank"
              rel="noopener"
              className={`group w-72 shrink-0 snap-start rounded-2xl sm:w-80 ${ring}`}
            >
              <div className="relative aspect-video overflow-hidden rounded-2xl bg-soft ring-1 ring-black/5">
                <Image src={v.thumb} alt="" fill sizes="320px" className="object-cover transition-transform duration-500 group-hover:scale-[1.04]" />
                <span className="absolute left-3 top-3 rounded-full bg-black/60 px-2.5 py-1 text-xs font-medium text-white backdrop-blur">
                  {v.isShort ? "Short" : "Video"}
                </span>
                <span className="absolute inset-0 grid place-items-center opacity-0 transition-opacity group-hover:opacity-100" aria-hidden>
                  <span className="grid size-14 place-items-center rounded-full bg-white/90 text-brand shadow-lg">▶</span>
                </span>
              </div>
              <h3 className="mt-3 line-clamp-2 font-medium leading-snug">{v.title}</h3>
              <p className="mt-1 text-sm text-muted">
                {compact.format(v.views)} views · {date.format(new Date(v.published))}
              </p>
            </motion.a>
          ))}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
