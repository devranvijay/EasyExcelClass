"use client";

import { MotionConfig, motion } from "motion/react";
import { useMemo, useState } from "react";
import { CATEGORIES, SHORTCUTS } from "@/lib/shortcuts";
import { SPRING } from "./Motion";

const ring = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";
const chip = "rounded-lg bg-soft px-2.5 py-1 font-mono text-sm";

/** Filterable Windows and Mac shortcut list. */
export default function ShortcutsTable() {
  const [category, setCategory] = useState<string>("All");
  const [query, setQuery] = useState("");

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SHORTCUTS.filter((s) => {
      if (category !== "All" && s.category !== category) return false;
      return !q || `${s.action} ${s.win} ${s.mac}`.toLowerCase().includes(q);
    });
  }, [category, query]);

  return (
    <MotionConfig reducedMotion="user">
    <div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div role="group" aria-label="Filter by task" className="-mx-4 flex gap-2 overflow-x-auto px-4 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0">
          {["All", ...CATEGORIES].map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={category === c}
              onClick={() => setCategory(c)}
              className={`relative min-h-10 shrink-0 rounded-full px-4 text-sm font-medium transition-[transform,color] duration-100 active:scale-[0.97] ${ring} ${category === c ? "text-white" : "bg-soft hover:bg-black/5"}`}
            >
              {category === c && <motion.span layoutId="shortcut-category" transition={SPRING} className="absolute inset-0 rounded-full bg-ink" />}
              <span className="relative">{c}</span>
            </button>
          ))}
        </div>
        <label className="block sm:w-64">
          <span className="sr-only">Search shortcuts</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search a task or key..."
            className="h-11 w-full rounded-full bg-soft px-5 text-base outline-none ring-1 ring-black/5 focus:ring-2 focus:ring-brand"
          />
        </label>
      </div>

      <p className="mt-6 text-sm text-muted" aria-live="polite">{shown.length} {shown.length === 1 ? "shortcut" : "shortcuts"}</p>

      {shown.length === 0 ? (
        <p className="mt-8 text-lg text-muted">Nothing matches. Try a word like fill, date or filter.</p>
      ) : (
        <>
          <table className="mt-4 hidden w-full text-left sm:table">
            <thead className="border-b border-black/10 text-sm text-muted">
              <tr>
                <th scope="col" className="py-3 pr-4 font-medium">Task</th>
                <th scope="col" className="px-4 py-3 font-medium">Windows</th>
                <th scope="col" className="px-4 py-3 font-medium">Mac</th>
              </tr>
            </thead>
            <tbody>
              {shown.map((s) => (
                <tr key={s.action} className="border-b border-black/5 align-top">
                  <th scope="row" className="py-3 pr-4 text-base font-medium">{s.action}</th>
                  <td className="px-4 py-3"><span className={chip}>{s.win}</span></td>
                  <td className="px-4 py-3"><span className={chip}>{s.mac}</span></td>
                </tr>
              ))}
            </tbody>
          </table>

          <ul className="mt-4 space-y-3 sm:hidden">
            {shown.map((s) => (
              <li key={s.action} className="rounded-2xl bg-soft p-4">
                <p className="font-medium">{s.action}</p>
                <dl className="mt-3 grid grid-cols-[4.5rem_1fr] items-baseline gap-x-3 gap-y-2 text-sm">
                  <dt className="text-muted">Windows</dt>
                  <dd><span className="rounded-lg bg-white px-2 py-1 font-mono">{s.win}</span></dd>
                  <dt className="text-muted">Mac</dt>
                  <dd><span className="rounded-lg bg-white px-2 py-1 font-mono">{s.mac}</span></dd>
                </dl>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
    </MotionConfig>
  );
}
