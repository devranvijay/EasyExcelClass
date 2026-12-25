"use client";

import { AnimatePresence, MotionConfig, motion, useDragControls } from "motion/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createPortal } from "react-dom";
import { Fragment, useCallback, useEffect, useId, useMemo, useRef, useState, useSyncExternalStore } from "react";
import type { ReactNode } from "react";
import { GUIDES } from "@/lib/guides";
import { LESSONS } from "@/lib/lessons";
import { SHEETS } from "@/lib/sheets";

type Item = { title: string; href: string; kind: string; preview: string; keywords: string };

const ITEMS: Item[] = [
  ...LESSONS.map((l) => ({ title: l.title, href: `/fix/${l.slug}`, kind: "Lesson", preview: `${l.short} ${l.formula}`, keywords: l.formula })),
  ...GUIDES.map((g) => ({ title: g.title, href: `/guides/${g.slug}`, kind: "Guide", preview: g.description, keywords: "" })),
  ...SHEETS.map((s) => ({ title: s.title, href: "/files", kind: "Practice file", preview: s.blurb, keywords: s.skills.join(" ") })),
  { title: "Formula challenge", href: "/#practice", kind: "Page", preview: "Five formula questions with instant checking.", keywords: "practice quiz test" },
  { title: "Excel shortcuts for Windows and Mac", href: "/shortcuts", kind: "Page", preview: "Keyboard shortcuts side by side, searchable.", keywords: "keyboard keys ctrl cmd" },
  { title: "All practice files", href: "/files", kind: "Page", preview: "Every free workbook with filters.", keywords: "download xlsx" },
  { title: "All guides", href: "/guides", kind: "Page", preview: "Short written answers to common Excel questions.", keywords: "tutorials" },
  { title: "All lessons", href: "/fix", kind: "Page", preview: "Real office problems solved in a live sheet.", keywords: "problems" },
  { title: "About EasyExcelClass", href: "/about", kind: "Page", preview: "Who we are and how formulas are checked.", keywords: "corrections" },
  { title: "Contact", href: "/contact", kind: "Page", preview: "Report a mistake or ask a question.", keywords: "email report" },
];

const SUGGESTED_HREFS = [
  "/fix/find-price-with-vlookup",
  "/fix/count-orders-by-region-countif",
  "/guides/pivot-table-tutorial",
  "/shortcuts",
  "/files",
  "/guides/excel-interview-questions",
];
const SUGGESTED = SUGGESTED_HREFS.map((h) => ITEMS.find((i) => i.href === h && i.kind !== "Practice file")).filter((i): i is Item => Boolean(i));

const ring = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";

const DESKTOP_QUERY = "(min-width: 640px)";

