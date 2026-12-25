"use client";

import { MotionConfig, motion } from "motion/react";
import { useMemo, useState } from "react";
import { SPRING } from "./Motion";
import { SHEETS } from "@/lib/sheets";
import FileList from "./FileList";

const LEVELS = ["All", "Beginner", "Intermediate", "Advanced"] as const;
type Level = (typeof LEVELS)[number];

const ring = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";

/** Filter and search all practice workbooks. */
export default function FilesBrowser() {
  const [level, setLevel] = useState<Level>("All");
  const [query, setQuery] = useState("");

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SHEETS.map((s, i) => ({ s, n: i + 1 })).filter(({ s }) => {
      if (level !== "All" && !s.level.includes(level)) return false;
      return !q || `${s.title} ${s.blurb} ${s.skills.join(" ")}`.toLowerCase().includes(q);
    });
  }, [level, query]);

  return (
    <MotionConfig reducedMotion="user">
    <div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div role="group" aria-label="Filter by level" className="-mx-4 flex gap-2 overflow-x-auto px-4 [scrollbar-width:none] sm:mx-0 sm:px-0">
          {LEVELS.map((l) => (
            <button
              key={l}
              type="button"
              aria-pressed={level === l}
              onClick={() => setLevel(l)}
              className={`relative min-h-10 shrink-0 rounded-full px-4 text-sm font-medium transition-[transform,color] duration-100 active:scale-[0.97] ${ring} ${level === l ? "text-white" : "bg-soft hover:bg-black/5"}`}
            >
              {level === l && <motion.span layoutId="files-level" transition={SPRING} className="absolute inset-0 rounded-full bg-brand" />}
              <span className="relative">{l}</span>
            </button>
          ))}
        </div>
        <label className="relative block sm:w-72">
          <span className="sr-only">Search practice files</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search VLOOKUP, pivot, EMI..."
            className="h-11 w-full rounded-full bg-soft px-5 text-base outline-none ring-1 ring-black/5 focus:ring-2 focus:ring-brand"
          />
        </label>
      </div>

      <p className="mt-6 text-sm text-muted" aria-live="polite">{shown.length} of {SHEETS.length} files</p>

      {shown.length === 0 ? (
        <p className="mt-10 text-lg text-muted">No file matches that. Try a function name like IF or XLOOKUP.</p>
      ) : (
        <div className="mt-4">
          <FileList rows={shown.map(({ s, n }) => ({ sheet: s, n }))} />
        </div>
      )}
    </div>
    </MotionConfig>
  );
}