function subscribeDesktop(onChange: () => void) {
  const mq = window.matchMedia(DESKTOP_QUERY);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

// Lets the portal render on the client only, without a setState-in-effect.
const subscribeNever = () => () => {};

function highlight(text: string, words: string[]): ReactNode {
  if (!words.length) return text;
  const re = new RegExp(`(${words.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`, "ig");
  return text.split(re).map((part, i) =>
    i % 2 === 1 ? <mark key={i} className="bg-transparent font-semibold text-brand">{part}</mark> : <Fragment key={i}>{part}</Fragment>,
  );
}

/**
 * Site search. Press / or Ctrl/Cmd + K. A centred panel on desktop; a bottom sheet on phones
 * that can be dragged down to dismiss.
 */
export default function SearchPalette() {
  const router = useRouter();
  const uid = useId();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const desktop = useSyncExternalStore(subscribeDesktop, () => window.matchMedia(DESKTOP_QUERY).matches, () => false);
  const mounted = useSyncExternalStore(subscribeNever, () => true, () => false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const controls = useDragControls();

  const words = useMemo(() => query.toLowerCase().split(/\s+/).filter(Boolean), [query]);
  const results = useMemo(
    () =>
      words.length
        ? ITEMS.filter((i) => words.every((w) => `${i.title} ${i.keywords} ${i.preview} ${i.kind}`.toLowerCase().includes(w))).slice(0, 8)
        : SUGGESTED,
    [words],
  );

  const close = useCallback(() => {
    setOpen(false);
    setQuery("");
    setActive(0);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      // Next keeps previously visited pages mounted but hidden; only the visible instance should react.
      if (!triggerRef.current || triggerRef.current.getClientRects().length === 0) return;
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
        return;
      }
      if (e.key === "/" && !e.ctrlKey && !e.metaKey && !e.altKey && !e.defaultPrevented) {
        if ((e.target as HTMLElement).closest("input, textarea, select, [contenteditable='true']")) return;
        e.preventDefault();
        setOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusTimer = window.setTimeout(() => inputRef.current?.focus(), 40);
    const trigger = triggerRef.current;
    return () => {
      document.body.style.overflow = prev;
      window.clearTimeout(focusTimer);
      trigger?.focus({ preventScroll: true });
    };
  }, [open]);

  useEffect(() => {
    if (open) document.getElementById(`${uid}-opt-${active}`)?.scrollIntoView({ block: "nearest" });
  }, [active, open, uid]);

  function onInputKey(e: React.KeyboardEvent) {
    if (e.key === "Escape") close();
    else if (e.key === "ArrowDown") { e.preventDefault(); setActive((a) => Math.min(results.length - 1, a + 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setActive((a) => Math.max(0, a - 1)); }
    else if (e.key === "Enter" && results[active]) { router.push(results[active].href); close(); }
  }

  const enter = desktop ? { opacity: 0, y: -8, scale: 0.98 } : { y: "100%" };

  return (
    <MotionConfig reducedMotion="user">
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Search lessons, guides and files"
        aria-haspopup="dialog"
        aria-keyshortcuts="/ Control+K Meta+K"
        className={`flex size-10 items-center justify-center rounded-full text-muted transition-transform duration-100 hover:bg-black/5 active:scale-95 md:w-auto md:gap-2 md:px-3 ${ring}`}
      >
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden>
          <circle cx="11" cy="11" r="6.5" /><path d="m16 16 4 4" />
        </svg>
        <span className="hidden text-sm md:inline">Search</span>
        <kbd className="hidden rounded bg-soft px-1.5 py-0.5 font-mono text-[11px] md:inline">/</kbd>
      </button>

      {/* Rendered in document.body: the header's backdrop-filter would otherwise become the containing block for position: fixed. */}
      {mounted &&
        createPortal(
      <AnimatePresence>
        {open && (
          <motion.div
            key="overlay"
            className="fixed inset-0 z-[60] flex items-end justify-center bg-black/30 backdrop-blur-sm sm:items-start sm:px-4 sm:pt-[12vh]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={close}
          >
            {/* Outer element animates in and out; the inner one handles dragging, so the two never fight over the same transform. */}
            <motion.div
              className="w-full sm:max-w-xl"
              onClick={(e) => e.stopPropagation()}
              initial={enter}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={enter}
              transition={{ type: "spring", bounce: 0, duration: desktop ? 0.25 : 0.4 }}
            >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Search"
              drag={desktop ? false : "y"}
              dragControls={controls}
              dragListener={false}
              dragConstraints={{ top: 0, bottom: 0 }}
              dragElastic={{ top: 0, bottom: 0.5 }}
              dragSnapToOrigin
              onDragEnd={(_, info) => {
                if (info.offset.y > 90 || info.velocity.y > 500) close();
              }}
              className="flex max-h-[85dvh] w-full flex-col overflow-hidden rounded-t-3xl bg-white pb-[env(safe-area-inset-bottom)] shadow-2xl sm:max-h-[70vh] sm:rounded-3xl sm:pb-0"
            >
              <div className="flex cursor-grab touch-none justify-center py-3 sm:hidden" onPointerDown={(e) => controls.start(e)} aria-hidden>
                <span className="h-1 w-10 rounded-full bg-black/15" />
              </div>

              <div className="flex items-center gap-3 border-b border-black/10 px-4 sm:px-5">
                <svg viewBox="0 0 24 24" width="20" height="20" className="shrink-0 text-muted" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden>
                  <circle cx="11" cy="11" r="6.5" /><path d="m16 16 4 4" />
                </svg>
                <input
                  ref={inputRef}
                  value={query}
                  onChange={(e) => { setQuery(e.target.value); setActive(0); }}
                  onKeyDown={onInputKey}
                  placeholder="Search VLOOKUP, pivot table, EMI..."
                  aria-label="Search query"
                  role="combobox"
                  aria-expanded="true"
                  aria-controls={`${uid}-list`}
                  aria-activedescendant={results[active] ? `${uid}-opt-${active}` : undefined}
                  aria-autocomplete="list"
                  autoComplete="off"
                  autoCapitalize="off"
                  spellCheck={false}
                  className="h-14 min-w-0 flex-1 bg-transparent text-base outline-none"
                />
                {query && (
                  <button type="button" aria-label="Clear search" onClick={() => { setQuery(""); setActive(0); inputRef.current?.focus(); }} className={`grid size-8 place-items-center rounded-full text-muted hover:bg-black/5 ${ring}`}>
                    <span aria-hidden>×</span>
                  </button>
                )}
                <kbd className="hidden rounded bg-soft px-1.5 py-0.5 font-mono text-[11px] text-muted sm:inline">Esc</kbd>
                <button type="button" onClick={close} className={`min-h-11 px-1 text-sm font-medium text-brand sm:hidden ${ring}`}>Cancel</button>
              </div>

              <div className="overflow-y-auto overscroll-contain p-2">
                <p className="px-3 pb-1 pt-2 text-xs font-medium uppercase tracking-wide text-muted" aria-live="polite">
                  {words.length ? `${results.length} ${results.length === 1 ? "result" : "results"}` : "Suggested"}
                </p>
                <ul id={`${uid}-list`} role="listbox" aria-label="Results">
                  {results.length === 0 && (
                    <li role="presentation" className="px-4 py-8 text-center text-muted">
                      Nothing found for &ldquo;{query}&rdquo;. Try a function name like IF or SUMIF.
                    </li>
                  )}
                  {results.map((r, i) => (
                    <li key={r.href + r.title} id={`${uid}-opt-${i}`} role="option" aria-selected={i === active}>
                      <Link
                        href={r.href}
                        onClick={close}
                        onMouseMove={() => active !== i && setActive(i)}
                        className={`flex min-h-14 items-center justify-between gap-3 rounded-2xl px-4 py-3 ${i === active ? "bg-brand-tint" : ""}`}
                      >
                        <span className="min-w-0">
                          <span className="block truncate font-medium">{highlight(r.title, words)}</span>
                          <span className="mt-0.5 line-clamp-1 text-sm text-muted sm:line-clamp-2">{highlight(r.preview, words)}</span>
                        </span>
                        <span className="shrink-0 rounded-full bg-soft px-2.5 py-0.5 text-xs text-muted">{r.kind}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="hidden items-center gap-5 border-t border-black/10 px-5 py-3 text-xs text-muted sm:flex">
                <span><kbd className="font-mono">↑↓</kbd> move</span>
                <span><kbd className="font-mono">↵</kbd> open</span>
                <span><kbd className="font-mono">esc</kbd> close</span>
              </div>
            </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>,
          document.body,
        )}
    </MotionConfig>
  );
}
